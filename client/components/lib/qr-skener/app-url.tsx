export function getDownloadUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_WEBSITE_URL;

  if (siteUrl && !siteUrl.includes("localhost")) {
    return `${siteUrl.replace(/\/$/, "")}/download`;
  }

  return "http://localhost:3000/download";
}
