"use client";
import { useEffect, useRef, useState } from "react";
import { MenuItem } from "@/data/menuData";

export default function MenuItemRow({ name, price, description }: MenuItem) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-1 border-b pb-4 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="flex justify-between items-baseline gap-4">
        <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "14px", color: "#fff" }}>
          {name}
        </span>
        <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "14px", color: "rgba(255,255,255,0.7)", whiteSpace: "nowrap" }}>
          {price}
        </span>
      </div>
      {description && (
        <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "12px", color: "rgba(255,255,255,0.45)", lineHeight: "1.6" }}>
          {description}
        </p>
      )}
    </div>
  );
}