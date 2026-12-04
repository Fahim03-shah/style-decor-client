export const formatBDT = (amount = 0) =>
  `৳${Number(amount || 0).toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;

export const formatDate = (value) => {
  if (!value) return "—";
  const d = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

// YYYY-MM-DD in the user's local timezone
export const localISODate = (date = new Date()) => {
  const d = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return d.toISOString().slice(0, 10);
};

export const capitalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1);

export const errorMessage = (err, fallback = "Something went wrong") =>
  err?.response?.data?.message || err?.message?.replace("Firebase: ", "") || fallback;
