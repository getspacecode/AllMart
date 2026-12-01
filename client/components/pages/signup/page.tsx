"use client";

import {
  ArrowRight4,
  Call,
  Envelope,
  Eye,
  EyeSlash,
  Notification3,
  Password2,
  User,
} from "reicon-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import GradientBg from "@/components/layout/GradientBg";
import CountrySelect from "@/components/lib/country/CountrySelect";
import { signupReq } from "@/components/hooks/mutation/Profile/Signup";
import { validate } from "@/components/lib/validation/validation";
import { countries } from "@/components/lib/country/countries";

export function SignupPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [useShow, setUseShow] = useState(false);
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState(countries[0]);
  const [error, setError] = useState("");
  const [notifyMenu, setNotifyMenu] = useState(false);
  const [loading, setLoading] = useState(false);

  const mutation = useMutation({
    mutationFn: signupReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      router.push("/");
      setLoading(false);
    },
    onError: (err) => {
      console.log(err);
      setError("Unable to create account. Please check your information.");
      setNotifyMenu(true);
      setLoading(false);
    },
  });

  async function Signup() {
    const msg =
      validate("username", username) ||
      validate("fullname", fullname) ||
      validate("email", email) ||
      validate("phoneNumber", phoneNumber) ||
      validate("password", password);

    if (msg) {
      setError(msg);
      setNotifyMenu(true);
      return;
    }

    setError("");

    const fullPhone = `${country.dial}${phoneNumber
      .replace(/\D/g, "")
      .replace(/^0+/, "")}`;

    setLoading(true);

    mutation.mutate({
      username,
      fullName: fullname.trim(),
      email,
      phoneNumber: fullPhone,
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
              {error && <div className="text-red-500">{error}</div>}
              {error === "" && <div>No notification currently</div>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.5, ease: "easeInOut" },
        }}
        whileHover={{
          borderColor: "var(--color-blue)",
          transition: { duration: 0.5, ease: "easeInOut" },
        }}
        className="lg:w-[50%] md:w-[60%] w-[80%] rounded-2xl flex flex-col items-center p-5 px-15 gap-5 backdrop-blur-xl border border-transparent"
      >
        {/* Header */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 0.2, ease: "easeInOut" },
            }}
            className="text-lg"
          >
            Welcome to Allmart !
          </motion.div>
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 0.3, ease: "easeInOut" },
            }}
            className="text-2xl"
          >
            Sign up
          </motion.div>
        </div>

        {/* Signup Form */}
        <div className="flex flex-col items-center w-full gap-5">
          {/* Username and Full name */}
          <div className="flex lg:flex-row flex-col items-center w-full gap-5">
            {/* Username */}
            <div className="flex flex-col items-start w-full gap-2">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.5, delay: 0.3, ease: "easeInOut" },
                }}
                className="text-lg"
              >
                Username
              </motion.div>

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
                  value={username.toLowerCase()}
                  onChange={(e) => setUsername(e.target.value)}
                  className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
                />

                {/* Custom Placeholder */}
                <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                  john_step
                </div>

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

            {/* Fullname */}
            <div className="flex flex-col items-start w-full gap-2">
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.5, delay: 0.4, ease: "easeInOut" },
                }}
                className="text-lg"
              >
                Fullname
              </motion.div>

              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: { duration: 0.5, delay: 0.5, ease: "easeInOut" },
                }}
                className="w-full relative"
              >
                <input
                  type="text"
                  placeholder=" "
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
                />

                {/* Custom Placeholder */}
                <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                  e.g. John Step
                </div>

                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    transition: {
                      duration: 0.5,
                      delay: 0.6,
                      ease: "easeInOut",
                    },
                  }}
                  className="absolute top-1/2 -translate-y-1/2 left-2"
                >
                  <User size={20} />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col items-start gap-2 w-full">
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.7, ease: "easeInOut" },
              }}
              className="text-lg"
            >
              Email
            </motion.div>

            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 0.8, ease: "easeInOut" },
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

              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 0.9,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-2"
              >
                <Envelope size={20} />
              </motion.div>
            </motion.div>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col items-start gap-2 w-full">
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 1, ease: "easeInOut" },
              }}
              className="text-lg"
            >
              Phone Number
            </motion.div>

            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 1.1, ease: "easeInOut" },
              }}
              className="w-full relative flex gap-5"
            >
              <CountrySelect value={country} onChange={setCountry} />

              <input
                type="number"
                placeholder=" "
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value.replace(/[^\d\s-]/g, ""))
                }
                className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
              />

              {/* Custom Placeholder */}
              <div className="absolute top-1/2 -translate-y-1/2 left-40 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                e.g. +1 23 456 78
              </div>

              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 1.2,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-30"
              >
                <Call size={20} />
              </motion.div>
            </motion.div>
          </div>

          {/* Password */}
          <div className="flex flex-col items-start gap-2 w-full">
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 1.3, ease: "easeInOut" },
              }}
              className="text-lg"
            >
              Password
            </motion.div>

            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: 0.5, delay: 1.4, ease: "easeInOut" },
              }}
              className="w-full relative"
            >
              <input
                type={useShow ? "text" : "password"}
                placeholder=" "
                onKeyUp={(e) => {
                  if (e.key === "Enter") Signup();
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer p-2 px-8 w-full h-12 rounded-lg border border-border-color1 outline-0 text-sm focus:border-blue [&:not(:placeholder-shown)]:border-blue transition-all duration-200 ease-in-out"
              />

              {/* Custom Placeholder */}
              <div className="absolute top-1/2 -translate-y-1/2 left-9 text-surface text-sm pointer-events-none transition-all duration-100 ease-in-out peer-focus:top-2 peer-focus:text-blue peer-focus:px-2 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-blue peer-[:not(:placeholder-shown)]:px-2">
                e.g. JohnStep123!
              </div>

              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 1.5,
                    ease: "easeInOut",
                  },
                }}
                className="absolute top-1/2 -translate-y-1/2 left-2"
              >
                <Password2 size={20} />
              </motion.div>

              {/* Show / hide password */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.5,
                    delay: 1.2,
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

        {/* Signup Button */}
        <div className="flex lg:flex-row flex-col items-center justify-center w-full gap-5">
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.6, ease: "easeInOut" },
            }}
            onClick={Signup}
            className="lg:w-[70%] w-full h-12 rounded-2xl flex items-center justify-center text-xl cursor-pointer border border-white/20 hover:border-blue transition-all duration-200 ease-in-out"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-5">
                <div className="rounded-full animate-spin w-5 h-5 border-2 border-l-neutral-200 border-transparent" />
                <div>Loading</div>
              </div>
            ) : (
              "Sign up"
            )}
          </motion.div>
        </div>

        {/* Signin Button */}
        <div className="flex flex-col gap-2 items-center justify-center w-full">
          <motion.span
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.7, ease: "easeInOut" },
            }}
          >
            Do you currently have an account?
          </motion.span>
          <motion.span
            whileHover="hover"
            initial={{ y: -10, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.5, delay: 1.8, ease: "easeInOut" },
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
      </motion.div>
    </div>
  );
}
