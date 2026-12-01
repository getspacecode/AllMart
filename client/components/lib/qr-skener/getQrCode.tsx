"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { getDownloadUrl } from "./app-url";
import Image from "next/image";

export function QrCode({
  size = 300,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const [src, setSrc] = useState("");
  const url = getDownloadUrl();

  useEffect(() => {
    QRCode.toDataURL(url, { width: size, margin: 1 })
      .then(setSrc)
      .catch((err) => console.error("QR failed:", err));
  }, [url, size]);

  if (!src) {
    return (
      <div
        className={`animate-pulse rounded-xl bg-gray-200 ${className ?? ""}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={`QR code for ${url}`}
      width={size}
      height={size}
      className={`rounded-xl ${className ?? ""}`}
    />
  );
}
