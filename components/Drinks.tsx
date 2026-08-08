//Drinks.tsx

"use client";
import { useState } from "react";
import { drinksSections, DrinkItem } from "@/data/drinksData";
import MenuItemRow from "./MenuItemRow";

export default function Drinks() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const activeSection = drinksSections[activeTab];

  return (
    <section
      id="drinks"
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
            What We Pour
          </p>
          <h2 className="uppercase text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)" }}>
            Drinks
          </h2>
          <div className="w-12 h-[2px] mx-auto mt-4" style={{ backgroundColor: "rgba(255,255,255,0.3)" }} />
          <p className="mt-4 text-xs" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.35)" }}>
            Prices do not include tax
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {drinksSections.map((section, i) => (
            <button
              key={section.category}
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
              {section.category}
            </button>
          ))}
        </div>

        {/* Items — minHeight locks to tallest tab (Beer with subcategories) */}
        <div className="pb-12" style={{ minHeight: "900px" }}>
          {activeSection.subcategories.map((sub) => (
            <div key={sub.subcategory} className="mb-10">
              <h3
                className="uppercase mb-4 pb-2"
                style={{
                  fontFamily: "'Oswald', sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  letterSpacing: "0.15em",
                  color: "rgba(255,255,255,0.5)",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {sub.subcategory}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {sub.items.map((item: DrinkItem) => (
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