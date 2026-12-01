"use client";

import { QrCode } from "@/components/lib/qr-skener/getQrCode";
import AppleIcon from "@/components/reicon/Apple";
import GooglePlayIcon from "@/components/reicon/PlayStore";

export function MyAppPage() {
  const Platforms = [
    {
      index: 0,
      platform: "android",
      text: "Download on the",
      name: "Play Store",
      icon: <GooglePlayIcon />,
    },
    {
      index: 1,
      platform: "ios",
      text: "Download on the",
      name: "App Store",
      icon: <AppleIcon />,
    },
  ];

  const downloadSteps = [
    {
      id: 1,
      title: "Open the store on your phone",
      description:
        "Tap Google Play on Android or the App Store on iPhone. Search for “AllMart”.",
    },
    {
      id: 2,
      title: "Install the app",
      description:
        "Tap Install (Android) or Get (iOS) and wait for the download to finish.",
    },
    {
      id: 3,
      title: "Sign in and start using it",
      description:
        "Open AllMart and log in with the same account you use on the web.",
    },
  ];

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-25">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header text */}
        <div className="flex flex-col items-center gap-5">
          <span className="text-xl">Download AllMart app</span>
          <span>See below for instructions</span>
        </div>

        {/* Platform */}
        <div className="flex items-center gap-5 mt-10">
          {Platforms.map((item) => (
            <div
              key={item.index}
              className="flex flex-col items-center gap-5 bg-surface2 p-5 w-55 h-max rounded-xl"
            >
              <div>{item.text}</div>
              <div className="flex items-center gap-5">
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sectors */}
        <div className="flex lg:flex-row flex-col items-center lg:justify-between justify-center lg:w-[80%] w-full mt-10">
          {/* Sector One */}
          <div className="flex flex-col lg:items-start items-center gap-2">
            <h2 className="text-2xl">Instructions</h2>
            {downloadSteps.map((item) => (
              <div key={item.id} className="flex flex-col items-start gap-5">
                <div className="flex items-center gap-2">
                  {item.id}.<span>{item.title}</span>
                </div>
                <div>{item.description}</div>
              </div>
            ))}

            <div className="flex flex-col items-center gap-2 mt-10 text-sm text-gray-500">
              <span>Having trouble installing?</span>
              <a
                href="mailto:support@allmart.com"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Contact support
              </a>
            </div>
          </div>

          {/* Sector Two */}
          <div className="hidden md:flex flex-col items-center gap-2 mt-6">
            <span className="text-xs text-border-color2">Scan to download</span>
            <QrCode size={300} className="border border-border-color1" />
          </div>
        </div>
      </div>
    </div>
  );
}
