"use client";

import { logoutReq } from "@/components/hooks/mutation/Profile/Logout";
import useUser from "@/components/hooks/query/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Bell, Inbox, Iphone, Package, Shield2, User } from "reicon-react";

export function SettingsPage() {
  const router = useRouter();
  const { data: user } = useUser();
  const queryClient = useQueryClient();

  const Sections = [
    {
      id: "edit",
      index: 0,
    },
    {
      index: 1,
      text: "Edit personal info",
      icon: <User size={24} />,
      href: `/settings/edit/${user?.userId}`,
    },
    {
      index: 2,
      text: "Edit security linfo",
      icon: <Shield2 size={24} />,
      href: `/settings/security/${user?.userId}`,
    },
    {
      id: "notification",
      index: 2.1,
    },
    {
      index: 3,
      text: "Notification center",
      icon: <Bell size={24} />,
      href: `/notification/notification-center`,
    },
    {
      index: 4,
      text: "Notification email",
      icon: <Inbox size={24} />,
      href: `/notification/notification-email`,
    },
    {
      index: 5,
      text: "Push notification",
      icon: <Iphone size={24} />,
      href: `/notification/notification-push`,
    },
    {
      id: "listing",
      index: 5.1,
    },
    {
      index: 6,
      text: "My Listing",
      icon: <Package size={24} />,
      href: `/listing/my-listing`,
    },
  ];

  const logoutMutation = useMutation({
    mutationFn: logoutReq,
    onSuccess: () => {
      queryClient.clear();
      router.replace("/auth/signin");
    },
    onError: (err) => {
      console.log(err);
    },
  });

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 relative">
      <div className="flex flex-col items-center gap-5 w-full md:pl-20">
        {/* Sections */}
        <div className="flex flex-col items-center gap-5 w-full">
          {Sections.map((item) => {
            if (item.id === "edit") {
              return (
                <div
                  key={item.index}
                  className="mt-5 flex items-center justify-center gap-5 w-full"
                >
                  <div className="text-lg">Profile section</div>
                </div>
              );
            } else if (item.id === "notification") {
              return (
                <div
                  key={item.index}
                  className="mt-5 flex items-center justify-center gap-5 w-full"
                >
                  <div className="text-lg">Notification section</div>
                </div>
              );
            } else if (item.id === "listing") {
              return (
                <div
                  key={item.index}
                  className="mt-5 flex items-center justify-center gap-5 w-full"
                >
                  <div className="text-lg">Listing section</div>
                </div>
              );
            }

            return (
              <div
                key={item.index}
                onClick={() => router.push(item.href ? item.href : "")}
                className="flex items-center justify-between w-full py-3 px-5 cursor-pointer rounded-lg bg-surface2 hover:bg-surface2/80"
              >
                <span>{item.text}</span>
                <span>{item.icon}</span>
              </div>
            );
          })}
        </div>

        {/* logout Section */}
        <div className="flex flex-col gap-5 items-center justify-center w-full">
          <div className="flex items-center justify-center gap-5 w-full">
            Logout
          </div>

          <div
            onClick={() => logoutMutation.mutate()}
            className="flex items-center justify-center w-[50%] h-12 bg-red hover:bg-red/80 transition-all duration-200 ease-in-out cursor-pointer rounded-lg"
          >
            Logout
          </div>
        </div>
      </div>
    </div>
  );
}
