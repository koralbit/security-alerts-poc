import React, { useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";

// ⚠️ SECURITY ISSUE: XSS via dangerouslySetInnerHTML with unsanitized user input (CodeQL: react-dangerously-set-inner-html)
export const UnsafeCommentRenderer: React.FC = () => {
  const [comment, setComment] = useState("");

  // User-controlled input passed directly into innerHTML — classic XSS vector
  const renderComment = (userInput: string) => {
    return { __html: userInput }; // No sanitization
  };

  const renderMarkdown = (userInput: string) => {
    // ⚠️ SECURITY ISSUE: marked 0.3.6 has XSS vulnerabilities (CVE-2022-21681)
    // Also, result is passed directly to dangerouslySetInnerHTML without sanitization
    return { __html: marked(userInput) as string };
  };

  return (
    <div>
      <textarea onChange={(e) => setComment(e.target.value)} />

      {/* ⚠️ Direct XSS — no sanitization */}
      <div dangerouslySetInnerHTML={renderComment(comment)} />

      {/* ⚠️ Markdown XSS via vulnerable marked version */}
      <div dangerouslySetInnerHTML={renderMarkdown(comment)} />
    </div>
  );
};

// ⚠️ SECURITY ISSUE: XSS via document.write with URL parameter (CodeQL: js/xss)
export const UrlParamRenderer: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name") || "";

  // Directly writing URL param to document
  React.useEffect(() => {
    document.write(`<h1>Welcome, ${name}</h1>`); // ⚠️ XSS
  }, [name]);

  return <div id="user-greeting" />;
};
