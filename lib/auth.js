import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import { nextCookies } from 'better-auth/next-js';
import { jwt } from 'better-auth/plugins';
import { MongoClient, ObjectId } from 'mongodb';

const client = globalThis.mongoClient
  ?? new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
globalThis.mongoClient = client;
export const db = client.db(process.env.DB_NAME || 'caterpro');

const STRONG = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const google = process.env.GOOGLE_CLIENT_ID && {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  },
};

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: google || {},
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      const password = { '/sign-up/email': ctx.body?.password, '/change-password': ctx.body?.newPassword }[ctx.path];
      if (password !== undefined && !STRONG.test(password)) {
        throw new APIError('BAD_REQUEST', { message: 'Password needs 8+ characters with uppercase, lowercase and a number.' });
      }
    }),
  },
  user: {
    additionalFields: {
      // input: false means a user can never set these
      role: { type: 'string', defaultValue: 'customer', input: false },
      status: { type: 'string', defaultValue: 'active', input: false },
      phone: { type: 'string', required: false, input: true },
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session) => {
          const user = await db.collection('user').findOne({ _id: new ObjectId(session.userId) });
          if (user?.status === 'inactive') {
            throw new APIError('FORBIDDEN', { message: 'Your account has been deactivated' });
          }
        },
      },
    },
  },
  plugins: [jwt({ jwt: { expirationTime: '15m' } }), nextCookies()],
});
