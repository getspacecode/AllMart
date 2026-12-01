"use client";

import {
  categories,
  getSubcategories,
} from "@/components/lib/category/category";
import { Dropdown } from "@/components/lib/dropdown/Dropdown";

type FirstSectionProps = {
  advInput: string;
  setAdvInput: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  group: string;
  setGroup: (v: string) => void;
};

export function FirstSection({
  advInput,
  setAdvInput,
  category,
  setCategory,
  group,
  setGroup,
}: FirstSectionProps) {
  return (
    <div className="flex flex-col items-center gap-5 lg:w-[80%] md:w-[90%] w-full mt-10">
      {/* First Text */}
      <div className="w-full h-12 rounded-2xl bg-surface flex items-center justify-center text-xl">
        Title and category
      </div>

      {/* First Input - Sta se oglasava? */}
      <div className="flex flex-col items-start gap-2 w-full bg-surface3 rounded-lg p-3">
        <span className="text-sm">What is being advertised?</span>

        <input
          type="text"
          value={advInput}
          onChange={(e) => setAdvInput(e.target.value)}
          placeholder="e.g. Iphone 18 Pro"
          className="placeholder:text-border-color1 h-12 w-full bg-surface2 border border-border-color1 rounded-sm outline-0 px-5 text-sm"
        />
      </div>

      {/* Category Selector */}
      <div className="flex flex-col items-center gap-5 w-full bg-surface3 rounded-lg p-3">
        {/* Category */}
        <div className="flex flex-col items-start gap-2 w-full">
          <span className="text-sm">Category</span>

          <Dropdown
            value={category}
            onChange={(label) => {
              setCategory(label);
              setGroup("");
            }}
            options={categories}
            placeholder="Select category"
          />
        </div>

        {/* SubCategory */}
        {category && (
          <div className="flex flex-col items-start gap-2 w-full">
            <span className="text-sm">Group</span>

            <Dropdown
              value={group}
              onChange={setGroup}
              options={getSubcategories(category)}
              placeholder="Select group"
            />
          </div>
        )}
      </div>
    </div>
  );
}
