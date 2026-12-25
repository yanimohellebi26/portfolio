import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "emailjs-com";
import { useT } from "../../i18n";
import { Ext, PageHeader, PageLink } from "../ui";
import { links, person } from "../../data/profile";
import { projects } from "../../data/projects";
import { projectName } from "../../data/projectText";

/* EmailJS identifiers (public by design: the service only accepts this site's template). */
const EMAILJS = { service: "service_a091azb", template: "template_hq93ohv", key: "w6zAF_jeZxe0ft_gA" };

/** Copies the address; where the clipboard is unavailable, opens the mail client instead. */
function CopyEmail() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };
  return (
    <button type="button" onClick={copy} className="btn btn-quiet min-h-[2.25rem] px-3 text-[0.9rem]">
      <span role="status">{copied ? t({ fr: "Adresse copiée", en: "Address copied" }) : t({ fr: "Copier l'adresse", en: "Copy the address" })}</span>
    </button>
  );
}

export default function Contact() {
  const t = useT();
  // A project's page sends here with its id: the message starts with the project it is about.
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => {
    const about = projects.find((p) => p.id === params.get("projet"));
    return { name: "", email: "", message: about ? t({ fr: `À propos de ${projectName(about, "fr")} : `, en: `About ${projectName(about, "en")}: ` }) : "" };
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Robots fill every field, including the one people never see.
    if (e.target.elements.website?.value) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    emailjs.sendForm(EMAILJS.service, EMAILJS.template, e.target, EMAILJS.key).then(
      () => {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      },
      (error) => {
        console.error("[contact] EmailJS error:", error?.text || error);
        setStatus("failed");
      },
    );
  };

  const label = "mb-1.5 block text-[0.9375rem] font-medium";

  return (
    <>
      <PageHeader title="Contact">{t(person.contactLine)}</PageHeader>

      <section className="border-t border-line py-12 sm:py-16" aria-label={t({ fr: "Moyens de contact", en: "Ways to reach me" })}>
        <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <h2 className="subtitle">{t({ fr: "Directement", en: "Directly" })}</h2>
            <dl className="mt-5 border-t border-line">
              <div className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[6.5rem_1fr]">
                <dt className="text-soft">{t({ fr: "E-mail", en: "Email" })}</dt>
                <dd className="links m-0 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a href={`mailto:${links.email}`} className="link break-all">
                    {links.email}
                  </a>
                  <CopyEmail />
                </dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[6.5rem_1fr]">
                <dt className="text-soft">LinkedIn</dt>
                <dd className="links m-0">
                  <Ext href={links.linkedin}>{links.linkedinHandle}</Ext>
                </dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[6.5rem_1fr]">
                <dt className="text-soft">GitHub</dt>
                <dd className="links m-0">
                  <Ext href={links.github}>{links.githubHandle}</Ext>
                </dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[6.5rem_1fr]">
                <dt className="text-soft">{t({ fr: "CV", en: "Résumé" })}</dt>
                <dd className="links m-0">
                  <PageLink to="/resume">{t({ fr: "Une page, en PDF", en: "One page, as a PDF" })}</PageLink>
                </dd>
              </div>
            </dl>
            <p className="note mt-5 max-w-measure">
              {t(person.location)}. {t(person.availability)}
            </p>
          </div>

          <div>
            <h2 className="subtitle">{t({ fr: "Par ce formulaire", en: "With this form" })}</h2>
            {status === "sent" ? (
              <div className="mt-5 rounded-md border border-line bg-wash p-5" role="status">
                <p className="font-medium">{t({ fr: "Message envoyé.", en: "Message sent." })}</p>
                <p className="mt-1 text-soft">{t({ fr: "Je vous réponds par e-mail.", en: "I will answer by email." })}</p>
                <button type="button" className="btn btn-quiet mt-4" onClick={() => setStatus("idle")}>
                  {t({ fr: "Écrire un autre message", en: "Write another message" })}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={label}>
                      {t({ fr: "Nom", en: "Name" })}
                    </label>
                    <input id="contact-name" type="text" name="name" autoComplete="name" required value={form.name} onChange={change} className="field" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={label}>
                      {t({ fr: "E-mail", en: "Email" })}
                    </label>
                    <input id="contact-email" type="email" name="email" autoComplete="email" required value={form.email} onChange={change} className="field" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className={label}>
                    {t({ fr: "Message", en: "Message" })}
                  </label>
                  <textarea id="contact-message" name="message" rows={7} required value={form.message} onChange={change} className="field resize-y" />
                </div>
                {/* Left empty by people (hidden, out of the tab order), filled by robots. */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                {status === "failed" && (
                  <p role="alert" className="rounded-md border border-bad/40 px-4 py-3 text-bad">
                    {t({ fr: "Le message n'est pas parti. Réessayez, ou écrivez à ", en: "The message was not sent. Try again, or write to " })}
                    <a href={`mailto:${links.email}`} className="underline">
                      {links.email}
                    </a>
                    .
                  </p>
                )}
                <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">
                  {status === "sending" ? t({ fr: "Envoi en cours", en: "Sending" }) : t({ fr: "Envoyer le message", en: "Send the message" })}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
