// OPTIONS: add-on questions shown when someone customizes a dish.
//   appliesTo  { section: 'bowls' } = every item in that section, { item: 'wrap-falafel' } = one dish
//   type       'single' = pick one (first choice is the default), 'multi' = pick any
//   choices    price = what the choice adds. silent: true = don't print it on the order.
//   showIf     only ask this after another group's answer is not `not`

export const OPTIONS = [
  { id: 'bowls.base', appliesTo: { section: 'bowls' }, label: 'Choose a base', type: 'single',
    choices: [
      { id: 'fries', label: 'Fries', price: 0 },
      { id: 'rice', label: 'Rice', price: 0 },
      { id: 'bulgur', label: 'Bulgur', price: 0 },
      { id: 'lettuce', label: 'Lettuce', price: 0 },
      { id: 'spicy-potatoes', label: 'Spicy potatoes', price: 0 },
    ],
  },
  { id: 'bowls.heat', appliesTo: { section: 'bowls' }, label: 'Heat', type: 'multi',
    choices: [
      { id: 'spicy', label: 'Make it spicy', price: 1 },
    ],
  },
  { id: 'wraps.bread', appliesTo: { section: 'wraps' }, label: 'Bread', type: 'single',
    choices: [
      { id: 'pita', label: 'As listed', price: 0, silent: true },
      { id: 'saj', label: 'Saj bread', price: 1 },
    ],
  },
  { id: 'wraps.combo', appliesTo: { section: 'wraps' }, label: 'Make it a bite combo', type: 'single',
    choices: [
      { id: 'none', label: 'Just the sandwich', price: 0, silent: true },
      { id: 'rice', label: 'Combo with rice', price: 5.99 },
      { id: 'bulgur', label: 'Combo with bulgur', price: 5.99 },
      { id: 'fries', label: 'Combo with fries', price: 5.99 },
    ],
  },
  { id: 'wraps.dip', appliesTo: { section: 'wraps' }, label: 'Combo dip', type: 'single', showIf: { group: 'wraps.combo', not: 'none' },
    choices: [
      { id: 'hummus', label: 'Hummus', price: 0 },
      { id: 'garlic', label: 'Garlic', price: 0 },
    ],
  },
  { id: 'wrap-falafel.cook', appliesTo: { item: 'wrap-falafel' }, label: 'Falafel', type: 'single',
    choices: [
      { id: 'fried', label: 'Fried', price: 0 },
      { id: 'baked', label: 'Baked', price: 0 },
    ],
  },
  { id: 'wrap-super-falafel.cook', appliesTo: { item: 'wrap-super-falafel' }, label: 'Falafel', type: 'single',
    choices: [
      { id: 'fried', label: 'Fried', price: 0 },
      { id: 'baked', label: 'Baked', price: 0 },
    ],
  },
  { id: 'wrap-greek.protein', appliesTo: { item: 'wrap-greek' }, label: 'Protein', type: 'single',
    choices: [
      { id: 'chicken-kabob', label: 'Chicken kabob', price: 0 },
      { id: 'gyro', label: 'Gyro meat', price: 0 },
    ],
  },
  { id: 'bite-box.filling', appliesTo: { item: 'bite-box' }, label: 'Sandwich', type: 'single',
    choices: [
      { id: 'chicken', label: 'Chicken shawarma', price: 0 },
      { id: 'beef', label: 'Beef shawarma', price: 0 },
      { id: 'mix', label: 'Mix it up', price: 0 },
    ],
  },
  { id: 'dinners.side', appliesTo: { section: 'dinners' }, label: 'Comes with', type: 'single',
    choices: [
      { id: 'rice', label: 'Rice', price: 0 },
      { id: 'fries', label: 'Fries', price: 0 },
      { id: 'bulgur', label: 'Bulgur', price: 0 },
    ],
  },
  { id: 'dinners.starter', appliesTo: { section: 'dinners' }, label: 'Hummus with', type: 'single',
    choices: [
      { id: 'soup', label: 'Lentil soup', price: 0 },
      { id: 'salad', label: 'Salad', price: 0 },
    ],
  },
  { id: 'weso-quesadilla.protein', appliesTo: { item: 'weso-quesadilla' }, label: 'Protein', type: 'single',
    choices: [
      { id: 'chicken', label: 'Chicken', price: 0 },
      { id: 'beef', label: 'Beef', price: 0 },
      { id: 'shrimp', label: 'Shrimp', price: 0 },
    ],
  },
  { id: 'app-hummus.extras', appliesTo: { item: 'app-hummus' }, label: 'Extras', type: 'multi',
    choices: [
      { id: 'spicy', label: 'Make it spicy', price: 1 },
      { id: 'hashwa', label: 'Add hashwa (ground beef, onions and pine nuts)', price: 7.99 },
    ],
  },
  { id: 'app-falafel.cook', appliesTo: { item: 'app-falafel' }, label: 'Falafel', type: 'single',
    choices: [
      { id: 'fried', label: 'Fried', price: 0 },
      { id: 'baked', label: 'Baked', price: 0 },
    ],
  },
  { id: 'salads.protein', appliesTo: { section: 'salads' }, label: 'Add a protein', type: 'multi',
    choices: [
      { id: 'chicken-shawarma', label: 'Chicken shawarma', price: 6.99 },
      { id: 'beef-shawarma', label: 'Beef shawarma', price: 7.99 },
      { id: 'gyro', label: 'Gyro', price: 7.49 },
      { id: 'shrimp', label: 'Shrimp', price: 7.99 },
      { id: 'feta-small', label: 'Feta (small)', price: 3.49 },
      { id: 'feta-large', label: 'Feta (large)', price: 5.99 },
      { id: 'falafel', label: 'Falafel, 4 piece', price: 6.99 },
      { id: 'chicken-kabob', label: 'Chicken kabob', price: 6.99 },
      { id: 'cream-chop', label: 'Cream chop', price: 6.99 },
    ],
  },
  { id: 'salad-tabbouleh.grain', appliesTo: { item: 'salad-tabbouleh' }, label: 'Grain', type: 'single',
    choices: [
      { id: 'wheat', label: 'Cracked wheat', price: 0 },
      { id: 'quinoa', label: 'Quinoa', price: 0 },
    ],
  },
  { id: 'kids-tenders.side', appliesTo: { item: 'kids-tenders' }, label: 'With', type: 'single',
    choices: [
      { id: 'fries', label: 'Fries', price: 0 },
      { id: 'rice', label: 'Rice', price: 0 },
    ],
  },
  { id: 'drink-beverage.drink', appliesTo: { item: 'drink-beverage' }, label: 'Drink', type: 'single',
    choices: [
      { id: 'coke', label: 'Coca-Cola', price: 0 },
      { id: 'coke-zero', label: 'Coca-Cola Zero', price: 0 },
      { id: 'sprite', label: 'Sprite', price: 0 },
    ],
  },
]
