import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const empty = { name: "", email: "", message: "" };
const field = "w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/30 transition";

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-5 py-24 border-t border-line">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_1.2fr] gap-12">
        <div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">Get in touch</h2>
          <p className="mt-4 text-muted leading-relaxed max-w-sm">
            Have a project or opportunity? Send a message and I'll reply by email.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: <FaEnvelope />, text: "geetanshupatil2004@gmail.com", href: "mailto:geetanshupatil2004@gmail.com" },
              { icon: <FaLinkedin />, text: "LinkedIn profile", href: "https://www.linkedin.com/in/geetanshu-patil-923637375/" },
              { icon: <FaGithub />, text: "github.com/GeetanshuPatil", href: "https://github.com/GeetanshuPatil" },
            ].map((c) => (
              <li key={c.text}>
                <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                  className="inline-flex items-center gap-3 text-muted hover:text-accent transition-colors break-all">
                  <span className="size-10 shrink-0 grid place-items-center rounded-full border border-line">{c.icon}</span>
                  {c.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-surface p-6 sm:p-8 flex flex-col gap-5 shadow-xl shadow-black/10">
          <div>
            <label htmlFor="name" className="block mb-1.5 text-sm font-medium">Name</label>
            <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} placeholder="Your name" className={field} />
          </div>
          <div>
            <label htmlFor="email" className="block mb-1.5 text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={field} />
          </div>
          <div>
            <label htmlFor="message" className="block mb-1.5 text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange} placeholder="How can I help?" className={`${field} resize-none`} />
          </div>

          <button type="submit" disabled={status === "sending"}
            className="rounded-full bg-accent text-accent-fg py-3 font-semibold hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <p role="status" aria-live="polite" className={`text-sm min-h-5 ${status === "error" ? "text-red-500" : "text-mint"}`}>
            {status === "sent" && "Message sent. Thanks for reaching out!"}
            {status === "error" && "Message not sent. Check your connection and try again, or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
