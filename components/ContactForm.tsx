"use client";
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "var(--bg-warm)",
    border: "1px solid var(--border)",
    borderRadius: 0,
    padding: "12px 16px",
    fontSize: "0.88rem",
    color: "var(--text)",
    outline: "none",
    fontFamily: "inherit",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.72rem",
    letterSpacing: "0.12em",
    color: "var(--sub)",
    marginBottom: 8,
    textTransform: "uppercase",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[sDA] お問い合わせ — ${name}`);
    const body = encodeURIComponent(`お名前: ${name}\nメール: ${email}\n\n${message}`);
    window.location.href = `mailto:info@state-tokyo.com?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div>
        <label style={labelStyle}>お名前</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
          placeholder="山田 太郎"
        />
      </div>
      <div>
        <label style={labelStyle}>メールアドレス</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label style={labelStyle}>メッセージ</label>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ ...inputStyle, resize: "vertical" }}
          placeholder="お問い合わせ内容をご記入ください"
        />
      </div>
      <button
        type="submit"
        style={{
          backgroundColor: "var(--text)",
          color: "var(--bg)",
          border: "none",
          padding: "14px 40px",
          fontSize: "0.72rem",
          letterSpacing: "0.18em",
          cursor: "pointer",
          alignSelf: "flex-start",
          fontFamily: "inherit",
          textTransform: "uppercase",
        }}
        className="hover:opacity-70 transition-opacity"
      >
        Send Message
      </button>
    </form>
  );
}
