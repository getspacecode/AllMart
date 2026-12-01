export type Field =
  "username" | "fullname" | "email" | "phoneNumber" | "password";

type Rule = [fails: (v: string) => boolean, message: string];

const rules: Record<Field, Rule[]> = {
  username: [
    [(v) => !v.trim(), "Username is required"],
    [(v) => v.length < 3 || v.length > 20, "Username must be 3-20 characters"],
    [
      (v) => !/^[a-z0-9]+([._][a-z0-9]+)*$/.test(v),
      "Use lowercase letters, numbers, and single _ or . (not at the start or end)",
    ],
  ],
  fullname: [
    [(v) => !v.trim(), "Full name is required"],
    [
      (v) => !/^\p{L}+(?:[ '-]\p{L}+)+$/u.test(v.trim()),
      "Enter your first and last name (letters only)",
    ],
    [(v) => v.trim().length > 50, "Full name is too long"],
  ],
  email: [
    [(v) => !v.trim(), "Email is required"],
    [
      (v) => !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(v),
      "Enter a valid email address",
    ],
  ],
  phoneNumber: [
    [
      (v) =>
        v.replace(/\D/g, "").length < 6 || v.replace(/\D/g, "").length > 12,
      "Phone number must have 6-12 digits",
    ],
  ],
  password: [
    [(v) => !v, "Password is required"],
    [
      (v) =>
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{12,}$/.test(v),
      "Password needs 12+ characters, upper and lower case letters, a number and a symbol (no spaces)",
    ],
  ],
};

export function validate(field: Field, value: string) {
  for (const [fails, message] of rules[field]) {
    if (fails(value)) return message;
  }
  return "";
}
