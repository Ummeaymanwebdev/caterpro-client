// local photos in public/img (replace with higher resolution files of the same name)
const local = (name) => `/img/${name}.jpg`;

export const img = Object.fromEntries([
  'hero', 'about', 'wedding', 'corporate', 'birthday', 'outdoor', 'family', 'skewers', 'platter', 'salad',
  'dessert', 'buffet', 'flowers', 'canape', 'hall', 'cakes', 'classic', 'premium', 'deluxe',
].map((name) => [name, local(name)]));

Object.assign(img, { dish: img.platter, table: img.flowers, chef: img.buffet });
