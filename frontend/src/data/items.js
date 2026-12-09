// ITEMS: one row per dish.
//   id        unique across the whole menu. Saved orders point at it, so don't rename.
//   section   id of a row in sections.js
//   prices    one price:  [{ price: 13.99 }]
//             sizes:      [{ label: 'Small', price: 7.99 }, { label: 'Large', price: 10.49 }]
//             price null  = shown as "Ask in store"
//   tags      any of: veg, chicken, beef, shrimp, spicy (spicy = can be made spicy)
//   art       optional icon override (see Art.jsx)       serves  family combos only
//   featured  shows in search "Popular" and the scrolling ticker

export const ITEMS = [
  // ─── Bowls ───
  {
    id: 'bowl-chicken-shawarma', section: 'bowls', name: 'Chicken Shawarma',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 13.99 }], tags: ['chicken', 'spicy'], featured: true,
  },
  {
    id: 'bowl-beef-shawarma', section: 'bowls', name: 'Beef Shawarma',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 14.99 }], tags: ['beef', 'spicy'],
  },
  {
    id: 'bowl-beef-kafta', section: 'bowls', name: 'Beef Kafta',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 14.99 }], tags: ['beef', 'spicy'],
  },
  {
    id: 'bowl-shrimp-kabob', section: 'bowls', name: 'Shrimp Kabob',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 16.99 }], tags: ['shrimp', 'spicy'],
  },
  {
    id: 'bowl-chicken-kabob', section: 'bowls', name: 'Chicken Kabob',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 13.99 }], tags: ['chicken', 'spicy'],
  },
  {
    id: 'bowl-gyro', section: 'bowls', name: 'Gyro',
    desc: 'Topped with tomatoes, red onions, feta, hummus, cucumbers, garlic, beets, olives, pita chips, pickled turnips, and yallah sauce.',
    prices: [{ price: 15.99 }], tags: ['beef', 'spicy'],
  },
  {
    id: 'bowl-falafel', section: 'bowls', name: 'Falafel',
    desc: 'Topped with tomatoes, cucumbers, red onion, parsley, hummus, garlic, turnips, pita chips and tahini sauce.',
    prices: [{ price: 13.49 }], tags: ['veg', 'spicy'],
  },
  {
    id: 'bowl-chicken-cream-chop', section: 'bowls', name: 'Chicken Cream Chop',
    desc: 'Topped with tomatoes, pickled cabbage, red onion, cucumbers, hummus, garlic, turnips, pita chips and yallah sauce.',
    prices: [{ price: 14.49 }], tags: ['chicken', 'spicy'],
  },

  // ─── Wraps & Pitas ───
  {
    id: 'wrap-chicken-shawarma', section: 'wraps', name: 'Chicken Shawarma',
    desc: 'Flavorful and tender marinated chicken cooked on a rotating spit. Served with lettuce, pickles and garlic sauce on pita.',
    prices: [{ price: 7.49 }], tags: ['chicken'],
  },
  {
    id: 'wrap-beef-shawarma', section: 'wraps', name: 'Beef Shawarma',
    desc: 'Juicy slices of marinated beef, cooked on a rotating spit. Served with onion, pickled turnips, lettuce, tomatoes and tahini sauce in a pita.',
    prices: [{ price: 8.49 }], tags: ['beef'], featured: true,
  },
  {
    id: 'wrap-beef-kabob', section: 'wraps', name: 'Beef Kabob',
    desc: 'Tender chunks of beef marinated and charbroiled. Served on pita with hummus, tomatoes, turnips, and parsley.',
    prices: [{ price: 8.49 }], tags: ['beef'],
  },
  {
    id: 'wrap-kafta', section: 'wraps', name: 'Kafta Sandwich',
    desc: 'Juicy ground beef seasoned and charbroiled. Served with onion, pickled turnips, tomatoes and hummus in a pita.',
    prices: [{ price: 8.49 }], tags: ['beef'],
  },
  {
    id: 'wrap-chicken-kabob', section: 'wraps', name: 'Chicken Kabob',
    desc: 'Chicken breast marinated and charbroiled. Served on a pita with garlic, pickles, lettuce and tomatoes.',
    prices: [{ price: 7.49 }], tags: ['chicken'],
  },
  {
    id: 'wrap-gyro', section: 'wraps', name: 'Gyro',
    desc: 'Beef/lamb gyro meat cut off a rotating spit. Served with tomatoes, onions, lettuce, and tzatziki sauce on a pita.',
    prices: [{ price: 8.49 }], tags: ['beef'],
  },
  {
    id: 'wrap-falafel', section: 'wraps', name: 'Falafel',
    desc: 'Vegetarian chickpea patty, your choice of baked or fried. Served with lettuce, tomatoes, pickled turnips, pickles, parsley and tahini sauce.',
    prices: [{ price: 6.99 }], tags: ['veg'],
  },
  {
    id: 'wrap-super-falafel', section: 'wraps', name: 'Super Falafel',
    desc: 'Vegetarian chickpea patty, your choice of baked or fried. Served with hummus, tabbouleh, and pickles in a pita.',
    prices: [{ price: 7.49 }], tags: ['veg'],
  },
  {
    id: 'wrap-chicken-cream-chop', section: 'wraps', name: 'Chicken Cream Chop',
    desc: 'Chicken breast fried in seasoned breading. Served with lettuce, tomatoes, pickled cabbage, and homemade ranch dressing.',
    prices: [{ price: 7.99 }], tags: ['chicken'],
  },
  {
    id: 'wrap-buffalo-chicken', section: 'wraps', name: 'Buffalo Chicken Wrap',
    desc: 'Chicken tenders wrapped with homemade buffalo ranch, lettuce, cheese, tomatoes, and pickles.',
    prices: [{ price: 7.99 }], tags: ['chicken'],
  },
  {
    id: 'wrap-greek', section: 'wraps', name: 'Greek Wrap',
    desc: 'Your choice of chicken kabob or gyro meat. Served with feta, beets, lettuce, tomatoes, onions and Greek dressing on saj bread.',
    prices: [{ price: 8.49 }], tags: ['chicken', 'beef'],
  },

  // ─── Bite Box ───
  {
    id: 'bite-box', section: 'bite-box', name: 'Bite Box',
    desc: 'Saj sandwiches cut into bite size pieces with fries, pickles and dipping sauces. Choose your sandwich: chicken shawarma or beef shawarma. Or mix it up!',
    prices: [{ label: 'Small', price: null }, { label: 'Medium', price: null }, { label: 'Large', price: null }], tags: ['chicken', 'beef'],
  },

  // ─── Dinner ───
  {
    id: 'dinner-chicken-shawarma', section: 'dinners', name: 'Chicken Shawarma',
    prices: [{ price: 18.49 }], tags: ['chicken'],
  },
  {
    id: 'dinner-beef-shawarma', section: 'dinners', name: 'Beef Shawarma',
    prices: [{ price: 19.49 }], tags: ['beef'],
  },
  {
    id: 'dinner-chicken-kabob', section: 'dinners', name: 'Chicken Kabob',
    desc: '2 skewers of marinated chicken breast charbroiled.',
    prices: [{ price: 18.99 }], tags: ['chicken'], art: 'skewer',
  },
  {
    id: 'dinner-beef-kabob', section: 'dinners', name: 'Beef Kabob',
    desc: '2 skewers of marinated beef chunks charbroiled.',
    prices: [{ price: 20.99 }], tags: ['beef'], art: 'skewer', featured: true,
  },
  {
    id: 'dinner-gyro', section: 'dinners', name: 'Gyro',
    prices: [{ price: 18.49 }], tags: ['beef'],
  },
  {
    id: 'dinner-kafta', section: 'dinners', name: 'Kafta',
    desc: '2 skewers of ground seasoned beef charbroiled.',
    prices: [{ price: 18.99 }], tags: ['beef'], art: 'skewer',
  },
  {
    id: 'dinner-cream-chop', section: 'dinners', name: 'Cream Chop',
    prices: [{ price: 18.49 }], tags: ['chicken'],
  },
  {
    id: 'dinner-shrimp-kabob', section: 'dinners', name: 'Shrimp Kabob',
    desc: '2 skewers of marinated shrimp grilled.',
    prices: [{ price: 19.49 }], tags: ['shrimp'], art: 'skewer',
  },
  {
    id: 'dinner-meat-grape-leaves', section: 'dinners', name: 'Meat Grape Leaves',
    desc: '6 pieces of meat grape leaves.',
    prices: [{ price: 17.99 }], tags: ['beef'], art: 'leaf',
  },
  {
    id: 'dinner-veggie-grape-leaves', section: 'dinners', name: 'Veggie Grape Leaves',
    desc: '6 pieces of veggie grape leaves.',
    prices: [{ price: 16.99 }], tags: ['veg'], art: 'leaf',
  },

  // ─── Family Combos ───
  {
    id: 'family-3', section: 'family', name: 'Combo for 3',
    desc: '1 chicken kabob, 1 beef kabob, 2 kafta, portion of chicken cream chop, chicken and beef shawarma.',
    prices: [{ price: 49.99 }], tags: ['chicken', 'beef'], serves: 3,
  },
  {
    id: 'family-5', section: 'family', name: 'Combo for 5',
    desc: '2 chicken kabob, 2 beef kabob, 3 kafta, 2 portions chicken cream chop, chicken and beef shawarma.',
    prices: [{ price: 69.99 }], tags: ['chicken', 'beef'], serves: 5, featured: true,
  },
  {
    id: 'family-7', section: 'family', name: 'Combo for 7',
    desc: '3 chicken kabob, 3 beef kabob, 3 kafta, 3 portions cream chop, chicken and beef shawarma.',
    prices: [{ price: 89.99 }], tags: ['chicken', 'beef'], serves: 7,
  },

  // ─── Weso's Quesadillas ───
  {
    id: 'weso-quesadilla', section: 'quesadillas', name: 'Weso\'s Quesadilla',
    desc: 'Chicken, beef or shrimp quesadillas with peppers, onions, mushrooms, loads of cheese and yallah’s special sauces.',
    prices: [{ price: 16.99 }], tags: ['chicken', 'beef', 'shrimp'], featured: true,
  },

  // ─── Soup & Appetizers ───
  {
    id: 'lentil-soup', section: 'appetizers', name: 'Lentil Soup',
    prices: [{ label: 'Cup', price: 4.49 }, { label: 'Bowl', price: 5.99 }, { label: 'Quart', price: 11.49 }], tags: ['veg'], art: 'soup',
  },
  {
    id: 'app-hummus', section: 'appetizers', name: 'Hummus',
    desc: 'Chickpeas whipped with lemon, garlic, and tahini.',
    prices: [{ label: 'Small', price: 7.99 }, { label: 'Large', price: 10.49 }], tags: ['veg', 'spicy'], art: 'dip',
  },
  {
    id: 'app-garlic', section: 'appetizers', name: 'Garlic Sauce',
    desc: 'Whipped garlic with oil and lemon.',
    prices: [{ label: 'Small', price: 5.99 }, { label: 'Large', price: 8.99 }], tags: ['veg'], art: 'dip',
  },
  {
    id: 'app-baba', section: 'appetizers', name: 'Baba Ghanouge',
    desc: 'Charred eggplant blended with tahini, garlic and lemon.',
    prices: [{ label: 'Small', price: 6.99 }, { label: 'Large', price: 9.49 }], tags: ['veg'], art: 'dip',
  },
  {
    id: 'app-falafel', section: 'appetizers', name: 'Falafel',
    desc: 'Vegetarian chickpea patty seasoned, your choice of baked or fried.',
    prices: [{ label: '4 piece', price: 6.99 }, { label: '12 piece', price: 15.49 }], tags: ['veg'], art: 'falafel', featured: true,
  },
  {
    id: 'app-kibbee', section: 'appetizers', name: 'Fried Kibbee',
    desc: 'Traditional fried Lebanese kibbee balls made with bulgur wheat and seasoned ground beef and onion filling.',
    prices: [{ label: '5 piece', price: 11.49 }], tags: ['beef'], art: 'falafel',
  },
  {
    id: 'app-spinach-pie', section: 'appetizers', name: 'Spinach Pie',
    prices: [{ label: '2 piece', price: 3.99 }, { label: '12 piece', price: 15.99 }], tags: ['veg'], art: 'pie',
  },
  {
    id: 'app-meat-pie', section: 'appetizers', name: 'Meat Pie',
    prices: [{ label: '2 piece', price: 4.99 }, { label: '12 piece', price: 17.99 }], tags: ['beef'], art: 'pie',
  },
  {
    id: 'app-meat-grape-leaves', section: 'appetizers', name: 'Meat Grape Leaves',
    prices: [{ label: '6 piece', price: 12.99 }], tags: ['beef'], art: 'leaf',
  },
  {
    id: 'app-veg-grape-leaves', section: 'appetizers', name: 'Vegetarian Grape Leaves',
    prices: [{ label: '6 piece', price: 11.99 }], tags: ['veg'], art: 'leaf',
  },
  {
    id: 'app-cheese-rolls', section: 'appetizers', name: 'Cheese Rolls',
    desc: 'Phyllo dough filled with Syrian cheese and parsley, deep fried.',
    prices: [{ label: '5 piece', price: 10.99 }], tags: ['veg'], art: 'roll',
  },

  // ─── Salads ───
  {
    id: 'salad-fattoush', section: 'salads', name: 'Fattoush',
    desc: 'Lettuce, tomatoes, red cabbage, cucumber, onions, parsley and pita chips. Served with fattoush dressing.',
    prices: [{ label: 'Small', price: 6.49 }, { label: 'Large', price: 9.49 }], tags: ['veg'], featured: true,
  },
  {
    id: 'salad-tabbouleh', section: 'salads', name: 'Tabbouleh',
    desc: 'Parsley, tomatoes, onion, and cracked wheat or quinoa mixed with a lemon olive oil dressing.',
    prices: [{ label: 'Small', price: 7.99 }, { label: 'Large', price: 10.99 }], tags: ['veg'],
  },
  {
    id: 'salad-greek', section: 'salads', name: 'Greek',
    desc: 'Lettuce, tomatoes, cucumbers, beets, feta, chickpeas, pepperoni, olives and onion.',
    prices: [{ label: 'Small', price: 8.99 }, { label: 'Large', price: 12.99 }],
  },
  {
    id: 'salad-house', section: 'salads', name: 'House',
    desc: 'Lettuce, tomatoes, cucumbers with choice of dressing.',
    prices: [{ label: 'Small', price: 5.99 }, { label: 'Large', price: 8.49 }], tags: ['veg'],
  },

  // ─── Sides ───
  {
    id: 'side-rice', section: 'sides', name: 'Rice',
    prices: [{ price: 3.99 }], tags: ['veg'], art: 'grain',
  },
  {
    id: 'side-fries', section: 'sides', name: 'Fries',
    prices: [{ price: 3.99 }], tags: ['veg'],
  },
  {
    id: 'side-garlic', section: 'sides', name: '2 oz Garlic',
    prices: [{ price: 1.99 }], tags: ['veg'], art: 'dip',
  },
  {
    id: 'side-dressing', section: 'sides', name: '2 oz Dressing',
    prices: [{ price: 0.75 }], tags: ['veg'], art: 'dip',
  },
  {
    id: 'side-bulgur', section: 'sides', name: 'Bulgur Wheat',
    prices: [{ price: 3.99 }], tags: ['veg'], art: 'grain',
  },
  {
    id: 'side-spicy-potatoes', section: 'sides', name: 'Spicy Potatoes',
    prices: [{ price: 6.99 }], tags: ['veg'],
  },
  {
    id: 'side-beef-kabob', section: 'sides', name: 'Beef Kabob',
    prices: [{ price: 7.99 }], tags: ['beef'], art: 'skewer',
  },
  {
    id: 'side-chicken-kabob', section: 'sides', name: 'Chicken Kabob',
    prices: [{ price: 6.99 }], tags: ['chicken'], art: 'skewer',
  },
  {
    id: 'side-cream-chop', section: 'sides', name: 'Cream Chop',
    prices: [{ price: 6.99 }], tags: ['chicken'], art: 'plate',
  },
  {
    id: 'side-beef-shawarma', section: 'sides', name: 'Beef Shawarma',
    prices: [{ price: 7.99 }], tags: ['beef'], art: 'plate',
  },
  {
    id: 'side-chicken-shawarma', section: 'sides', name: 'Chicken Shawarma',
    prices: [{ price: 6.99 }], tags: ['chicken'], art: 'plate',
  },
  {
    id: 'side-kafta', section: 'sides', name: 'Kafta Kabob',
    prices: [{ price: 6.99 }], tags: ['beef'], art: 'skewer',
  },
  {
    id: 'side-shrimp', section: 'sides', name: 'Shrimp',
    prices: [{ price: 7.99 }], tags: ['shrimp'], art: 'shrimp',
  },
  {
    id: 'side-yallah-fries', section: 'sides', name: 'Yallah Fries',
    desc: 'Cajun season fries, topped with cheddar, mozzarella, feta cheese, yallah sauce, boom boom sauce and a sprinkle of parsley on top.',
    prices: [{ price: 10.99 }], tags: ['veg'], featured: true,
  },

  // ─── Kids Meal ───
  {
    id: 'kids-tenders', section: 'kids', name: 'Chicken Tenders',
    desc: 'With fries or rice.',
    prices: [{ price: 7.99 }], tags: ['chicken'],
  },

  // ─── Dessert & Drinks ───
  {
    id: 'dessert-rice-pudding', section: 'sweets', name: 'Rice Pudding',
    prices: [{ price: 3.99 }], tags: ['veg'], art: 'pudding',
  },
  {
    id: 'dessert-baklava', section: 'sweets', name: 'Baklava',
    prices: [{ price: 2.99 }], tags: ['veg'], art: 'baklava', featured: true,
  },
  {
    id: 'dessert-super-shake', section: 'sweets', name: 'Super Shake',
    prices: [{ price: 10 }], tags: ['veg'], featured: true,
  },
  {
    id: 'drink-beverage', section: 'sweets', name: 'Beverages',
    prices: [{ price: 2.49 }], tags: ['veg'], art: 'bottle',
  },
]
