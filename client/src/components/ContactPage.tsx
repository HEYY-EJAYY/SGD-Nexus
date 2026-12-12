import { useState } from "react";
import { createConsultation } from "../api";

export function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("Sending");
    try {
      const saved = await createConsultation({ fullName, email, message });
      setStatus("Saved consultation " + String(saved.id));
    } catch {
      setStatus("The consultation was not saved.");
    }
  }

  return (
    <main className="panel">
      <h1>Contact</h1>
      <form onSubmit={onSubmit}>
        <label>Name<input value={fullName} onChange={(event) => setFullName(event.target.value)} required /></label>
        <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label>Message<textarea value={message} onChange={(event) => setMessage(event.target.value)} required /></label>
        <button type="submit">Schedule</button>
      </form>
      <p>{status}</p>
    </main>
  );
}