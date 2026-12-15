export const siteUrl = "https://vjk7989.github.io/aaroha-website";

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
