import { GoogleTagManager as NextGoogleTagManager } from "@next/third-parties/google";

export function GoogleTagManager() {
  return (
    <>
      <NextGoogleTagManager gtmId="GTM-WGJ5ZBT8" />
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-WGJ5ZBT8"
          height="0"
          width="0"
          title="Google Tag Manager"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
