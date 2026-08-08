//drinksData.ts

export interface DrinkItem {
  name: string;
  price: string;
  description?: string;
}

export interface DrinkSubcategory {
  subcategory: string;
  items: DrinkItem[];
}

export interface DrinkSection {
  category: string;
  subcategories: DrinkSubcategory[];
}

export const drinksSections: DrinkSection[] = [
  {
    category: "Beer",
    subcategories: [
      {
        subcategory: "Beer on Tap",
        items: [
          { name: "Domestic — Budweiser, Bud Light", price: "$5.18", description: "20oz" },
          { name: "Premium — Alexanders Keiths IPA, Keiths Red, Shock Top, Rolling Rock, Michelob Ultra", price: "$6.11", description: "20oz" },
          { name: "Import — Stella Artois Belgian Lager", price: "$6.64", description: "16oz" },
          { name: "Craft — Millstreet Cobblestone Stout", price: "$6.64", description: "20oz" },
          { name: "782 Taphouse Lager", price: "$5.35", description: "20oz" },
        ],
      },
      {
        subcategory: "Beer in a Bottle",
        items: [
          { name: "Domestic — Budweiser, Bud Light, Labatts Blue, Coors Light, OV", price: "$4.11", description: "341ml" },
          { name: "Premium — Michelob Ultra", price: "$5.09", description: "341ml" },
          { name: "Import — Corona, Corona Light", price: "$6.11", description: "330ml" },
        ],
      },
      {
        subcategory: "Beer in a Can",
        items: [
          { name: "Rail City Brewery, Mill Street, 100th Meridian, Mill Street Organic Amber Lager", price: "$6.99", description: "473ml" },
          { name: "Guinness", price: "$6.25", description: "Import 440ml" },
        ],
      },
    ],
  },
  {
    category: "Wine",
    subcategories: [
      {
        subcategory: "House Wine",
        items: [
          { name: "House White — Tocornal Sauvignon Blanc", price: "$6.50 / $19 / $35", description: "6oz Glass / ½ Litre / Litre" },
          { name: "House Red — Donini Merlot", price: "$6.50 / $19 / $35", description: "6oz Glass / ½ Litre / Litre" },
          { name: "Zinfandel — E&J Gallo", price: "$7 / $20 / $27", description: "6oz Glass / ½ Litre / Bottle" },
          { name: "Red — Lindemans Bin 45 Cabernet Sauvignon", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
          { name: "McMannis Cabernet Sauvignon", price: "$11 / $42", description: "6oz Glass / 750ml Bottle" },
        ],
      },
      {
        subcategory: "Fine Wine",
        items: [
          { name: "Peller Family Estates Pinot Grigio", price: "$7 / $20 / $37", description: "6oz Glass / ½ Litre / Litre" },
          { name: "Fetzer Chardonnay", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
          { name: "Open Reisling", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
          { name: "Santa Margherita Pinot Grigio", price: "$11 / $42", description: "6oz Glass / 750ml Bottle" },
        ],
      },
    ],
  },
  {
    category: "Hot & Cold Drinks",
    subcategories: [
      {
        subcategory: "Coffee & Tea",
        items: [
          { name: "Fresh Brewed Coffee", price: "$2.99" },
          { name: "Fresh Brewed Decaf", price: "$2.99" },
          { name: "Iced Coffee with Vanilla Cream", price: "$5.99" },
          { name: "Orange Pekoe Tea", price: "$2.99" },
          { name: "Herbal Tea", price: "$3.49", description: "Green Tea, Earl Grey, Peppermint, Chamomile" },
          { name: "Hot Chocolate with Whipped Cream", price: "$3.49" },
          { name: "Hot Apple Cider with Sprinkle of Cinnamon", price: "$3.49" },
        ],
      },
      {
        subcategory: "Milk & Juice",
        items: [
          { name: "White or Chocolate Milk", price: "$3.49" },
          { name: "Kids Milk / Small Milk", price: "$2.09" },
          { name: "Orange Juice", price: "$3.49" },
          { name: "Apple Juice", price: "$3.49" },
          { name: "Cranberry Juice", price: "$3.49" },
          { name: "Grapefruit Juice", price: "$3.49" },
          { name: "Pineapple Juice", price: "$3.49" },
          { name: "Tomato Juice", price: "$3.49" },
          { name: "Bottled Water", price: "$1.99" },
        ],
      },
      {
        subcategory: "Soft Drinks",
        items: [
          { name: "Coca Cola Products (Free Refills)", price: "$3.49", description: "Coke, Diet Coke, Sprite, Ginger Ale, Iced Tea, Barq's Root Beer, Fuze Iced Tea" },
        ],
      },
    ],
  },
];