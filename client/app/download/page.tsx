"use client";

import { useEffect } from "react";

export default function DownloadRedirect() {
  useEffect(() => {
    const ua = navigator.userAgent;

    if (/iPhone|iPad|iPod/i.test(ua)) {
      window.location.replace(
        "https://apps.apple.com/app/allmart/id1234567890",
      );
    } else if (/Android/i.test(ua)) {
      window.location.replace(
        "https://play.google.com/store/apps/details?id=com.allmart",
      );
    } else {
      window.location.replace("/my-app");
    }
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-gray-500">Redirecting...</p>
    </div>
  );
}
