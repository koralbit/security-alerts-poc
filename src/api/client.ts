import axios from "axios";
import { config } from "../config";

// ⚠️ SECURITY ISSUE: SQL Injection — user input interpolated into query string (CodeQL: js/sql-injection)
export async function getUserByUsername(username: string) {
  // Simulated SQL query building — string concatenation with user input
  const query = "SELECT * FROM users WHERE username = '" + username + "'";
  console.log("Executing query:", query);
  // e.g. username = "' OR '1'='1" bypasses authentication
  return fetch(`/api/query?sql=${encodeURIComponent(query)}`);
}

// ⚠️ SECURITY ISSUE: Open Redirect — user-controlled URL used in window.location (CodeQL: js/open-redirect)
export function redirectToReturnUrl() {
  const params = new URLSearchParams(window.location.search);
  const returnUrl = params.get("returnUrl") || "/";
  // No validation — attacker can set returnUrl=https://evil.com
  window.location.href = returnUrl;
}

// ⚠️ SECURITY ISSUE: eval() with user-controlled input (CodeQL: js/code-injection)
export function runUserFormula(formula: string): number {
  // Executing arbitrary code from user input
  return eval(formula); // ⚠️ Code injection
}

// ⚠️ SECURITY ISSUE: Prototype pollution via lodash merge with user data (CVE-2018-3721)
import _ from "lodash";
export function mergeUserPreferences(userPayload: object) {
  const defaults = { theme: "light", lang: "en" };
  // Lodash 4.17.4 is vulnerable to prototype pollution
  return _.merge(defaults, userPayload);
  // e.g. userPayload = {"__proto__": {"isAdmin": true}}
}

// ⚠️ SECURITY ISSUE: axios 0.19.0 is vulnerable to SSRF (CVE-2020-28168)
export async function fetchRemoteData(url: string) {
  // URL is user-controlled — no SSRF protection
  const response = await axios.get(url, {
    headers: { Authorization: `Bearer ${config.JWT_SECRET}` }, // ⚠️ Secret in header
  });
  return response.data;
}

// ⚠️ SECURITY ISSUE: Insecure random — Math.random() used for security token
export function generateSessionToken(): string {
  return Math.random().toString(36).substring(2); // ⚠️ Not cryptographically secure
}

// ⚠️ SECURITY ISSUE: Sensitive data logged to console
export function loginUser(username: string, password: string) {
  console.log(`Login attempt: user=${username} password=${password}`); // ⚠️ Password logged
  return fetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
    // ⚠️ Missing CSRF token
  });
}
