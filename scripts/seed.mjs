// Creates demo accounts, categories and packages. Safe to run more than once.
import { auth, db } from '../lib/auth.js';
import { img } from '../lib/images.js';

const password = process.env.SEED_PASSWORD;
if (!password || password.length < 8) throw new Error('Set SEED_PASSWORD (8+ characters) in .env.local');
const users = db.collection('user');
const abs = (path) => `${process.env.BETTER_AUTH_URL || 'http://localhost:3000'}${path}`;

async function account(name, email, role) {
  if (!(await users.findOne({ email }))) await auth.api.signUpEmail({ body: { name, email, password } });
  await users.updateOne({ email }, { $set: { role, status: 'active' } });
  return String((await users.findOne({ email }))._id);
}

await account('CaterPro Admin', 'admin@caterpro.com', 'admin');
const managerId = await account('Rahim Kitchen', 'manager@caterpro.com', 'manager');
await account('Demo Customer', 'customer@caterpro.com', 'customer');

await db.collection('businesses').updateOne({ managerId }, { $set: {
  businessName: 'Rahim Kitchen', description: 'Family-run caterer for weddings and office events in Dhaka.',
  contact: '+8801700000000', address: 'Dhanmondi, Dhaka', image: abs(img.chef),
} }, { upsert: true });

const categories = [
  ['Wedding Catering', img.wedding], ['Corporate Catering', img.corporate], ['Birthday Catering', img.birthday],
  ['Outdoor Catering', img.outdoor], ['Family Event Catering', img.family],
];
const ids = {};
for (const [name, image] of categories) {
  await db.collection('categories').updateOne({ name },
    { $setOnInsert: { name, image: abs(image), description: `${name} packages for memorable events.` } }, { upsert: true });
  ids[name] = String((await db.collection('categories').findOne({ name }))._id);
}

const dish = (name, category, description) => ({ name, category, description, image: '' });
const menu = [
  dish('Chicken Roast', 'Main Course', 'Slow-cooked in a rich onion gravy'),
  dish('Kacchi Biryani', 'Main Course', 'Fragrant rice layered with mutton'),
  dish('Vegetable Spring Roll', 'Appetizer', 'Crisp rolls with sweet chilli dip'),
  dish('Firni', 'Dessert', 'Chilled rice pudding in clay cups'),
  dish('Borhani', 'Beverage', 'Spiced yoghurt drink'),
];
const packages = [
  ['Royal Wedding Feast', 'Wedding Catering', 950, 150, img.wedding],
  ['Boardroom Lunch Box', 'Corporate Catering', 420, 20, img.corporate],
  ['Little Stars Birthday', 'Birthday Catering', 480, 30, img.birthday],
  ['Rooftop Grill Night', 'Outdoor Catering', 650, 40, img.outdoor],
  ['Home Gathering Spread', 'Family Event Catering', 380, 15, img.family],
  ['Classic Buffet Celebration', 'Wedding Catering', 720, 100, img.buffet],
];
for (const [name, category, pricePerPerson, minGuests, image] of packages) {
  await db.collection('packages').updateOne({ name, managerId }, { $setOnInsert: {
    name, managerId, categoryId: ids[category], categoryName: category, pricePerPerson, minGuests,
    images: [abs(image)], menu, info: 'Includes serving staff and disposable cutlery.',
    description: `${name} is a complete ${category.toLowerCase()} menu cooked fresh and served on site.`,
    isAvailable: true, isVisible: true, featured: true, createdAt: new Date(),
  } }, { upsert: true });
}
console.log('Seed complete: admin@caterpro.com, manager@caterpro.com, customer@caterpro.com');
process.exit(0);
