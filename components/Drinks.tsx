"use client";

import { useState } from "react";

const drinksData = {
  Beer: {
    "Beer on Tap": [
      { name: "Domestic — Budweiser, Bud Light", price: "$5.18", description: "20oz" },
      { name: "Premium — Alexanders Keiths IPA, Alexanders Keiths Red, Shock Top Wheat Ale, Rolling Rock, Michelob Ultra", price: "$6.11", description: "20oz" },
      { name: "Import — Stella Artois Belgian Lager", price: "$6.64", description: "16oz" },
      { name: "Craft — Millstreet Cobblestone Stout", price: "$6.64", description: "20oz" },
      { name: "782 Taphouse Lager", price: "$5.35", description: "20oz" },
    ],
    "Beer in a Bottle": [
      { name: "Domestic — Budweiser, Bud Light, Labatts Blue, Coors Light, OV", price: "$4.11", description: "341ml" },
      { name: "Premium — Michelob Ultra", price: "$5.09", description: "341ml" },
      { name: "Import — Corona, Corona Light", price: "$6.11", description: "330ml" },
    ],
    "Beer in a Can": [
      { name: "Rail City Brewery, Mill Street, 100th Meridian, Mill Street Organic Amber Lager", price: "$6.99", description: "473ml" },
      { name: "Guinness", price: "$6.25", description: "Import 440ml" },
    ],
  },
  Wine: {
    "House Wine": [
      { name: "House White — Tocornal Sauvignon Blanc", price: "$6.50 / $19 / $35", description: "6oz Glass / ½ Litre / Litre" },
      { name: "House Red — Donini Merlot", price: "$6.50 / $19 / $35", description: "6oz Glass / ½ Litre / Litre" },
      { name: "Zinfandel — E&J Gallo Zinfandel", price: "$7 / $20 / $27", description: "6oz Glass / ½ Litre / Bottle" },
      { name: "Red — Lindemans Bin 45 Cabernet Sauvignon", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
      { name: "McMannis Cabernet Sauvignon", price: "$11 / $42", description: "6oz Glass / 750ml Bottle" },
    ],
    "Fine Wine": [
      { name: "Peller Family Estates Pinot Grigio", price: "$7 / $20 / $37", description: "6oz Glass / ½ Litre / Litre" },
      { name: "Fetzer Chardonnay", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
      { name: "Open Reisling", price: "$8 / $31", description: "6oz Glass / 750ml Bottle" },
      { name: "Santa Margherita Pinot Grigio", price: "$11 / $42", description: "6oz Glass / 750ml Bottle" },
    ],
  },
};

type DrinkCategory = keyof typeof drinksData;

export default function Drinks() {
  const [activeTab, setActiveTab] = useState<DrinkCategory>("Beer");

  return (
    <section id="drinks" className="relative w-full px-8 pb-24" style={{ backgroundImage: "url('/wood.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 max-w-5xl mx-auto pt-24">
        <div className="text-center mb-12">
          <p className="fade-up uppercase tracking-[0.3em] text-xs mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.5)", animationDelay: "0.1s" }}>
            What We Pour
          </p>
          <h2 className="fade-up uppercase text-white" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "clamp(32px, 4vw, 52px)", animationDelay: "0.2s" }}>
            Drinks
          </h2>
          <div className="fade-up w-12 h-[2px] mx-auto mt-4" style={{ backgroundColor: "rgba(255,255,255,0.3)", animationDelay: "0.3s" }} />
          <p className="fade-up mt-4 text-xs" style={{ fontFamily: "'Raleway', sans-serif", color: "rgba(255,255,255,0.35)", animationDelay: "0.35s" }}>
            Prices do not include tax
          </p>
        </div>

        <div className="fade-up flex flex-wrap justify-center gap-2 mb-12" style={{ animationDelay: "0.4s" }}>
          {(Object.keys(drinksData) as DrinkCategory[]).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className="px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer" style={{ fontFamily: "'Raleway', sans-serif", fontWeight: activeTab === tab ? 700 : 400, color: activeTab === tab ? "#000" : "rgba(255,255,255,0.6)", background: activeTab === tab ? "#fff" : "transparent", border: "1px solid", borderColor: activeTab === tab ? "#fff" : "rgba(255,255,255,0.2)" }}>
              {tab}
            </button>
          ))}
        </div>

        <div className="fade-up" style={{ minHeight: "520px", animationDelay: "0.5s" }}>
          {Object.entries(drinksData[activeTab]).map(([subcategory, items]) => (
            <div key={subcategory} className="mb-10">
              <h3 className="uppercase mb-4 pb-2" style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 400, fontSize: "16px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.5)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                {subcategory}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {items.map((item) => (
                  <div key={item.name} className="flex flex-col gap-1 border-b pb-4" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                    <div className="flex justify-between items-baseline gap-4">
                      <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "14px", color: "#fff" }}>{item.name}</span>
                      <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "14px", color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>{item.price}</span>
                    </div>
                    {item.description && (
                      <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>{item.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-b from-transparent to-black z-10" />
    </section>
  );
}