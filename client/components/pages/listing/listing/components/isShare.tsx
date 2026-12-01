"use client";

import FacebookIcon from "@/components/reicon/Facebook";
import TikTokIcon from "@/components/reicon/Tiktok";
import InstagramIcon from "@/public/instagram.svg";
import XIcon from "@/public/x.svg";
import Image from "next/image";
import { Copy3 } from "reicon-react";

export function IsShared() {
  const copyText = () => {
    const url = window.location.href;

    navigator.clipboard.writeText(url);
  };

  const shareToFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "width=600,height=400",
    );
  };

  const shareToX = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("See the listing");

    window.open(
      `https://x.com/intent/post?text=${text}&url=${url}`,
      "_blank",
      "width=600,height=400",
    );
  };

  const OptionsShare = [
    {
      index: 0,
      text: "Copy link",
      icon: <Copy3 size={24} />,
      onClick: copyText,
    },
    {
      index: 1,
      text: "Share to instagram",
      icon: (
        <Image src={InstagramIcon} alt="InstagramIcon" width={24} height={24} />
      ),
      onClick: copyText,
    },
    {
      index: 2,
      text: "Share to Facebook",
      icon: <FacebookIcon />,
      onClick: shareToFacebook,
    },
    {
      index: 3,
      text: "Share to X",
      icon: <Image src={XIcon} alt="XIcon" width={24} height={24} />,
      onClick: shareToX,
    },
    {
      index: 4,
      text: "Share to Tiktok",
      icon: <TikTokIcon />,
      onClick: copyText,
    },
  ];

  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="fixed inset-0 m-auto md:w-[50%] w-[80%] h-[50%] z-50 backdrop-blur-lg bg-surface2 border-4 border-border-color1 rounded-2xl p-5 flex flex-col gap-5 items-center">
        {/* Header */}
        <div className="text-lg">Share listing everywhere</div>

        {/* Options */}
        <div className="flex flex-col items-center justify-center w-full gap-5">
          {OptionsShare.map((item) => (
            <div
              onClick={item.onClick}
              key={item.index}
              className="flex items-center justify-between w-full gap-5 bg-surface p-3 rounded-lg cursor-pointer"
            >
              <div>{item.text}</div>
              <div>{item.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
