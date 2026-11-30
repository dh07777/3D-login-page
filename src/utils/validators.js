export const validateEmail = (v) => {
  if (!v.trim()) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email, like name@example.com.";
  return "";
};
export const validatePassword = (v) => {
  if (!v) return "Enter your password.";
  if (v.length < 8) return "Use at least 8 characters.";
  if (!/\d/.test(v)) return "Include at least one number.";
  return "";
};
export const validateName = (v) => (v.trim().length < 2 ? "Enter your name (2+ characters)." : "");
export const validateConfirm = (pw, c) => (!c ? "Confirm your password." : pw !== c ? "Passwords don't match." : "");
// 0 to 4 score used by the strength meter
export const passwordStrength = (v) =>
  [v.length >= 8, /[A-Z]/.test(v) && /[a-z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
