import React, { useState } from "react";
import { FiMail, FiCopy, FiCheck, FiFileText } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import pdf from "../../Assets/CV.pdf";
import emailjs from "emailjs-com";
import { useLanguage } from "../../context/LanguageContext";
import "../GlobalFuturistic.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const { language } = useLanguage();

  const copy = {
    en: {
      heading: {
        lead: "Contact",
        highlight: "Me",
      },
      nameLabel: "Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email",
      emailPlaceholder: "Enter your email",
      messageLabel: "Message",
      messagePlaceholder: "Enter your message",
      submit: "Send",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "An error occurred. Please try again.",
    },
    fr: {
      heading: {
        lead: "Contactez",
        highlight: "Moi",
      },
      nameLabel: "Nom",
      namePlaceholder: "Entrez votre nom",
      emailLabel: "Email",
      emailPlaceholder: "Entrez votre email",
      messageLabel: "Message",
      messagePlaceholder: "Entrez votre message",
      submit: "Envoyer",
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès !",
      error: "Une erreur est survenue. Veuillez réessayer.",
    },
  };

  const text = copy[language] || copy.en;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.sendForm('service_a091azb', 'template_hq93ohv', e.target, 'w6zAF_jeZxe0ft_gA')
      .then(() => {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setStatus("idle"), 5000);
      }, (error) => {
          console.error("[contact] EmailJS error:", error.text);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
      });
  };

  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yanimohellebi@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:yanimohellebi@gmail.com";
    }
  };

  return (
    <section className="section-futuristic" id="contact">
      {/* Effets de fond */}
      <div className="floating-light floating-light-1" />
      <div className="floating-light floating-light-2" />
      <div className="cyber-grid-bg" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <aside className="space-y-6 animate-fade-in">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-white">
              {language === "fr" ? "Me joindre directement" : "Reach me directly"}
            </h2>
            <p className="text-brand-text/75">
              {language === "fr"
                ? "Un poste en IA / ML, un projet ou une question technique : je réponds rapidement."
                : "An AI / ML role, a project or a technical question: I reply quickly."}
            </p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-brand-accent/15 text-brand-accent">
                <FiMail aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-brand-muted">Email</p>
                <a href="mailto:yanimohellebi@gmail.com" className="break-all font-semibold text-white hover:text-brand-accent">
                  yanimohellebi@gmail.com
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="ml-auto grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-white/10 text-brand-muted transition hover:border-brand-accent/40 hover:text-white"
                aria-label={language === "fr" ? "Copier l’adresse email" : "Copy email address"}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              </button>
            </li>
            {[
              [FaLinkedinIn, "LinkedIn", "/in/yani-m", "https://www.linkedin.com/in/yani-m/"],
              [BsGithub, "GitHub", "@yanimohellebi26", "https://github.com/yanimohellebi26"],
              [FiFileText, language === "fr" ? "CV" : "Résumé", language === "fr" ? "Ouvrir le PDF" : "Open the PDF", pdf],
            ].map(([Icon, label, value, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-brand-accent/40 hover:bg-brand-accent/10"
                >
                  <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-brand-accent/15 text-brand-accent">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-brand-muted">{label}</span>
                    <span className="block font-semibold text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="inline-flex items-center gap-2 text-sm text-brand-text/75">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {language === "fr" ? "Basé à Lyon · disponible pour un poste d’ingénieur IA / ML" : "Based in Lyon · open to AI / ML engineering roles"}
          </p>
        </aside>
        <div className="glass-card-futuristic p-8 sm:p-10 animate-fade-in">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl mb-8">
            {text.heading.lead} <span className="text-gradient-futuristic">{text.heading.highlight}</span>
          </h1>

          {status === "success" && (
            <div role="status" className="mb-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-300">
              {text.success}
            </div>
          )}
          {status === "error" && (
            <div role="alert" className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
              {text.error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-brand-text/80">
                <span>{text.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={text.namePlaceholder}
                  required
                  className="input-futuristic"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-brand-text/80">
                <span>{text.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={text.emailPlaceholder}
                  required
                  className="input-futuristic"
                />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium text-brand-text/80">
              <span>{text.messageLabel}</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder={text.messagePlaceholder}
                required
                className="input-futuristic textarea-futuristic"
              />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`btn-futuristic-global text-sm uppercase tracking-wider ${
                status === "sending" ? "opacity-60 cursor-not-allowed" : ""
              }`}
            >
              {status === "sending" ? text.sending : text.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
