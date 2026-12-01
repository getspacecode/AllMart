"use client";

import {
  ArrowRight4,
  Envelope,
  Eye,
  EyeSlash,
  Notification3,
  Password2,
} from "reicon-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import GradientBg from "@/components/layout/GradientBg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ResetPasswordReq } from "@/components/hooks/mutation/Profile/Reset-Password";
import { validate } from "@/components/lib/validation/validation";

export function ResetPasswordPage() {
  const router = useRouter();
  const [useShow2, setUseShow2] = useState(false);
  const [newpassword, setNewPassword] = useState("");
  const [email, setEmail] = useState("");
  const [Error, setError] = useState("");
  const [notifyMenu, setNotifyMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ResetPasswordReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      router.push("/auth/signin");
      setLoading(false);
    },
    onError: (err) => {
      console.log(err);
      setError("User with that credentials not found");
      setNotifyMenu(true);
      setLoading(false);
    },
  });

  function ResetPassword() {
    const msg = validate("password", newpassword) || validate("email", email);

    if (msg) {
      setError(msg);
      setNotifyMenu(true);
      return;
    }

    setLoading(true);

    setError("");
    mutation.mutate({ newPassword: newpassword, email });
  }

  return (
    <div className="flex items-center justify-center w-screen min-h-screen relative">
      {/* Gradient Bg */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <GradientBg />
      </div>

      {/* Notification Menu */}
      <div className="absolute top-5 left-5 flex flex-col items-start gap-5">
        <Notification3
          size={24}
          onClick={() => setNotifyMenu((prev) => !prev)}
          className="cursor-pointer"
        />

        {/* Notify Menu */}
        <AnimatePresence mode="wait">
          {notifyMenu && (
            <motion.div
              initial={{ y: -5, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, ease: "easeInOut" },
              }}
              exit={{
                y: -5,
                opacity: 0,
                transition: { duration: 0.5, ease: "easeInOut" },
              }}
              className="w-max h-max bg-surface text-center py-3 px-5 rounded-xl"
            >
              {Error && <div className="text-red-500">{Error}</div>}
              {Error === "" && <div>No notification currently</div>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="lg:w-[50%] md:w-[60%] w-[80%] rounded-2xl flex flex-col items-center p-5 gap-5 backdrop-blur-sm">
        {/* Header */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, delay: 0.2, ease: "easeInOut" },
          }}
          className="text-2xl"
        >
          Reset password
        </motion.div>

        {/* Reset Form */}
        <div className="flex flex-col items-center w-full gap-5">
          {/* New Password */}
          <div className="flex flex-col items-start gap-2 w-full">
            {/* New Password Text */}
            <div className="flex items-center justify-between w-full">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.5, delay: 0.5, ease: "easeInOut" },
                }}
                className="text-lg"
              >
                New Password
              </motion.div>
            </div>

            {/* Input */}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.6, ease: "easeInOut" },
              }}
              className="w-full relative"
            >
              <input
                type={useShow2 ? "text" : "password"}
                placeholder=" "
                value={newpassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
              />

              {/* Custom Placeholder */}
              <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                e.g. JohnStep123!
              </div>

              {/* Icons Left */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 0.7,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-2"
              >
                <Password2 size={20} />
              </motion.div>

              {/* Icons Left */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 0.8,
                    ease: "easeInOut",
                  },
                }}
                onClick={() => setUseShow2((prev) => !prev)}
                className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer"
              >
                {useShow2 ? <EyeSlash size={20} /> : <Eye size={20} />}
              </motion.div>
            </motion.div>
          </div>

          {/* Email */}
          <div className="flex flex-col items-start gap-2 w-full">
            {/* Email Text */}
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.8, ease: "easeInOut" },
              }}
              className="text-lg"
            >
              Email
            </motion.div>

            {/* Input */}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.9, ease: "easeInOut" },
              }}
              className="w-full relative"
            >
              <input
                type="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
              />

              {/* Custom Placeholder */}
              <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                e.g. johnstep@example.com
              </div>

              {/* Icons Left */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 1,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-2"
              >
                <Envelope size={20} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="flex lg:flex-row flex-col items-center justify-center w-full gap-5">
          {/* Reset Button */}
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.3, ease: "easeInOut" },
            }}
            onClick={ResetPassword}
            className="lg:w-[70%] w-full h-12 rounded-2xl flex items-center justify-center text-xl cursor-pointer border border-white/20 hover:border-blue transition-all duration-200 ease-in-out"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-5">
                <div className="rounded-full animate-spin w-5 h-5 border-2 border-l-neutral-200 border-transparent" />
                <div>Loading</div>
              </div>
            ) : (
              "Reset"
            )}
          </motion.div>
        </div>

        {/* Signin Button */}
        <div className="flex gap-2 items-center justify-center w-full">
          <motion.span
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.4, ease: "easeInOut" },
            }}
          >
            Back to
          </motion.span>
          <motion.span
            whileHover="hover"
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.5, ease: "easeInOut" },
            }}
            onClick={() => router.push("/auth/signin")}
            className="cursor-pointer flex items-center gap-2"
          >
            Sign in
            <motion.span
              variants={{
                hover: {
                  x: 10,
                  transition: { duration: 0.5, ease: "easeInOut" },
                },
              }}
            >
              <ArrowRight4 size={20} />
            </motion.span>
          </motion.span>
        </div>
      </div>
    </div>
  );
}
