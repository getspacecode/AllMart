"use client";

import {
  ArrowRight4,
  Eye,
  EyeSlash,
  Notification3,
  Password2,
  User,
} from "reicon-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import GradientBg from "@/components/layout/GradientBg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signinReq } from "@/components/hooks/mutation/Profile/Signin";

export function SigninPage() {
  const router = useRouter();
  const [useShow, setUseShow] = useState(false);
  const [usernameORemail, setUsernameORemail] = useState("");
  const [password, setPassword] = useState("");
  const [Error, setError] = useState("");
  const [notifyMenu, setNotifyMenu] = useState(false);
  const [loading, setLoading] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: signinReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      router.replace("/");
      setLoading(false);
    },
    onError: (err) => {
      console.log(err);
      setError("User with that credentials not found");
      setNotifyMenu(true);
      setLoading(false);
    },
  });

  function Signin() {
    setLoading(true);

    mutation.mutate({
      usernameORemail,
      password,
    });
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
          Sign in
        </motion.div>

        {/* Signin Form */}
        <div className="flex flex-col items-center w-full gap-5">
          {/* Username Email */}
          <div className="flex flex-col items-start w-full gap-2">
            {/* Username or Email Text */}
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.3, ease: "easeInOut" },
              }}
              className="text-lg"
            >
              Username or Email
            </motion.div>

            {/* Input */}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.4, ease: "easeInOut" },
              }}
              className="w-full relative"
            >
              <input
                type="text"
                placeholder=" "
                value={usernameORemail.toLowerCase()}
                onChange={(e) => setUsernameORemail(e.target.value)}
                className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
              />

              {/* Custom Placeholder */}
              <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                e.g. john_step
              </div>

              {/* Icons */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 0.5,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-2"
              >
                <User size={20} />
              </motion.div>
            </motion.div>
          </div>

          {/* Password */}
          <div className="flex flex-col items-start gap-2 w-full">
            {/* Password Text */}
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
                Password
              </motion.div>
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.5, delay: 0.6, ease: "easeInOut" },
                }}
                onClick={() => router.push("/auth/reset/password")}
                className="text-sm cursor-pointer"
              >
                Forgot Password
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
                type={useShow ? "text" : "password"}
                placeholder=" "
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    Signin();
                  }
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                onClick={() => setUseShow((prev) => !prev)}
                className="absolute top-1/2 -translate-y-1/2 right-2 cursor-pointer"
              >
                {useShow ? <EyeSlash size={20} /> : <Eye size={20} />}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Signin Button */}
        <div className="flex lg:flex-row flex-col items-center justify-center w-full gap-5">
          {/* Signin Button */}
          <motion.div
            onClick={Signin}
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 0.9, ease: "easeInOut" },
            }}
            className="lg:w-[70%] w-full h-12 rounded-2xl flex items-center justify-center text-xl cursor-pointer border border-white/20 hover:border-blue transition-all duration-200 ease-in-out"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-5">
                <div className="rounded-full animate-spin w-5 h-5 border-2 border-l-neutral-200 border-transparent" />
                <div>Loading</div>
              </div>
            ) : (
              "Sign in"
            )}
          </motion.div>
        </div>

        {/* Signup Button */}
        <div className="flex flex-col gap-2 items-center justify-center w-full">
          <motion.span
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1, ease: "easeInOut" },
            }}
          >
            You don't have account?
          </motion.span>
          <motion.span
            whileHover="hover"
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.1, ease: "easeInOut" },
            }}
            onClick={() => router.push("/auth/signup")}
            className="cursor-pointer flex items-center gap-2"
          >
            Sign up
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
