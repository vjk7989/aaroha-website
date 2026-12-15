export const siteUrl = "https://vjk7989.github.io/nakshathra-website";

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
