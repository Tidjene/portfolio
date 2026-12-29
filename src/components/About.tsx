import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number>(0);

  const pillars =
    lang === "fr"
      ? [
          {
            title: "Surveillance & Réponse aux Incidents (SOC)",
            summary:
              "Monitoring continu avec Wazuh, Splunk et ELK Stack, corrélation de logs, détection d'anomalies (Suricata, Snort, Falco) et qualification d'alertes en temps réel.",
          },
          {
            title: "Audits & Culture Offensive (Pentest)",
            summary:
              "Expérience concrète en audits intrusifs (Web & Active Directory) acquise sur la plateforme PESAT et en CTF. Comprendre les techniques d'attaque me permet d'écrire de meilleures règles de détection.",
          },
          {
            title: "Systèmes Linux, Cloud & Automatisation",
            summary:
              "Certifié RHCSA, à l'aise avec le durcissement système (SELinux, AppArmor, Seccomp), l'orchestration Kubernetes et l'automatisation en Python et Bash.",
          },
          {
            title: "Bourses & Distinctions académiques",
            summary:
              "Bourse d'excellence - Master 2 Cybersécurité Opérationnelle (SUP'COM Tunis). Bourse de coopération tunisienne - Licence en Télécommunications. Major de promotion à plusieurs reprises tout au long du cursus universitaire.",
          },
        ]
      : [
          {
            title: "Monitoring & Incident Response (SOC)",
            summary:
              "Continuous monitoring with Wazuh, Splunk, and ELK Stack, log correlation, anomaly detection (Suricata, Snort, Falco), and real-time alert triage.",
          },
          {
            title: "Audits & Offensive Mindset (Pentest)",
            summary:
              "Hands-on intrusive testing experience (Web & Active Directory) gained on the PESAT platform and CTFs. Knowing how attackers operate helps me build stronger detection rules.",
          },
          {
            title: "Linux Systems, Cloud & Automation",
            summary:
              "RHCSA certified, comfortable with system hardening (SELinux, AppArmor, Seccomp), Kubernetes security, and Python/Bash automation.",
          },
          {
            title: "Scholarships & Academic Honors",
            summary:
              "Excellence Scholarship - Master's in Operational Cybersecurity (SUP'COM Tunis). Tunisian Cooperation Scholarship - Bachelor's in Telecommunications. Top of the class (valedictorian) multiple times throughout university.",
          },
        ];

  return (
    <section id="about" className="py-20 md:py-32 px-4 sm:px-6 bg-[#10352e]">
      <div className="container mx-auto max-w-6xl">
        {/* Eyebrow + Display Title */}
        <div className="mb-12 md:mb-14">
          <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#fff5df]/80 mb-4">
            <span className="inline-block w-8 h-[2px] bg-[#ff822e]" />
            <span>{lang === "fr" ? "À propos" : "About me"}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#ffc576] break-words">
            {lang === "fr"
              ? "PENSER L'ATTAQUE. BÂTIR LA DÉFENSE."
              : "THINK THE ATTACK. BUILD THE DEFENSE."}
          </h2>
        </div>

        {/* 2-Column Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left narrative column */}
          <div className="lg:col-span-6 min-w-0 space-y-6 text-[#fff5df]/90 text-base sm:text-lg leading-relaxed">
            {lang === "fr" ? (
              <>
                <p>
                  Lauréat de la bourse de coopération tunisienne pour ma Licence en Télécommunications, puis d&apos;une bourse d&apos;excellence pour mon{" "}
                  <span className="text-[#ffc576] font-semibold">
                    Master 2 en Cybersécurité Opérationnelle à SUP&apos;COM Tunis
                  </span>{" "}
                  - où j&apos;ai été major de promotion à plusieurs reprises - j&apos;ai choisi de mettre cette rigueur au service de la défense des systèmes et des équipes qui les opèrent.
                </p>
                <p>
                  En tant que{" "}
                  <span className="text-[#ffc576] font-semibold">
                    Co-Founder &amp; Security Lead sur PESAT
                  </span>
                  , j&apos;ai conduit des audits intrusifs en production, rédigé la politique de sécurité (PSSI) et mis en place la surveillance continue pour corriger plus de 20 vulnérabilités critiques.
                </p>
                <p className="text-[#fff5df]/75 text-base">
                  Aujourd&apos;hui, je recherche un poste d&apos;
                  <strong className="text-[#fff5df]">Analyste SOC</strong> où je pourrai transformer ma rigueur technique et ma curiosité offensive en détection fiable et réactive.
                </p>
              </>
            ) : (
              <>
                <p>
                  Awarded the Tunisian Cooperation Scholarship for my Bachelor&apos;s in Telecommunications, and later an Excellence Scholarship for my{" "}
                  <span className="text-[#ffc576] font-semibold">
                    Master&apos;s Degree in Operational Cybersecurity at SUP&apos;COM Tunis
                  </span>{" "}
                  - graduating top of my class multiple times - I focus on defending production systems and supporting the teams behind them.
                </p>
                <p>
                  As{" "}
                  <span className="text-[#ffc576] font-semibold">
                    Co-Founder &amp; Security Lead at PESAT
                  </span>
                  , I led intrusive production audits, authored the security policy (PSSI), and deployed continuous monitoring to remediate 20+ critical vulnerabilities.
                </p>
                <p className="text-[#fff5df]/75 text-base">
                  I am now looking for a{" "}
                  <strong className="text-[#fff5df]">SOC Analyst</strong> role where I can turn my technical rigor and offensive mindset into fast, accurate threat detection.
                </p>
              </>
            )}
          </div>

          {/* Right accordion column (Djassa Life style) */}
          <div className="lg:col-span-6 min-w-0 border-t border-[#fff5df]/20">
            {pillars.map((pillar, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="border-b border-[#fff5df]/20">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-none group"
                  >
                    <span className="text-lg sm:text-xl font-bold text-[#fff5df] group-hover:text-[#ffc576] transition-colors">
                      {pillar.title}
                    </span>
                    <span className="w-8 h-8 rounded-[5px] border border-[#fff5df]/20 flex items-center justify-center shrink-0 text-[#ff822e] group-hover:border-[#ff822e] transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-10 text-sm sm:text-base text-[#fff5df]/80 leading-relaxed">
                      {pillar.summary}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
