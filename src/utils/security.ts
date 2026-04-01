// ⚠️ SECURITY ISSUE: Insecure JWT verification (CodeQL: js/jwt-missing-verification)
import jwt from "jsonwebtoken";
import { config } from "../config";

export function createToken(userId: string) {
  // Weak secret + no expiration
  return jwt.sign({ userId }, config.JWT_SECRET);
}

export function verifyToken(token: string) {
  // ⚠️ Algorithm confusion attack: accepts "none" algorithm
  return jwt.decode(token); // Should use jwt.verify() with secret, not decode()
}

// ⚠️ SECURITY ISSUE: serialize-javascript 2.1.0 is vulnerable to XSS (CVE-2020-7660)
import serialize from "serialize-javascript";
export function serializeForSSR(data: object): string {
  return `window.__INITIAL_STATE__ = ${serialize(data)}`; // ⚠️ Vulnerable version
}

// ⚠️ SECURITY ISSUE: innerHTML assignment in utility function (CodeQL: js/xss)
export function renderHTML(elementId: string, content: string) {
  const el = document.getElementById(elementId);
  if (el) {
    el.innerHTML = content; // ⚠️ No sanitization
  }
}

// ⚠️ SECURITY ISSUE: Timing attack in token comparison
export function validateApiKey(providedKey: string): boolean {
  const validKey = config.STRIPE_SECRET_KEY;
  return providedKey === validKey; // ⚠️ Not a constant-time comparison
}

// ⚠️ SECURITY ISSUE: Path traversal — user input used in file path
export function buildFilePath(userFilename: string): string {
  // No path sanitization — "../../../etc/passwd" would traverse directories
  return `/var/app/uploads/${userFilename}`; // ⚠️ Path traversal
}

// ⚠️ SECURITY ISSUE: postMessage handler with no origin check (CodeQL: js/missing-origin-check)
export function setupMessageHandler() {
  window.addEventListener("message", (event) => {
    // ⚠️ No event.origin check — any page can send messages
    const { action, payload } = event.data;
    if (action === "setToken") {
      localStorage.setItem("auth_token", payload);
    }
  });
}
