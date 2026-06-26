export function getUserInitials(user: {
  name?: string | null;
  email?: string | null;
}) {
  const source = user.name?.trim() || user.email?.split("@")[0] || "U";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 3).toUpperCase();
}
