// Types for the plain JavaScript files of the Python website (hnstv-python/static/js)
declare module "*/static/js/app.js" {
  export function boot(config?: {
    mode?: "static" | "server";
    shell?: "web" | "android";
    apk?: string;
    data?: unknown;
    icons?: Record<string, string>;
    images?: Record<string, string>;
  }): void;
}
