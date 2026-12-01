"use client";

import { Toaster } from "react-hot-toast";

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
      gutter={12}
      toastOptions={{
        style: {
          background: "transparent",
          boxShadow: "none",
          padding: 0,
          maxWidth: "420px",
        },
      }}
    />
  );
}
