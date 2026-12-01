"use client";

import { useState } from "react";
import { Lock } from "reicon-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changePasswordReq } from "@/components/hooks/mutation/Profile/ChangePassword";
import useUser from "@/components/hooks/query/useUser";
import { confirmChange, requestCode } from "@/components/lib/send-code/actions";

export function SecurityEditPage() {
  const router = useRouter();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const queryClient = useQueryClient();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isSendingCode, setIsSendingCode] = useState(false);

  const { data: user } = useUser();

  const Inputs = [
    {
      index: 0,
      valus: oldPassword,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setOldPassword(e.target.value),
      type: "password",
      title: "Old Password",
    },
    {
      index: 1,
      valus: newPassword,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setNewPassword(e.target.value),
      type: "password",
      title: "New Password",
    },
  ];

  const mutation = useMutation({
    mutationFn: changePasswordReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  async function ChangePassword() {
    if (!user) return;
    setCodeError(null);

    if (!codeSent) return setCodeError("Please request a code first.");
    if (code.length !== 6) return setCodeError("Code must be 6 digits.");
    if (!newPassword) return setCodeError("Please enter a new password.");

    const fd = new FormData();
    fd.append("userId", user.userId);
    fd.append("code", code);
    fd.append("newPassword", newPassword);
    fd.append("confirmPassword", newPassword);

    const res = await confirmChange(fd);
    if ("error" in res && res.error) return setCodeError(res.error);

    mutation.mutate({
      userId: user.userId,
      oldPassword: oldPassword,
      newPassword: newPassword,
      email: email,
    });

    setCode("");
    setNewPassword("");
    setOldPassword("");
    setEmail("");
    setCodeSent(false);
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25 md:pl-20 relative">
      <div className="flex flex-col items-center gap-5 w-full">
        {/* Header */}
        <div className="flex flex-col items-center gap-5">
          <div className="text-xl">Security</div>
          <div className="text-sm">Set a new password for your account.</div>
        </div>

        {/* Divider */}
        <div className="border-t border-t-surface border-transparent w-full h-1" />

        {/* Section One */}
        <div className="flex flex-col items-center gap-5 mt-10 w-full">
          {/* Inputs */}
          <div className="flex flex-col items-center gap-10 lg:w-[80%] w-full">
            <div className="flex flex-col gap-5 w-full">
              {Inputs.map((item) => (
                <div
                  key={item.index}
                  className="w-full flex flex-col items-start gap-2"
                >
                  <div className="text-lg">{item.title}</div>

                  <div className="w-full relative">
                    <input
                      placeholder={item.title}
                      type={item.type}
                      value={item.valus}
                      onChange={item.onChange}
                      className="w-full h-12 border border-yellow rounded-2xl outline-0 px-5 pl-10 text-sm"
                    />

                    {/* Icon */}
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Lock size={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Email + Send code */}
            <div className="flex flex-col gap-3 w-full">
              <div className="text-lg">Email</div>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full h-12 border border-yellow rounded-2xl outline-0 px-5 text-sm"
                />
                <button
                  type="button"
                  disabled={isSendingCode || codeSent}
                  onClick={async () => {
                    if (!user) {
                      setCodeError("Please wait, loading your account…");
                      return;
                    }
                    setCodeError(null);
                    setIsSendingCode(true);
                    const fd = new FormData();
                    fd.append("userId", user.userId);
                    fd.append("email", email);
                    const res = await requestCode(fd);
                    setIsSendingCode(false);
                    if ("error" in res && res.error)
                      return setCodeError(res.error);
                    setCodeSent(true);
                  }}
                  className="h-12 px-5 rounded-2xl bg-surface/50 whitespace-nowrap disabled:opacity-50"
                >
                  {isSendingCode ? "Sending…" : codeSent ? "Sent" : "Send code"}
                </button>
              </div>
              {codeError && <p className="text-sm text-red-600">{codeError}</p>}
            </div>

            {codeSent && (
              <div className="absolute inset-0 backdrop-blur-lg bg-background/50 flex gap-2 w-full items-center justify-center">
                <div className="flex flex-col items-center gap-5 lg:w-[50%] md:w-[80%] w-[90%]">
                  <div className="text-lg">Verification Code</div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="123456"
                    className="w-full h-12 border border-yellow rounded-2xl outline-0 px-5 text-sm tracking-widest"
                  />
                  {/* Reset button */}
                  <div className="flex md:flex-row flex-col items-center justify-center gap-5 w-full">
                    {/* Change Btn */}
                    <motion.div
                      whileHover={{
                        backgroundColor: "var(--color-surface)",
                      }}
                      onClick={ChangePassword}
                      className="md:w-[50%] w-full h-12 rounded-xl bg-surface/50 flex items-center justify-center cursor-pointer"
                    >
                      Reset Password
                    </motion.div>
                    {/* Back btn */}
                    <motion.div
                      whileHover={{
                        backgroundColor: "var(--color-surface)",
                      }}
                      onClick={() => router.push("/profile/my-profile")}
                      className="md:w-[50%] w-full h-12 rounded-xl bg-surface/50 flex items-center justify-center cursor-pointer"
                    >
                      Back
                    </motion.div>
                  </div>
                </div>
              </div>
            )}

            {/* Back btn */}
            <div className="flex items-center justify-center gap-5 w-full">
              <motion.div
                whileHover={{
                  backgroundColor: "var(--color-surface)",
                }}
                onClick={() => router.push("/profile/my-profile")}
                className="md:w-[50%] w-full h-12 rounded-xl bg-surface/50 flex items-center justify-center cursor-pointer"
              >
                Back
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
