//menuData.ts

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

export interface MenuSection {
  category: string;
  items: MenuItem[];
}

export const menuSections: MenuSection[] = [
  {
    category: "Starters",
    items: [
      { name: "Garlic Bread", price: "$7.99", description: "Add cheese +$1.99, bacon +$1.99, jalapeños +$1.55" },
      { name: "Bowl of Soup with Crackers", price: "$5.99" },
      { name: "Mozzarella Stix", price: "$8.99" },
      { name: "Pickle Spears", price: "$5.99" },
      { name: "Sweet Potato Fries", price: "$7.99" },
      { name: "Chili & Toast", price: "$8.99" },
      { name: "Onion Rings", price: "$7.99" },
      { name: "Cauliflower Bites", price: "$9.99" },
    ],
  },
  {
    category: "Nachos",
    items: [
      { name: "Chicken, Beef or Veggie", price: "$16.99", description: "Tortilla chips topped with onions, tomatoes, green pepper and mixed cheese. Served with salsa and sour cream. Add jalapeños +$1.55" },
      { name: "Nachos Chili & Cheese", price: "$15.99", description: "Tortilla chips layered with mixed cheese and homemade chili. Served with sour cream" },
    ],
  },
  {
    category: "Loadable Fries",
    items: [
      { name: "Poutine", price: "$11.99" },
      { name: "Chili Cheese Fries", price: "$13.99", description: "Served with sour cream" },
      { name: "Loaded Sweet Potato Fries", price: "$14.99", description: "Avocado, tomato, green pepper and mixed cheese. Served with Cajun ranch. Add bacon +$1.99" },
      { name: "Chicken Wings — 2lbs", price: "$23.99", description: "Paradise City, Honey Garlic, Mild, Medium, Hot, Fire & Ice, Cajun, Tex Mex, Chipotle Mango. Add carrots & celery with blue cheese +$2.99" },
      { name: "Chicken Wings — 1lb", price: "$12.99" },
      { name: "Chicken Wings — 1/2lb", price: "$6.99" },
    ],
  },
  {
    category: "Salads",
    items: [
      { name: "Garden Salad", price: "$8.99", description: "Mixed greens, tomato, cucumber, red onion, green pepper and mixed cheese. Add seasoned chicken +$4.99, breaded chicken +$4.99, piece of perch +$4.99" },
      { name: "Caesar Salad", price: "$9.99", description: "Romaine tossed in a creamy Caesar dressing topped with garlic croutons, crispy bacon and parmesan cheese" },
      { name: "Greek Salad", price: "$12.99", description: "Lettuce, tomato, cucumber, red onion, kalamata olives tossed in a herb & olive oil dressing topped with feta cheese" },
      { name: "Avocado Salad", price: "$12.99", description: "Sliced avocado on a bed of romaine lettuce with tomato, cucumber, red onion and feta cheese" },
      { name: "Taco Salad", price: "$14.99", description: "Lettuce, tomato, red onion, green peppers, mixed cheese, topped with seasoned chicken or beef served with tortilla chips and Cajun ranch dressing" },
      { name: "Beet & Feta Salad", price: "$12.99", description: "Lettuce, cucumber, red onion, beets and feta cheese tossed in a herb & olive oil dressing" },
    ],
  },
  {
    category: "Pizzas",
    items: [
      { name: "12\" Pizza", price: "$10.15", description: "Build your own — $1.25/topping" },
      { name: "14\" Pizza", price: "$12.80", description: "Build your own — $1.55/topping" },
      { name: "2 x 12\" Pizzas", price: "$16.30" },
      { name: "2 x 14\" Pizzas", price: "$20.99" },
      { name: "Deluxe (12\")", price: "$15.00", description: "Pepperoni, bacon, mushroom, onion, green pepper" },
      { name: "Deluxe (14\")", price: "$20.50" },
      { name: "Hawaiian", price: "See menu", description: "Pineapple, ham, extra cheese" },
      { name: "Canadian", price: "See menu", description: "Pepperoni, mushroom, bacon" },
      { name: "Meat Lovers", price: "See menu", description: "Pepperoni, sausage, bacon, ham" },
      { name: "Veggie", price: "See menu", description: "Tomato, mushroom, green pepper, onion" },
      { name: "West Coast Style", price: "See menu", description: "Garlic & olive oil base, thin crust, add toppings" },
      { name: "Bacon Cheeseburger", price: "See menu", description: "Ground beef, bacon, extra cheese" },
      { name: "Chicken Bacon Ranch", price: "See menu", description: "BBQ sauce base, chicken, bacon, diced tomato, shredded lettuce, ranch dressing" },
      { name: "3 Little Pigs", price: "See menu", description: "BBQ sauce base, bacon, ham, sausage, roasted red onion" },
      { name: "10\" Gluten Free Pizza", price: "$15.70", description: "3 item. Each extra topping $1.25" },
      { name: "Family Feature", price: "$46.00", description: "2 large 14\" 3-topping pizzas, garlic bread, 6 cans of pop, choice of side" },
    ],
  },
  {
    category: "Flatbreads & Quesadillas",
    items: [
      { name: "Balsamic Mushroom Flatbread", price: "$17.99", description: "Marinated Portobello mushroom with diced tomato, feta cheese drizzled with a balsamic glaze" },
      { name: "Buffalo Chicken Flatbread", price: "$18.99", description: "Crispy chicken tossed in buffalo (hot) sauce. Topped with shredded lettuce, diced tomato, mixed cheese & ranch dressing" },
      { name: "Veggie Quesadilla", price: "$15.99", description: "Tomato, onion, mushroom, green pepper, mixed cheese, drizzled with Paradise City sauce" },
      { name: "Beef or Chicken Quesadilla", price: "$17.99", description: "Tomato & onion with seasoned ground beef OR chicken topped with mixed cheese & drizzled with Paradise City sauce" },
    ],
  },
  {
    category: "Wraps & Sandwiches",
    items: [
      { name: "Western Sandwich", price: "$10.99", description: "2 eggs mixed with green pepper, onion & ham" },
      { name: "BLT (bacon, lettuce, tomato)", price: "$10.99", description: "Add cheese +$1.99" },
      { name: "Reuben", price: "$17.99", description: "Served on rye with sauerkraut, mixed cheese & 1000 Island dressing on the side" },
      { name: "Grilled Cheese", price: "$10.49", description: "Add tomato & onion +$1.99, add bacon or ham +$2.69" },
      { name: "Back Bacon with Cheese on a Bun", price: "$16.99", description: "Lettuce, tomato & onion. Add an egg +$1.29" },
      { name: "Turkey Clubhouse", price: "$16.99", description: "Bacon, lettuce, tomato, turkey & mixed cheese (2 slices of bread)" },
      { name: "Chicken Caesar Wrap", price: "$16.99", description: "Breaded chicken or seasoned chicken breast" },
      { name: "Buffalo Chicken Wrap", price: "$16.99", description: "Crispy chicken tossed in hot sauce" },
    ],
  },
  {
    category: "Homemade Burgers",
    items: [
      { name: "Classic Burger", price: "$16.99", description: "Fresh Canadian Chuck homemade burger topped with lettuce, tomato, onion and pickle. Add cheese +$1.99, bacon +$1.99, sautéed mushrooms +$1.99, side gravy (4oz) +$1.99" },
      { name: "Firehouse Hamburger", price: "$18.99", description: "Classic burger topped with hot peppers and mixed cheese, drizzled with house hot sauce" },
      { name: "Canadian Burger", price: "$18.99", description: "Classic burger topped with Canadian back bacon, fried mushrooms and mixed cheese. Side gravy (4oz) +$1.99" },
      { name: "Hamburger Steak", price: "$18.99", description: "Ground Chuck burger served on fresh bread, topped with sautéed mushrooms, onions, green pepper & slathered in beef gravy" },
      { name: "Avocado Burger", price: "$18.99", description: "Canadian Chuck burger topped with avocado, chopped tomato and sea salt" },
      { name: "Hot Hamburger", price: "$18.99", description: "Canadian Chuck burger served on fresh bread topped with beef gravy. Served with coleslaw" },
      { name: "Hot Beef Sandwich", price: "$18.99", description: "Served on fresh bread smothered in gravy and served with coleslaw" },
    ],
  },
  {
    category: "Chicken, Fish & Vegetarian",
    items: [
      { name: "Chicken Burger", price: "$17.99", description: "Crispy or seasoned chicken breast topped with lettuce, tomato. Add cheese +$1.99, bacon +$1.99, jalapeños +$1.99, buffalo sauce +$1.29" },
      { name: "Perch Burger", price: "$18.99", description: "2 pieces house breaded perch on a bun with lettuce, tomato and onion. Served with tartar, lemon and coleslaw" },
      { name: "Chicken Fingers (4) & Fries", price: "$16.99" },
      { name: "Cod & Chips (1 piece)", price: "$12.99", description: "English style battered cod. Served with tartar & coleslaw" },
      { name: "Cod & Chips (2 piece)", price: "$16.99", description: "English style battered cod. Served with tartar & coleslaw. Side gravy (4oz) +$1.99" },
      { name: "Cod Burger", price: "$15.99", description: "English style battered cod on a bun topped with lettuce, tomato, onion. Served with tartar sauce & coleslaw" },
      { name: "Lake Erie Yellow Perch", price: "$23.99", description: "3 pieces Panko breaded perch served with tartar, lemon & coleslaw" },
      { name: "Beyond Meat Burger", price: "$18.99", description: "A 6oz plant based patty, topped with lettuce, tomato & onion" },
      { name: "Lake Erie Yellow Perch Platter (perch only)", price: "$49.99", description: "One pound of perch served with lemon & tartar sauce" },
      { name: "Piece of Perch", price: "$4.99", description: "Add a piece of perch to ANY meal!" },
    ],
  },
  {
    category: "Breakfast Meals",
    items: [
      { name: "Rise & Shine", price: "$10.99", description: "2 eggs, bacon, ham OR sausage, toast & home fries" },
      { name: "Hungrymans Breakfast", price: "$17.99", description: "3 eggs, 3 pieces of bacon, 3 pieces of sausage, toast & home fries" },
    ],
  },
  {
    category: "Pancakes & French Toast",
    items: [
      { name: "3 Buttermilk Pancakes", price: "$12.99", description: "Served with butter & syrup. Upgrade to Rodgers Maple Syrup +$1.99 (2oz). Add bacon, ham or sausage (3) +$3.99" },
      { name: "2 Buttermilk Pancakes", price: "$10.99" },
      { name: "1 Buttermilk Pancake", price: "$7.99" },
      { name: "3 Blueberry Pancakes", price: "$13.99" },
      { name: "2 Blueberry Pancakes", price: "$11.99" },
      { name: "1 Blueberry Pancake", price: "$8.99" },
      { name: "3 French Toast", price: "$10.99" },
      { name: "2 French Toast", price: "$9.99" },
      { name: "1 French Toast", price: "$7.99" },
    ],
  },
  {
    category: "Breakfast Sandwiches",
    items: [
      { name: "Fried Egg Sandwich", price: "$8.49", description: "Choice of English muffin, white, brown or rye toast. Served with home fries" },
      { name: "Western Sandwich", price: "$10.99", description: "2 eggs with ham, onion & green pepper" },
      { name: "BLT Sandwich", price: "$10.99" },
      { name: "Grilled Cheese", price: "$10.49", description: "Add tomato & onion +$1.99, add bacon or ham +$3.49" },
      { name: "Bagel with Cream Cheese", price: "$4.99", description: "Plain, cinnamon raisin or everything" },
      { name: "Chili (7oz) & Toast", price: "$9.99" },
    ],
  },
  {
    category: "Kids Breakfast",
    items: [
      { name: "Breakfast", price: "$8.99", description: "One egg, 2 pieces of meat, one slice of toast & home fries. Choice of milk, juice, pop or iced tea" },
      { name: "Kids Pancakes (2)", price: "$9.99", description: "Add side bacon, ham or sausage (2) +$11.99" },
      { name: "Kids French Toast (2)", price: "$9.99", description: "Add side bacon, ham or sausage (2) +$11.99" },
      { name: "Kids Bluberry Pancakes (2)", price: "$10.99", description: "Add side bacon, ham or sausage (2) +$12.99" },
    ],
  },
  {
    category: "Plenty O'Benny",
    items: [
      { name: "Classic Eggs Benedict", price: "$16.99", description: "2 poached eggs, Canadian back bacon. Served on an English muffin with hollandaise sauce & home fries" },
      { name: "Meat Benedict", price: "$19.99", description: "2 poached eggs, Canadian back bacon, bacon and ham" },
      { name: "Smoked Salmon Benedict", price: "$19.99", description: "2 poached eggs with smoked salmon & dill" },
      { name: "Perch Benedict", price: "$22.99", description: "2 poached eggs, 2 pieces of perch" },
      { name: "Greek Benedict", price: "$17.99", description: "2 poached eggs, sliced tomato, fried onions, black olives & feta cheese" },
      { name: "Veggie Benedict", price: "$16.99", description: "2 poached eggs, tomato, fried mushroom & onion" },
      { name: "Angry Benedict", price: "$17.99", description: "2 poached eggs, Canadian back bacon, hot peppers & drizzled with house hot sauce" },
    ],
  },
  {
    category: "Omelettes",
    items: [
      { name: "Western Omelette", price: "$16.99", description: "Ham, onion, green pepper & mixed cheese. Made with 3 eggs, served with home fries" },
      { name: "Meat Lovers Omelette", price: "$18.99", description: "Bacon, ham, sausage & mixed cheese" },
      { name: "Veggie Omelette", price: "$15.99", description: "Green pepper, onion, tomato, mushroom & mixed cheese" },
      { name: "Greek Omelette", price: "$16.99", description: "Tomato, onion, black olives & feta cheese" },
      { name: "Chili Cheese Omelette", price: "$18.99", description: "Homemade chili & mixed cheese" },
      { name: "Cheesy Jalapeno Omelette", price: "$16.99", description: "Jalapeno slices, tomato & mixed cheese" },
    ],
  },
  {
    category: "House Specialties",
    items: [
      { name: "Breakfast Poutine", price: "$17.99", description: "2 scrambled eggs, chopped ham, hollandaise sauce, cheese, served on home fries with an English muffin" },
      { name: "Canadian Back Bacon on a Bun", price: "$16.99", description: "3 slices of back bacon, lettuce, tomato, onion and melted cheese. Served with home fries" },
      { name: "Breakfast Club", price: "$16.99", description: "Bacon, lettuce & tomato topped with a fried egg & melted mixed cheese on 2 slices of toast. Served with home fries" },
      { name: "Avocado Toast", price: "$15.99", description: "Half avocado served on an English muffin with chopped tomato & a sprinkle of sea salt, served with home fries. Add 2 eggs +$1.99" },
      { name: "Smoked Salmon on a Bagel", price: "$18.99", description: "Atlantic smoked salmon served on an everything bagel with cream cheese, lettuce, tomato. Red onion & capers on the side. Served with home fries" },
      { name: "Chili Cheese Home Fries", price: "$17.99", description: "Home fries topped with mixed cheese, homemade chili & 2 poached eggs. Served with an English muffin" },
    ],
  },
  {
    category: "Sides",
    items: [
      { name: "Toast (2) with jam", price: "$3.99" },
      { name: "English Muffin", price: "$3.99" },
      { name: "Single Piece of Perch", price: "$4.99" },
      { name: "Bacon, Ham or Sausage (3)", price: "$3.99" },
      { name: "Sliced Tomatoes (4)", price: "$3.99" },
      { name: "Avocado Half", price: "$3.99" },
      { name: "Hollandaise Sauce (2oz)", price: "$1.99" },
      { name: "Home Fries", price: "$6.99" },
      { name: "Hash Brown Triangles (6)", price: "$5.99" },
    ],
  },
  {
    category: "Kids Menu",
    items: [
      { name: "Chicken Nuggets with Fries", price: "$9.99", description: "Choice of white or chocolate milk, orange or apple juice, pop or iced tea" },
      { name: "Grilled Cheese with Fries", price: "$9.99" },
      { name: "Pogo with Fries", price: "$9.99" },
    ],
  },
];