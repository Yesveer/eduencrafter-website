/** Portal links and backend API base, read from NEXT_PUBLIC_* env vars (see .env.example). */
const trim = (s: string) => s.replace(/\/$/, "");

const portal = trim(process.env.NEXT_PUBLIC_PORTAL_URL ?? "http://localhost:3002");

export const portalConfig = {
  loginUrl: process.env.NEXT_PUBLIC_PORTAL_LOGIN_URL ?? `${portal}/login`,
  registerUrl: process.env.NEXT_PUBLIC_PORTAL_REGISTER_URL ?? `${portal}/signup`,
  dashboardUrl: process.env.NEXT_PUBLIC_PORTAL_DASHBOARD_URL ?? `${portal}/dashboard`,
  /** gateway-api base URL. The website calls `${apiBase}/auth/me` to know whether the visitor is logged in. */
  apiBase: trim(process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080"),
};
