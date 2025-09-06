export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
export const hasGA = GA_ID.length > 0;
export const pageview = (url: string) => {
  if (!hasGA) return;
  // @ts-expect-error gtag global
  window.gtag("config", GA_ID, { page_path: url });
};
