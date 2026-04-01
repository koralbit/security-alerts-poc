// Express backend with multiple server-side vulnerabilities
const express = require("express");
const shell = require("shelljs");
const yaml = require("js-yaml");
const xml2js = require("xml2js");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());
app.use(express.text({ type: "application/xml" }));

const JWT_SECRET = "hardcoded-server-secret-key"; // ⚠️ Hardcoded secret

// ⚠️ SECURITY ISSUE: Command injection via shelljs with user input (CodeQL: js/shell-command-injection-from-input)
app.get("/api/ping", (req: any, res: any) => {
  const host = req.query.host;
  // User input directly in shell command — command injection
  const result = shell.exec(`ping -c 1 ${host}`); // ⚠️ e.g. host="; cat /etc/passwd"
  res.send(result.stdout);
});

// ⚠️ SECURITY ISSUE: Path traversal in file serving (CodeQL: js/path-injection)
app.get("/api/file", (req: any, res: any) => {
  const filename = req.query.name;
  const fs = require("fs");
  // No path sanitization
  const content = fs.readFileSync(`./uploads/${filename}`, "utf8"); // ⚠️ Path traversal
  res.send(content);
});

// ⚠️ SECURITY ISSUE: YAML deserialization of untrusted input (js-yaml 3.12.0, CVE-2019-10744)
app.post("/api/config", (req: any, res: any) => {
  const userYaml = req.body;
  // safeLoad was removed — load() can execute arbitrary JS
  const parsed = yaml.load(userYaml); // ⚠️ Unsafe YAML load
  res.json(parsed);
});

// ⚠️ SECURITY ISSUE: XXE via xml2js with insecure parser options (CVE-2021-3918)
app.post("/api/xml", (req: any, res: any) => {
  const parser = new xml2js.Parser({
    explicitArray: false,
  });
  parser.parseString(req.body, (err: any, result: any) => {
    res.json(result); // ⚠️ XML External Entity injection possible
  });
});

// ⚠️ SECURITY ISSUE: JWT verified with weak algorithm allowance
app.get("/api/admin", (req: any, res: any) => {
  const token = req.headers.authorization?.split(" ")[1];
  try {
    // ⚠️ algorithms not restricted — algorithm confusion attack (CVE-2022-23529)
    const decoded = jwt.verify(token, JWT_SECRET);
    res.json({ user: decoded });
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
});

// ⚠️ SECURITY ISSUE: Mass assignment — user controls all fields written to DB
app.post("/api/users", (req: any, res: any) => {
  const userInput = req.body; // Entire body used as DB document
  // e.g. attacker sets { "isAdmin": true, "role": "superuser" }
  console.log("Creating user:", JSON.stringify(userInput)); // ⚠️ Logging full user input
  res.json({ created: userInput });
});

// ⚠️ SECURITY ISSUE: Missing CORS restrictions — all origins allowed
app.use((_req: any, res: any, next: any) => {
  res.header("Access-Control-Allow-Origin", "*"); // ⚠️ Wildcard CORS
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

app.listen(3001, () => console.log("Server running on port 3001"));
