"use client";

import { logoutReq } from "@/components/hooks/mutation/Profile/Logout";
import useUser from "@/components/hooks/query/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  AtSign,
  Bell,
  Call,
  Dollar,
  Inbox,
  Iphone,
  Logout,
  Package,
  Security,
  Star,
  User,
} from "reicon-react";

export function ProfilePage() {
  const { data: user, isLoading: isLoadingUser } = useUser();
  const router = useRouter();
  const queryClient = useQueryClient();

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

  const BasicInfo = [
    {
      index: 0,
      icon: <User size={24} />,
      text: user?.username,
    },
    {
      index: 1,
      icon: <AtSign size={24} />,
      text: user?.email,
    },
    {
      index: 2,
      icon: <Call size={24} />,
      text: user?.phoneNumber,
    },
  ];

  const UsefulInfo = [
    {
      index: 0,
      icon: <Star size={24} />,
      text: "Average rating",
    },
    {
      index: 1,
      icon: <Dollar size={24} />,
      text: "Balance",
    },
    {
      index: 2,
      icon: <Package size={24} />,
      text: "Total listing",
    },
  ];

  const SettingsAccount = [
    {
      index: 0,
      icon: <User size={24} />,
      text: "Edit personal info",
      href: `/settings/edit/${user?.userId}`,
    },
    {
      index: 1,
      icon: <Security size={24} />,
      text: "Edit security info",
      href: `/settings/security/${user?.userId}`,
    },
    {
      index: 2,
      icon: <Logout size={24} />,
      text: "Logout",
      Onclick: () => logoutMutation.mutate(),
    },
  ];

  const NotificationCenter = [
    {
      index: 0,
      icon: <Bell size={24} />,
      text: "Notification center",
      href: "/notification/notification-center",
    },
    {
      index: 1,
      icon: <Inbox size={24} />,
      text: "Send to email",
      href: "/notification/notification-email",
    },
    {
      index: 2,
      icon: <Iphone size={24} />,
      text: "Push notification",
      href: "/notification/notification-push",
    },
  ];

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header */}
        <div className="flex items-center text-xl">
          Welcome to profile of{" "}
          {isLoadingUser ? (
            <div className="w-max h-8 py-3 px-25 bg-neutral-800/50 animate-pulse rounded-full" />
          ) : (
            user?.fullName
          )}
        </div>

        {/* Info */}
        <div className="mt-10 grid lg:grid-cols-2 grid-cols-1 w-full md:gap-10 gap-5 md:pl-20">
          {/* Basic Info */}
          <div className="px-2 border-2 border-surface h-max py-5 rounded-xl flex flex-col items-center gap-5">
            <span>Basic information</span>
            <div className="border-t-2 border-transparent border-t-surface w-full" />
            {BasicInfo.map((item) => (
              <div
                key={item.index}
                onClick={() => navigator.clipboard.writeText(item.text ?? "")}
                className="cursor-pointer flex items-center justify-between w-full"
              >
                <span>{item.icon}</span>
                {isLoadingUser ? (
                  <div className="h-5 w-40 bg-neutral-800/50 animate-pulse rounded-full" />
                ) : (
                  <span>{item.text}</span>
                )}
              </div>
            ))}
          </div>
          {/* Useful Info */}
          <div className="px-2 border-2 border-surface h-max py-5 rounded-xl flex flex-col items-center gap-5">
            <span>Useful information</span>
            <div className="border-t-2 border-transparent border-t-surface w-full" />
            {UsefulInfo.map((item) => (
              <div
                key={item.index}
                className="flex items-center justify-between w-full"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          {/* Settings Account */}
          <div className="px-2 border-2 border-surface h-max py-5 rounded-xl flex flex-col items-center gap-5">
            <span>Settings account</span>
            <div className="border-t-2 border-transparent border-t-surface w-full" />
            {SettingsAccount.map((item) => (
              <div
                key={item.index}
                onClick={() =>
                  item.href ? router.push(item.href) : item.Onclick?.()
                }
                className="cursor-pointer flex items-center justify-between w-full"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          {/* Notification Center */}
          <div className="px-2 border-2 border-surface h-max py-5 rounded-xl flex flex-col items-center gap-5">
            <span>Notification center</span>
            <div className="border-t-2 border-transparent border-t-surface w-full" />
            {NotificationCenter.map((item) => (
              <div
                key={item.index}
                onClick={() => router.push(item.href)}
                className="cursor-pointer flex items-center justify-between w-full"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
