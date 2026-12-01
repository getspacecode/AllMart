"use client";

import useUser from "@/components/hooks/query/useUser";
import { useState } from "react";
import { Call, Envelope, User } from "reicon-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProfileReq } from "@/components/hooks/mutation/Profile/EditProfile";
import { validate } from "@/components/lib/validation/validation";

export function EditPage() {
  const router = useRouter();
  const [newUsername, setNewUsername] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhoneNumber, setNewPhoneNumber] = useState("");
  const [newFullName, setNewFullName] = useState("");
  const [errors, setErrors] = useState("");

  const queryClient = useQueryClient();

  const { data: user, isLoading: isLoadingUser } = useUser();

  const InputMaps = [
    {
      index: 0,
      key: "username",
      title: "Username",
      icon: <User size={24} />,
      type: "text",
      placeholder: user?.username,
      value: newUsername.toLowerCase(),
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setNewUsername(e.target.value),
    },
    {
      index: 1,
      key: "email",
      title: "Email",
      icon: <Envelope size={24} />,
      type: "email",
      placeholder: user?.email,
      value: newEmail.toLowerCase(),
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setNewEmail(e.target.value),
    },
    {
      index: 2,
      key: "fullname",
      title: "Full Name",
      icon: <User size={24} />,
      type: "text",
      placeholder: user?.fullName,
      value: newFullName,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setNewFullName(e.target.value),
    },
    {
      index: 3,
      key: "phoneNumber",
      title: "Phone Number",
      icon: <Call size={24} />,
      placeholder: user?.phoneNumber,
      type: "tel",
      value: newPhoneNumber,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setNewPhoneNumber(e.target.value.replace(/[^\d+]/g, "")),
    },
  ];

  const mutation = useMutation({
    mutationFn: editProfileReq,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["user"] });
      setNewUsername("");
      setNewEmail("");
      setNewPhoneNumber("");
      setNewFullName("");
      setErrors("");
    },
    onError: () => {
      console.log("Error");
    },
  });

  function EditProfileBtn() {
    if (!user) return;

    const msg =
      (newUsername && validate("username", newUsername)) ||
      (newFullName && validate("fullname", newFullName)) ||
      (newEmail && validate("email", newEmail)) ||
      (newPhoneNumber && validate("phoneNumber", newPhoneNumber)) ||
      "";

    if (msg) {
      setErrors(msg);
      return;
    }

    setErrors("");

    mutation.mutate({
      userId: user.userId,
      newUsername: newUsername.trim() || null,
      newEmail: newEmail.trim() || null,
      newPhoneNumber: newPhoneNumber.trim() || null,
      newFullName: newFullName.trim() || null,
    });
  }

  return (
    <div className="flex items-center justify-center w-screen md:pt-25 p-5 md:pb-5 pb-25">
      <div className="flex flex-col items-center gap-5 w-full md:pl-20">
        {/* Header */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-2xl">Change your information</div>
          <div className="text-lg">Update your personal details below</div>
        </div>

        {/* Divider */}
        <div className="border-t border-transparent border-t-surface w-full h-1" />

        {/* Change Section */}
        <div className="grid lg:grid-cols-2 grid-cols-1 w-full gap-5 mt-15 relative">
          {/* All Inputs */}
          {InputMaps.map((item) => (
            <motion.div
              key={item.index}
              className="border border-transparent flex flex-col items-start gap-2 w-full px-10 py-5 rounded-2xl"
            >
              <div className="flex items-center gap-2">
                <div className="text-lg">{item.title}: </div>
                <span>{item.value}</span>
              </div>
              <div className="w-full relative">
                {isLoadingUser ? (
                  <div className="w-full h-12 rounded-xl border border-blue px-5 pl-10 animate-pulse relative">
                    <div className="w-30 h-5 rounded-2xl absolute left-10 top-1/2 -translate-y-1/2 animate-pulse bg-neutral-800" />
                  </div>
                ) : (
                  <input
                    type={item.type}
                    value={item.value}
                    onChange={item.onChange}
                    placeholder={item.placeholder}
                    className="w-full h-12 rounded-xl outline-0 border border-blue px-5 pl-10 text-sm"
                  />
                )}

                {/* Icon */}
                <div className="absolute top-1/2 -translate-y-1/2 left-2 pointer-events-none">
                  {item.icon}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Save and Back BTN */}
          <div className="col-span-full flex md:flex-row flex-col items-center justify-center gap-5 mt-10">
            {/* Save BTN */}
            <motion.div
              whileHover={{
                backgroundColor:
                  "color-mix(in srgb, var(--color-blue) 50%, transparent)",
              }}
              onClick={EditProfileBtn}
              className="bg-blue/70 border border-surface w-full h-12 cursor-pointer rounded-lg flex items-center justify-center"
            >
              Save All
            </motion.div>
            {/* Back BTN */}
            <motion.div
              whileHover={{
                backgroundColor: "var(--color-surface2)",
              }}
              onClick={() => router.push("/profile/my-profile")}
              className="bg-surface border border-surface w-full h-12 cursor-pointer rounded-lg flex items-center justify-center"
            >
              Back
            </motion.div>
          </div>

          {/* Error */}
          <div className="flex items-center justify-center col-span-full">
            {errors && (
              <div className="mt-1 text-red-500 text-sm">{errors}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
