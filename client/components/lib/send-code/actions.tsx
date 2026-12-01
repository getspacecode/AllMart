"use server";

import { sendChangePasswordCode, checkCode } from "./code";
import { validate } from "../validation/validation";

export async function requestCode(formData: FormData) {
  const userId = (formData.get("userId") as string) || "";
  const email = ((formData.get("email") as string) || "").trim().toLowerCase();

  if (!userId) return { error: "You are not logged in." };
  if (!email) return { error: "Please enter your email." };

  const emailError = validate("email", email);
  if (emailError) return { error: emailError };

  return sendChangePasswordCode(userId, email);
}

export async function confirmChange(formData: FormData) {
  const userId = (formData.get("userId") as string) || "";
  if (!userId) return { error: "You are not logged in." };

  const code = ((formData.get("code") as string) || "").trim();
  const newPassword = (formData.get("newPassword") as string) || "";
  const confirmPassword = (formData.get("confirmPassword") as string) || "";

  if (code.length !== 6) return { error: "Code must be 6 digits." };

  const passwordError = validate("password", newPassword);
  if (passwordError) return { error: passwordError };

  if (newPassword !== confirmPassword)
    return { error: "Passwords do not match." };

  const valid = checkCode(userId, code);
  if (!valid) return { error: "Invalid or expired code." };

  return { success: true };
}
