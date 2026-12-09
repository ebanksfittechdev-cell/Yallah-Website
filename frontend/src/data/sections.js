// SECTIONS: one row per menu section. Order here = order on the page.
//   id      short key items point at (also the page anchor, e.g. #bowls). Don't rename.
//   nav     label in the sticky category bar
//   title   big heading       kicker  small line above it      note  fine print under it
//   art     default card icon for items in this section

export const SECTIONS = [
  { id: 'bowls', nav: 'Bowls', title: 'Bowls', kicker: 'Choose a base', note: 'Fries, rice, bulgur, lettuce, or spicy potatoes! Make your bowl spicy for $1 more!!', art: 'bowl' },
  { id: 'wraps', nav: 'Wraps & Pitas', title: 'Wraps & Pitas', kicker: 'Make any sandwich saj bread for $1 more', note: 'Make any sandwich a bite combo with a choice of rice, bulgur or fries. Hummus or garlic for an extra 5.99.', art: 'wrap' },
  { id: 'bite-box', nav: 'Bite Box', title: 'Bite Box', kicker: 'Or mix it up!', note: 'Saj sandwiches cut into bite size pieces with fries, pickles and dipping sauces.', art: 'box' },
  { id: 'dinners', nav: 'Dinners', title: 'Dinner', kicker: 'Plates', note: 'All dinners come with rice, fries or bulgur. And hummus with soup or salad.', art: 'plate' },
  { id: 'family', nav: 'Family Combos', title: 'Family Combos', kicker: 'Feed the whole crew', note: 'All combos come with chicken kabob, beef kabob, chicken shawarma, beef shawarma, kafta, chicken cream chop, rice, bulgur wheat, and fattoush salad.', art: 'feast' },
  { id: 'quesadillas', nav: 'Weso\'s', title: 'Weso\'s Quesadillas', kicker: 'House special', note: 'Loads of cheese and yallah’s special sauces.', art: 'quesadilla' },
  { id: 'appetizers', nav: 'Soup & Apps', title: 'Soup & Appetizers', kicker: 'To share (or not)', art: 'mezze' },
  { id: 'salads', nav: 'Salads', title: 'Salads', kicker: 'Add a protein!', art: 'salad' },
  { id: 'sides', nav: 'Sides', title: 'Sides', kicker: 'Round it out', art: 'fries' },
  { id: 'kids', nav: 'Kids', title: 'Kids Meal', kicker: 'For the little ones', art: 'kids' },
  { id: 'sweets', nav: 'Dessert & Drinks', title: 'Dessert & Drinks', kicker: 'Save room', art: 'shake' },
]
