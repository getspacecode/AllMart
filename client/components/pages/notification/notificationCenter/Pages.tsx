"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft2 } from "reicon-react";
import { NotificationPrefs } from "./types/notificationTypes";
import { useEffect, useState } from "react";
import {
  getNotificationPrefs,
  setNotificationPref,
} from "./lib/notificationPrefs";

export function NotificationCenterPages() {
  const router = useRouter();
  const [prefs, setPrefs] = useState<NotificationPrefs>({});

  useEffect(() => {
    setPrefs(getNotificationPrefs());
  }, []);

  const handleChange = (key: string, value: "yes" | "no") => {
    const updated = setNotificationPref(key, value);
    setPrefs(updated);
  };

  const Section = [
    {
      index: 1,
      text: "Would you like to receive a notification when you add an ad?",
    },
    {
      index: 2,
      text: "Do you want to receive a notification when someone sends you a message?",
    },
    {
      index: 3,
      text: "Would you like to receive a notification when someone responds to your ad?",
    },
  ];

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Back to my profile */}
        <div
          onClick={() => router.push("/profile/my-profile")}
          className="cursor-pointer md:w-[50%] w-full h-12 rounded-lg bg-surface flex items-center gap-5 px-5"
        >
          <ArrowLeft2 size={24} />
          <span>Back to profile</span>
        </div>

        {/* Notification Section */}
        <div className="flex flex-col items-center gap-5 w-full">
          {Section.map((item) => (
            <div
              key={item.index}
              className="flex flex-col items-start gap-5 md:w-[50%] w-full py-3 px-5 rounded-lg bg-surface"
            >
              {item.text}

              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`pref-${item.index}`}
                    checked={prefs[item.index] === "yes"}
                    onChange={() => handleChange(String(item.index), "yes")}
                  />
                  <span>Yes</span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`pref-${item.index}`}
                    checked={prefs[item.index] === "no"}
                    onChange={() => handleChange(String(item.index), "no")}
                  />
                  <span>No</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
