import React, { useState } from "react";
import { UnsafeCommentRenderer, UrlParamRenderer } from "./components/CommentRenderer";
import { getUserByUsername, runUserFormula, loginUser, redirectToReturnUrl } from "./api/client";
import { renderHTML, setupMessageHandler, buildFilePath } from "./utils/security";

setupMessageHandler();

const App: React.FC = () => {
  const [username, setUsername] = useState("");
  const [formula, setFormula] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const handleSearch = () => {
    // ⚠️ SQL injection via unsanitized username
    getUserByUsername(username);
  };

  const handleFormula = () => {
    // ⚠️ eval() with user input
    setResult(runUserFormula(formula));
  };

  const handleRedirect = () => {
    // ⚠️ Open redirect
    redirectToReturnUrl();
  };

  return (
    <div>
      <h1>Security PoC App</h1>

      {/* ⚠️ XSS */}
      <UnsafeCommentRenderer />
      <UrlParamRenderer />

      {/* ⚠️ SQL Injection */}
      <section>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Search user" />
        <button onClick={handleSearch}>Search</button>
      </section>

      {/* ⚠️ Code injection */}
      <section>
        <input value={formula} onChange={(e) => setFormula(e.target.value)} placeholder="Formula (e.g. 2+2)" />
        <button onClick={handleFormula}>Calculate</button>
        {result !== null && <p>Result: {result}</p>}
      </section>

      {/* ⚠️ Open redirect */}
      <button onClick={handleRedirect}>Go to return URL</button>

      {/* ⚠️ innerHTML injection */}
      <button onClick={() => renderHTML("output", username)}>Render username</button>
      <div id="output" />
    </div>
  );
};

export default App;
