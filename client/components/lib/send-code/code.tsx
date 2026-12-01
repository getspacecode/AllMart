import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Entry = { code: string; expiresAt: number; lastSentAt: number };

const globalForCodes = globalThis as unknown as {
  changePwCodes?: Map<string, Entry>;
};
const codes = globalForCodes.changePwCodes ?? new Map<string, Entry>();
if (process.env.NODE_ENV !== "production") globalForCodes.changePwCodes = codes;

const CODE_TTL_MS = 10 * 60 * 1000;
const COOLDOWN_MS = 60 * 1000;

export type SendCodeResult =
  { success: true } | { success: false; error: string };

export async function sendChangePasswordCode(
  userId: string,
  email: string,
): Promise<SendCodeResult> {
  const now = Date.now();
  const existing = codes.get(userId);
  if (existing && now - existing.lastSentAt < COOLDOWN_MS) {
    return {
      success: false,
      error: "Please wait a moment before requesting again.",
    };
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  codes.set(userId, { code, expiresAt: now + CODE_TTL_MS, lastSentAt: now });

  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Password change verification code",
    html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 40px 20px; background-color: #ffffff;">

  <!-- Header / Brand -->
  <div style="text-align: center; margin-bottom: 32px;">
    <div style="display: inline-block; padding: 12px 22px; background-color: #111827; border-radius: 12px;">
      <span style="color: #ffffff; font-size: 16px; font-weight: 700; letter-spacing: 0.5px;">
        All Mart
      </span>
    </div>
  </div>

  <!-- Card -->
  <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 16px; padding: 40px 32px; text-align: center;">

    <!-- Icon (table centering — radi u Outlooku) -->
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin: 0 auto 24px;">
      <tr>
        <td align="center" valign="middle" width="64" height="64"
            style="width: 64px; height: 64px; background-color: #eef2ff; border-radius: 50%; text-align: center; vertical-align: middle; font-size: 28px; line-height: 64px;">
          🔐
        </td>
      </tr>
    </table>

    <h1 style="margin: 0 0 12px; font-size: 24px; font-weight: 700; color: #111827; line-height: 1.3;">
      Change your password
    </h1>

    <p style="margin: 0 0 32px; font-size: 15px; line-height: 1.6; color: #6b7280;">
      Enter the verification code below to continue. This code is valid for
      <strong style="color: #111827;">10 minutes</strong>.
    </p>

    <!-- Code Box -->
    <div style="background-color: #ffffff; border: 2px dashed #d1d5db; border-radius: 12px; padding: 24px 16px; margin-bottom: 24px;">
      <p style="margin: 0 0 10px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #9ca3af;">
        Verification code
      </p>
      <p style="margin: 0; font-family: 'Courier New', Courier, monospace; font-size: 34px; font-weight: 700; letter-spacing: 10px; color: #111827; padding-left: 10px;">
        ${code}
      </p>
    </div>

    <!-- Security note -->
    <p style="margin: 0; font-size: 13px; line-height: 1.6; color: #9ca3af;">
      If you didn't request a password change, you can safely ignore this email.
      Your account is still secure.
    </p>
  </div>

  <!-- Footer -->
  <div style="text-align: center; margin-top: 32px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
    <p style="margin: 0 0 8px; font-size: 12px; color: #9ca3af;">
      Need help? <a href="mailto:support@allmart.com" style="color: #4f46e5; text-decoration: none; font-weight: 600;">Contact support</a>
    </p>
    <p style="margin: 0; font-size: 11px; color: #d1d5db;">
      © ${new Date().getFullYear()} All Mart. All rights reserved.
    </p>
  </div>

</div>
`,
  });

  if (error) {
    codes.delete(userId);
    console.error("[sendChangePasswordCode]", error);
    return {
      success: false,
      error: "Failed to send the email. Please try again.",
    };
  }
  return { success: true };
}

export function checkCode(userId: string, code: string): boolean {
  const entry = codes.get(userId);
  if (!entry) return false;
  if (entry.expiresAt < Date.now()) {
    codes.delete(userId);
    return false;
  }
  if (entry.code !== code) return false;
  codes.delete(userId);
  return true;
}
