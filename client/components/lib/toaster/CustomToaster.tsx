"use client";

import toast, { Toast } from "react-hot-toast";
import { AlertCircle, Check, InfoCircle, X } from "reicon-react";

type ToastType = "success" | "error" | "info";

const iconMap = {
  success: <Check size={20} className="text-green-500 shrink-0" />,
  error: <AlertCircle size={20} className="text-red-500 shrink-0" />,
  info: <InfoCircle size={20} className="text-blue-400 shrink-0" />,
};

const accentMap = {
  success: "border-green-500/30",
  error: "border-red-500/30",
  info: "border-blue-400/30",
};

const progressMap = {
  success: "bg-green-500",
  error: "bg-red-500",
  info: "bg-blue-400",
};

function CustomToast({
  t,
  type,
  message,
  duration,
}: {
  t: Toast;
  type: ToastType;
  message: string;
  duration: number;
}) {
  return (
    <div
      className={`
        relative overflow-hidden
        flex items-center gap-3
        px-5 py-3.5 pr-10
        rounded-xl bg-surface border ${accentMap[type]}
        shadow-lg shadow-black/20
        transition-all duration-300
        ${t.visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-2 scale-95"}
      `}
    >
      {iconMap[type]}

      <span className="text-foreground text-sm flex-1">{message}</span>

      <button
        onClick={() => toast.dismiss(t.id)}
        className="absolute top-1/2 -translate-y-1/2 right-3 text-foreground/40 hover:text-foreground transition-colors"
      >
        <X size={16} />
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-white/5">
        <div
          className={`h-full ${progressMap[type]} animate-toast-progress`}
          style={{ animationDuration: `${duration}ms` }}
        />
      </div>
    </div>
  );
}

function show(type: ToastType, message: string, duration = 3000) {
  toast.custom(
    (t) => (
      <CustomToast t={t} type={type} message={message} duration={duration} />
    ),
    { duration },
  );
}

export const showSuccess = (msg: string, duration?: number) =>
  show("success", msg, duration);
export const showError = (msg: string, duration?: number) =>
  show("error", msg, duration);
export const showInfo = (msg: string, duration?: number) =>
  show("info", msg, duration);
