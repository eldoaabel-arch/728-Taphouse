//Menu.tsx

"use client";
import { useState } from "react";
import { menuSections, MenuSection } from "@/data/menuData";
import MenuItemRow from "./MenuItemRow";

interface TabGroup {
  label: string;
  categories: string[];
}

const TAB_GROUPS: TabGroup[] = [
  { label: "Starters", categories: ["Starters"] },
  { label: "Nachos", categories: ["Nachos"] },
  { label: "Loadable Fries", categories: ["Loadable Fries"] },
  { label: "Salads", categories: ["Salads"] },
  { label: "Pizzas", categories: ["Pizzas"] },
  { label: "Flatbreads & Quesadillas", categories: ["Flatbreads & Quesadillas"] },
  { label: "Wraps & Sandwiches", categories: ["Wraps & Sandwiches"] },
  { label: "Burgers", categories: ["Homemade Burgers"] },
  { label: "Chicken, Fish & Vegetarian", categories: ["Chicken, Fish & Vegetarian"] },
  {
    label: "Breakfast",
    categories: [
      "Breakfast Meals",
      "Pancakes & French Toast",
      "Breakfast Sandwiches",
      "Kids Breakfast",
      "Plenty O'Benny",
      "Omelettes",
      "House Specialties",
      "Sides",
    ],
  },
  { label: "Kids Menu", categories: ["Kids Menu"] },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const visibleSections: MenuSection[] = menuSections.filter((s) =>
    TAB_GROUPS[activeTab].categories.includes(s.category)
  );

  return (
    <section
      id="menu"
      className="relative w-full px-8 pb-24"
      style={{
        backgroundImage: "url('/wood.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "scroll",
      }}
    >
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto pt-24">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.5)" }}>
            What We Serve
          </p>
          <h2 className="uppercase text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)" }}>
            Our Menu
          </h2>
          <div className="w-12 h-[2px] mx-auto mt-4" style={{ backgroundColor: "rgba(255,255,255,0.3)" }} />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TAB_GROUPS.map((group, i) => (
            <button
              key={group.label}
              onClick={() => setActiveTab(i)}
              className="px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer"
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: activeTab === i ? 700 : 400,
                color: activeTab === i ? "#000" : "rgba(255,255,255,0.6)",
                background: activeTab === i ? "#fff" : "transparent",
                border: "1px solid",
                borderColor: activeTab === i ? "#fff" : "rgba(255,255,255,0.2)",
              }}
            >
              {group.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="pb-12">
          {visibleSections.map((section) => (
            <div key={section.category} className="mb-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {section.items.map((item) => (
                  <MenuItemRow key={item.name} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  );
}