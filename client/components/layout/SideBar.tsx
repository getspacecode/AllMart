"use client";

import { useSidebar } from "@/components/context/SidebarContext";
import { usePathname, useRouter } from "next/navigation";
import {
  AtSign,
  Autobrightness,
  CardAdd,
  ChatRoundDots,
  Dollar,
  Gift2,
  ListSquare,
  Notification3,
  Refresh,
  Rocket,
  Save,
  Setting,
  Star,
  User,
} from "reicon-react";
import useUser from "../hooks/query/useUser";
import { useMounted } from "../context/useMounted";
import useMyListing from "../hooks/query/useListing/query/useMyListing";

export default function Sidebar() {
  const { isOpen, close } = useSidebar();
  const path = usePathname();
  const router = useRouter();

  const mounted = useMounted();

  const { data: user, isLoading: isLoadingUser } = useUser();

  const { data: myList = [] } = useMyListing(user?.userId ?? "");

  const SidebarProops = [
    {
      index: 0,
      icon: <Autobrightness size={20} />,
      text: "My app",
      link: "/my-app",
    },
    {
      index: 1,
      id: "divider",
    },
    {
      index: 2,
      icon: <ListSquare size={20} />,
      text: "Listings",
      link: "/listing/my-listing",
      length: myList.length,
    },
    {
      index: 2.1,
      icon: <ChatRoundDots size={20} />,
      text: "Chat",
      link: "/chats",
    },
    {
      index: 2.2,
      icon: <Notification3 size={20} />,
      text: "Notification",
      link: "/notification/notification-center",
    },
    {
      index: 3,
      id: "divider",
    },
    {
      index: 4.1,
      icon: <Rocket size={20} />,
      text: "Promotion",
      link: "/boost/promotion",
    },
    {
      index: 4.2,
      icon: <Refresh size={20} />,
      text: "Restore",
      link: "/boost/restore",
    },
    {
      index: 5,
      id: "divider",
    },
    {
      index: 6,
      icon: <Star size={20} />,
      text: "Rating",
      link: "/rating/received",
    },
    {
      index: 6.1,
      icon: <Save size={20} />,
      text: "Saved",
      link: "/saved",
    },
    {
      index: 7,
      id: "divider",
    },
    {
      index: 8,
      icon: <Dollar size={20} />,
      text: "Balance",
      link: "/payment/balance",
    },
    {
      index: 8.1,
      icon: <CardAdd size={20} />,
      text: "Top up",
      link: "/payment/top-up",
    },
    {
      index: 9,
      id: "divider",
    },
    {
      index: 10,
      icon: <Setting size={20} />,
      text: "Settings",
      link: "/settings",
    },
  ];

  const handleItemClick = (link?: string) => {
    if (window.innerWidth < 768) {
      close();
    }
    if (link) router.push(link);
  };

  if (path.startsWith("/auth")) {
    return null;
  }

  return (
    <div
      className={`fixed left-0 md:top-20 top-0 z-20 bg-background flex flex-col gap-2 items-center
    transition-all duration-300 ease-in-out md:py-2
    overflow-x-hidden overflow-y-auto overscroll-y-contain
    [height:100dvh] md:h-[calc(100vh-5rem)]
    ${
      isOpen
        ? "flex w-[50%] md:w-55 p-2 border-r-2 border-r-border-color1"
        : "hidden md:flex md:w-20 md:p-2 md:border-r-2 md:border-r-border-color1"
    }`}
    >
      {/* User Info */}
      <div
        className={`${isOpen ? "flex" : "md:hidden flex"} flex-col flex-wrap items-start justify-start gap-2 w-full px-3 mt-3 cursor-pointer`}
        onClick={() => router.push(user ? `/profile/my-profile` : "")}
      >
        <span className="text-sm flex items-center justify-between w-full gap-2">
          <User size={20} />
          {!mounted || isLoadingUser ? (
            <div className="w-max h-3 bg-neutral-800/50 px-10 py-2 animate-pulse rounded-full" />
          ) : (
            user?.fullName
          )}
        </span>
        <span className="text-xs flex items-center justify-between w-full gap-2">
          <AtSign size={20} />
          {!mounted || isLoadingUser ? (
            <div className="w-max h-3 bg-neutral-800/50 px-15 py-2 animate-pulse rounded-full" />
          ) : (
            user?.email
          )}
        </span>
      </div>

      {/* Divider */}
      <div
        className={`${isOpen ? "flex" : "md:hidden flex"} border-t border-t-border-color1 w-full h-1`}
      />

      {/* Sidebar Proops */}
      <div
        className={`flex flex-col ${
          isOpen ? "items-start" : "items-center"
        } gap-2 w-full shrink-0 pb-24`}
      >
        {SidebarProops.map((item) => {
          if (item.id === "divider") {
            return (
              <div
                key={item.index}
                className="flex items-center justify-center w-full"
              >
                <div className="w-full border-t border-t-border-color1" />
              </div>
            );
          }

          return (
            <div
              key={item.index}
              onClick={() => handleItemClick(item.link)}
              className={`flex items-center ${isOpen ? "justify-between" : "justify-center"} ${
                (item.link === "/rating/received" &&
                  (path.startsWith("/rating/received") ||
                    path.startsWith("/rating/given"))) ||
                path === item.link
                  ? "bg-surface/80"
                  : ""
              } gap-2 h-10 w-full md:p-2 p-5 rounded-xl cursor-pointer hover:bg-surface/80 transition-all duration-300 ease-in-out relative`}
            >
              <div className="flex items-center gap-2">
                {item.icon}
                <span className={`${isOpen ? "flex" : "hidden"} text-sm`}>
                  {item.text}
                </span>
              </div>

              {mounted && (item.length ?? 0) > 0 && (
                <div
                  className={`${
                    isOpen
                      ? "relative text-sm"
                      : "text-xs p-1 rounded-full bg-surface2 absolute top-0 right-2"
                  }`}
                >
                  {item.length! > 9 ? "9+" : item.length}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
