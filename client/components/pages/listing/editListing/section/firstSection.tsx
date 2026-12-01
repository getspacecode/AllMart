"use client";

import useListingById from "@/components/hooks/query/useListing/query/useListingById";
import {
  categories,
  getSubcategories,
} from "@/components/lib/category/category";
import { Dropdown } from "@/components/lib/dropdown/Dropdown";
import { useEffect } from "react";

type FirstSectionDto = {
  newAdvInput: string;
  setNewAdvInput: (v: string) => void;
  newCategory: string;
  setNewCategory: (v: string) => void;
  newGroup: string;
  setNewGroup: (v: string) => void;
  listingId: string;
};

export function FirstSection({
  newAdvInput,
  setNewAdvInput,
  newCategory,
  setNewCategory,
  newGroup,
  setNewGroup,
  listingId,
}: FirstSectionDto) {
  const { data: list } = useListingById(listingId);

  useEffect(() => {
    setNewAdvInput(list?.title || "");
    setNewCategory(list?.category || "");
    setNewGroup(list?.group || "");
  }, [list?.listingId]);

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
          value={newAdvInput}
          onChange={(e) => setNewAdvInput(e.target.value)}
          placeholder="e.g. Iphone 18 Pro"
          className="placeholder:text-border-color1 h-12 w-full bg-surface2 border border-border-color1 rounded-sm outline-0 px-5 text-sm"
        />
      </div>

      {/* Category Selector */}
      <div className="flex flex-col items-center gap-5 w-full bg-surface3 rounded-lg p-3">
        {/* Category */}
        <div className="flex flex-col items-start gap-2 w-full">
          <span className="text-sm">New Category</span>

          <Dropdown
            value={newCategory}
            onChange={(label) => {
              setNewCategory(label);
              setNewGroup("");
            }}
            options={categories}
            placeholder="Select category"
          />
        </div>

        {/* SubCategory */}
        {newCategory && (
          <div className="flex flex-col items-start gap-2 w-full">
            <span className="text-sm">New Group</span>

            <Dropdown
              value={newGroup}
              onChange={setNewGroup}
              options={getSubcategories(newCategory)}
              placeholder="Select group"
            />
          </div>
        )}
      </div>
    </div>
  );
}
