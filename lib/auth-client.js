import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields, jwtClient } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({ user: { phone: { type: 'string', required: false } } }),
  ],
});

export const { useSession } = authClient;
