"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { countries, type Country } from "./countries";

const flag = (code: string) =>
  `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

type Props = {
  value: Country;
  onChange: (country: Country) => void;
};

export default function CountrySelect({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial.includes(search),
  );

  function close() {
    setOpen(false);
    setSearch("");
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`h-12 px-3 flex items-center justify-center gap-2 rounded-lg border text-sm backdrop-blur-md bg-background/5 hover:bg-background/50 transition-all duration-200 ease-in-out ${
          open ? "border-blue" : "border-border-color1"
        }`}
      >
        <Image
          src={flag(value.code)}
          width={24}
          height={16}
          alt={value.name}
          className="rounded-[3px] w-6 h-4 object-cover shadow-sm"
        />
        <span className="font-medium">{value.dial}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 4.5L6 8.5L10 4.5" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={close} />

            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute top-14 left-0 z-50 w-80 bg-background rounded-xl border border-border-color1 shadow-2xl"
            >
              <div className="p-3 border-b border-border-color1">
                <input
                  type="text"
                  autoFocus
                  placeholder="Search country or code..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-background/50 rounded-lg border border-transparent outline-0 focus:bg-background/50 focus:border-blue transition-all"
                />
              </div>

              <ul className="max-h-64 overflow-y-auto p-1.5">
                {filtered.length === 0 && (
                  <li className="p-4 text-sm text-center text-gray-400">
                    No results found
                  </li>
                )}
                {filtered.map((c) => {
                  const selected = c.code === value.code;
                  return (
                    <li
                      key={c.code}
                      onClick={() => {
                        onChange(c);
                        close();
                      }}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-colors duration-150 ${
                        selected
                          ? "bg-blue/10 text-blue font-medium"
                          : "hover:bg-surface"
                      }`}
                    >
                      <Image
                        src={flag(c.code)}
                        width={24}
                        height={16}
                        alt={c.name}
                        className="rounded-[3px] w-6 h-4 object-cover shadow-sm shrink-0"
                      />
                      <span className="flex-1 truncate">{c.name}</span>
                      <span
                        className={selected ? "text-blue" : "text-gray-400"}
                      >
                        {c.dial}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
