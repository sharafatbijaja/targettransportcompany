/* eslint-disable @next/next/no-before-interactive-script-outside-document -- Next.js 16 documents this strategy in App Router root layouts. */
import Script from "next/script";

const themeInitScript = `
  try {
    const savedTheme = localStorage.getItem("target-theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : systemPrefersDark
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = theme;
  } catch {}
`;

export function ThemeInitScript() {
  return (
    <Script id="theme-init" strategy="beforeInteractive">
      {themeInitScript}
    </Script>
  );
}
