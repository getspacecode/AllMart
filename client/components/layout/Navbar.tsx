"use client";

import { useSidebar } from "@/components/context/SidebarContext";
import logo from "@/public/icon.png";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  CartShopping,
  CloseCircle,
  Plus,
  ProfileCircle,
  Search4,
  SortDesc,
  Widget2,
  Widget3,
} from "reicon-react";
import useUser from "../hooks/query/useUser";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Navbar() {
  const router = useRouter();
  const path = usePathname();
  const { toggle, isOpen } = useSidebar();
  const [show, setShow] = useState(false);

  const { data: user } = useUser();

  if (path.startsWith("/auth")) {
    return null;
  }

  return (
    <div className="fixed md:top-0 bottom-0 z-50 w-full flex items-center justify-center h-20 bg-background">
      <div className="md:border-b-2 border-t-2 border-border-color1 w-full h-full flex items-center justify-between gap-5 p-5">
        {/* First Section */}
        <div className="flex items-center md:gap-10 gap-2">
          <div className="cursor-pointer" onClick={toggle}>
            {isOpen ? <Widget3 size={24} /> : <Widget2 size={24} />}
          </div>

          <div
            onClick={() => router.push("/")}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Image
              src={logo}
              alt=""
              className="w-8 h-8 rounded-full"
              placeholder="blur"
            />
            <div className="lg:text-2xl text-lg">All Mart</div>
          </div>
        </div>

        {/* Second Section */}
        <div className="md:flex hidden xl:w-150 lg:w-100 md:w-80 h-12 relative">
          {/* Search Icon */}
          <div className="rounded-l-xl h-full w-10 bg-border-color1 hover:scale-105 transition-all duration-200 ease-in-out flex items-center justify-center cursor-pointer">
            <Search4 size={20} />
          </div>

          <input
            type="text"
            placeholder="Search..."
            className="w-full h-full rounded-r-xl border-2 border-border-color1 p-2 pr-8 outline-0"
          />

          {/* Better Filter */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer">
            <SortDesc size={24} />
          </div>
        </div>

        {/* Third Section */}
        <div className="flex items-center gap-5">
          {/* Mobile Search */}
          <div
            onClick={() => setShow((prev) => !prev)}
            className="md:hidden flex cursor-pointer"
          >
            {show ? <CloseCircle size={24} /> : <Search4 size={24} />}
          </div>

          {/* Profile */}
          <div
            onClick={() =>
              router.push(user ? `/profile/my-profile` : `/auth/signin`)
            }
            className="cursor-pointer"
          >
            <ProfileCircle size={24} />
          </div>

          {/* Cart */}
          <div className="cursor-pointer">
            <CartShopping size={24} />
          </div>

          {/* Add Listing */}
          <div
            onClick={() => router.push("/listing/add-listing")}
            className="flex items-center gap-2 p-3 bg-surface rounded-xl cursor-pointer hover:bg-surface/50 transition-all duration-200 ease-in-out"
          >
            <span className="lg:flex hidden">Add a Listing</span>
            <Plus size={24} />
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            initial={{ y: -5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 5, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="md:hidden flex items-center justify-center gap-5 absolute -top-20 w-full p-5 bg-surface"
          >
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-full rounded-xl border-2 border-border-color1 p-2 outline-0"
            />

            <div>
              <Search4 size={24} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
