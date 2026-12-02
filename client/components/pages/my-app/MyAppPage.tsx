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
    <div className="flex justify-center w-full min-h-screen md:pt-25 pt-5 pb-25 md:pb-5 md:pl-25 px-4">
      <div className="flex flex-col items-center gap-6 w-full max-w-5xl">
        {/* Header text */}
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl md:text-xl font-semibold">
            Download AllMart app
          </h1>
          <span className="text-sm text-border-color2">
            See below for instructions
          </span>
        </div>

        {/* Platform */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full sm:w-auto mt-6 sm:mt-10">
          {Platforms.map((item) => (
            <div
              key={item.index}
              className="flex flex-col items-center gap-3 bg-surface2 p-5 w-full sm:w-55 rounded-xl"
            >
              <div className="text-sm text-border-color2">{item.text}</div>
              <div className="flex items-center gap-3">
                <span>{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sectors */}
        <div className="flex lg:flex-row flex-col items-stretch lg:items-center lg:justify-between justify-center gap-10 lg:w-[80%] w-full mt-6 sm:mt-10">
          {/* Sector One */}
          <div className="flex flex-col items-start gap-4 w-full lg:w-auto">
            <h2 className="text-xl sm:text-2xl font-semibold">Instructions</h2>

            <div className="flex flex-col gap-4 w-full">
              {downloadSteps.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-start gap-1 bg-surface2/50 sm:bg-transparent p-3 sm:p-0 rounded-lg"
                >
                  <div className="flex items-start gap-2 font-medium">
                    <span className="shrink-0">{item.id}.</span>
                    <span>{item.title}</span>
                  </div>
                  <div className="text-sm text-border-color2 pl-5">
                    {item.description}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start sm:items-center gap-1 mt-4 sm:mt-10 text-sm text-gray-500">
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
          <div className="hidden md:flex flex-col items-center gap-2 mt-6 shrink-0">
            <span className="text-xs text-border-color2">Scan to download</span>
            <QrCode size={300} className="border border-border-color1" />
          </div>
        </div>
      </div>
    </div>
  );
}
