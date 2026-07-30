"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { FaDiscord, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/content/site";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <Container>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Interested in building<br /><em>modern web experiences together?</em></h2>
        <a className="contact-email contact-email-brand" href={`mailto:${siteConfig.email}`}>
          <Mail aria-hidden="true" />{siteConfig.email}
        </a>
        <div className="contact-actions">
          <button className="button button-secondary" type="button" onClick={copyEmail}>
            {copied ? <Check aria-hidden="true" size={17} /> : <Copy aria-hidden="true" size={17} />}
            {copied ? "Copied" : "Copy email"}
          </button>
          <a className="contact-github" href={siteConfig.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" />GitHub</a>
          <a className="contact-linkedin" href={siteConfig.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn aria-hidden="true" />LinkedIn</a>
          <a className="contact-discord" href="https://discordapp.com/users/1192559944461979729" target="_blank" rel="noreferrer"><FaDiscord aria-hidden="true" />Discord</a>
        </div>
        <p className="sr-status" role="status" aria-live="polite">{copied ? "Email address copied." : ""}</p>
      </Container>
    </section>
  );
}
