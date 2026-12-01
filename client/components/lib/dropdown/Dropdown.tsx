"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowBottom } from "reicon-react";

type Option = { id: string; name: string };

export function Dropdown({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (id: string) => void;
  options: Option[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const selected = options.find((o) => o.id === value);

  return (
    <div ref={ref} className="relative w-full">
      <div
        onClick={() => setOpen((p) => !p)}
        className="h-12 w-full bg-surface2 border border-border-color1 rounded-sm px-5 text-sm flex items-center justify-between cursor-pointer"
      >
        <span className={selected ? "" : "text-border-color1"}>
          {selected?.name ?? placeholder}
        </span>
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <ArrowBottom size={24} />
        </span>
      </div>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-full max-h-60 overflow-y-auto bg-surface2 border border-border-color1 rounded-sm z-20">
          {options.map((o) => (
            <div
              key={o.id}
              onClick={() => {
                onChange(o.id);
                setOpen(false);
              }}
              className="px-5 py-3 text-sm cursor-pointer hover:bg-surface3"
            >
              {o.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
