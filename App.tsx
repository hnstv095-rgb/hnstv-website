import { useEffect } from "react";
import shell from "../hnstv-python/templates/index.html?raw";
import data from "../hnstv-python/data/channel.json";
import hero from "../hnstv-python/static/images/hero.jpg";
import logoSvg from "../hnstv-python/static/images/logo.svg";
import icon192 from "../hnstv-python/static/icons/icon-192.png";
import icon512 from "../hnstv-python/static/icons/icon-512.png";
import appleIcon from "../hnstv-python/static/icons/apple-touch-icon.png";
import { boot } from "../hnstv-python/static/js/app.js";

/**
 * PREVIEW HARNESS
 * ---------------
 * Asal website `hnstv-python/` folder mein hai (Python Flask + HTML + CSS + JavaScript).
 * Yeh file sirf preview (aur Android app ki copy) ke liye wohi HTML template, CSS aur
 * JavaScript chalati hai — bina Python server ke.
 *
 *   npm run build                                   → website (dist/index.html)
 *   VITE_SHELL=android npx vite build --outDir …    → Android app ke andar wali copy
 */
const SHELL = import.meta.env.VITE_SHELL === "android" ? "android" : "web";

// Android app (APK) — website ke "Download" button ke liye (android-app/build_apk.sh banata hai)
const apkFiles = import.meta.glob("../hnstv-python/static/app/*.apk", {
  query: "?url",
  import: "default",
  eager: true,
}) as Record<string, string>;
const apk = SHELL === "web" ? (Object.values(apkFiles)[0] ?? "") : "";

const logo = data.channel.avatar || logoSvg;

const body = (shell.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "")
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/\{\{\s*logo_url\s*\}\}/g, logo)
  .replace(/\{\{\s*url_for\(\s*'static'\s*,\s*filename\s*=\s*'([^']+)'\s*\)\s*\}\}/g, (_m, file: string) =>
    file.endsWith("hero.jpg") ? hero : `/static/${file}`,
  )
  .replace(/\{\{[\s\S]*?\}\}/g, "");

export default function App() {
  useEffect(() => {
    boot({
      mode: "static",
      shell: SHELL,
      apk,
      data,
      icons: { icon192, icon512, apple: appleIcon },
      images: { logo, banner: data.channel.banner || hero, hero },
    });
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: body }} />;
}
