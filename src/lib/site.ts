/** Public site. Cards and phone QR always use this, not the preview host. */
export const SITE = {
  domain: "EncyclopaediaCosmologica.com",
  origin: "https://encyclopaediacosmologica.com",
  nameZh: "宇宙百科全书",
  nameEn: "Encyclopaedia Cosmologica",
} as const;

/** Empty until the ticketing page exists. The button stays; it does not open a dead link. */
export const TICKET_URL = "";

export function siteUrl(path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.origin}${p}`;
}
