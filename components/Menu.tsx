"use client";

import { useState } from "react";

const menuData = {
  Starters: [
    { name: "Garlic Bread", price: "$7.99", description: "Add cheese +$1.99, bacon +$1.99, jalapeños +$1.55" },
    { name: "Bowl of Soup with Crackers", price: "$5.99" },
    { name: "Mozzarella Stix", price: "$8.99" },
    { name: "Pickle Spears", price: "$5.99" },
    { name: "Sweet Potato Fries", price: "$7.99" },
    { name: "Chili & Toast", price: "$8.99" },
    { name: "Onion Rings", price: "$7.99" },
    { name: "Cauliflower Bites", price: "$9.99" },
  ],
  Nachos: [
    { name: "Chicken, Beef or Veggie", price: "$16.99", description: "Tortilla chips topped with onions, tomatoes, green pepper and mixed cheese. Served with salsa and sour cream. Add jalapeños +$1.55" },
    { name: "Nachos Chili & Cheese", price: "$15.99", description: "Tortilla chips layered with mixed cheese and homemade chili. Served with sour cream" },
  ],
  "Loadable Fries": [
    { name: "Poutine", price: "$11.99" },
    { name: "Chili Cheese Fries", price: "$13.99", description: "Served with sour cream" },
    { name: "Loaded Sweet Potato Fries", price: "$14.99", description: "Avocado, tomato, green pepper and mixed cheese. Served with Cajun ranch. Add bacon +$1.99" },
    { name: "Chicken Wings — 2lbs", price: "$23.99", description: "Paradise City, Honey Garlic, Mild, Medium, Hot, Fire & Ice, Cajun, Tex Mex, Chipotle Mango. Add carrots & celery with blue cheese +$2.99" },
    { name: "Chicken Wings — 1lb", price: "$12.99" },
    { name: "Chicken Wings — 1/2lb", price: "$6.99" },
  ],
  Salads: [
    { name: "Garden Salad", price: "$8.99", description: "Mixed greens, tomato, cucumber, red onion, green pepper and mixed cheese. Add seasoned chicken +$4.99, breaded chicken +$4.99, piece of perch +$4.99" },
    { name: "Caesar Salad", price: "$9.99", description: "Romaine tossed in a creamy Caesar dressing topped with garlic croutons, crispy bacon and parmesan cheese" },
    { name: "Greek Salad", price: "$12.99", description: "Lettuce, tomato, cucumber, red onion, kalamata olives tossed in a herb & olive oil dressing topped with feta cheese" },
    { name: "Avocado Salad", price: "$12.99", description: "Sliced avocado on a bed of romaine lettuce with tomato, cucumber, red onion and feta cheese" },
    { name: "Taco Salad", price: "$14.99", description: "Lettuce, tomato, red onion, green peppers, mixed cheese, topped with seasoned chicken or beef served with tortilla chips and Cajun ranch dressing" },
    { name: "Beet & Feta Salad", price: "$12.99", description: "Lettuce, cucumber, red onion, beets and feta cheese tossed in a herb & olive oil dressing" },
  ],
  Pizzas: [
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
};

const tabs = Object.keys(menuData) as (keyof typeof menuData)[];

export default function Menu() {
  const [active, setActive] = useState<keyof typeof menuData>("Starters");

  return (
    <section id="menu" className="relative w-full px-8 pb-24" style={{ backgroundImage: "url('/wood.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 max-w-5xl mx-auto pt-24">
        <div className="text-center mb-12">
          <p className="fade-up uppercase tracking-[0.3em] text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.5)", animationDelay: "0.1s" }}>
            What We Serve
          </p>
          <h2 className="fade-up uppercase text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)", animationDelay: "0.2s" }}>
            Our Menu
          </h2>
          <div className="fade-up w-12 h-[2px] mx-auto mt-4" style={{ backgroundColor: "rgba(255,255,255,0.3)", animationDelay: "0.3s" }} />
        </div>

        <div className="fade-up flex flex-wrap justify-center gap-2 mb-12" style={{ animationDelay: "0.35s" }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActive(tab)} className="px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: active === tab ? 700 : 400, color: active === tab ? "#000" : "rgba(255,255,255,0.6)", background: active === tab ? "#fff" : "transparent", border: "1px solid", borderColor: active === tab ? "#fff" : "rgba(255,255,255,0.2)" }}>
              {tab}
            </button>
          ))}
        </div>

        <div className="fade-up" style={{ minHeight: "520px", animationDelay: "0.45s" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {menuData[active].map((item) => (
              <div key={item.name} className="flex flex-col gap-1 border-b pb-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="flex justify-between items-baseline gap-4">
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "14px", color: "#fff" }}>{item.name}</span>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "14px", color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>{item.price}</span>
                </div>
                {"description" in item && item.description && (
                  <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>{item.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-b from-transparent to-black z-10" />
    </section>
  );
}