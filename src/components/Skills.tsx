import { ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TRYHACKME_BADGE_SRC_DOC = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:transparent;overflow:hidden;display:flex;align-items:center;">
    <script src="https://tryhackme.com/badge/t/843ccc72f564417288a86fadc03de1728882091ca430b33f0893b12af251c6d9384ee1bafc4091cc045940a66388e2f6?theme=dark"></script>
  </body>
</html>`;

const Skills = () => {
  const { lang } = useLanguage();

  const certifications = [
    {
      name: "RHCSA (Red Hat Certified System Administrator)",
      issuer: "Red Hat",
      status: "completed" as const,
    },
    {
      name: "Google Cybersecurity Certificate",
      issuer: "Google / Coursera",
      status: "completed" as const,
    },
    {
      name: "Ethical Hacker",
      issuer: "Cisco Networking Academy",
      status: "completed" as const,
    },
    {
      name: "Security, Compliance, and Identity Fundamentals",
      issuer: "Microsoft",
      status: "completed" as const,
    },
    {
      name: "CPTS (Certified Penetration Testing Specialist)",
      issuer: "HackTheBox",
      status: "in_progress" as const,
    },
  ];

  const skillCategories =
    lang === "fr"
      ? [
          {
            title: "SOC & SIEM",
            skills: ["Wazuh", "Splunk", "ELK Stack", "Falco / Falcosidekick", "Suricata", "Snort", "Analyse de logs"],
          },
          {
            title: "Pentesting",
            skills: ["Burp Suite", "Metasploit", "Nmap", "Wireshark", "sqlmap", "Hydra", "John the Ripper", "Aircrack-ng"],
          },
          {
            title: "Système & Kernel",
            skills: ["eBPF Rootkit Detection", "Seccomp", "SELinux", "AppArmor"],
          },
          {
            title: "DevSecOps",
            skills: ["Python", "Bash", "PowerShell", "Docker", "Kubernetes", "GitHub Actions", "Git", "GCP"],
          },
          {
            title: "Sécurité Web & APIs",
            skills: ["OWASP Top 10", "Injection SQL", "XSS", "CSRF", "API Security", "JWT", "FastAPI"],
          },
          {
            title: "Sécurité Réseau",
            skills: ["TCP/IP", "Wireshark", "Firewalls", "VPN", "IDS/IPS", "Zabbix"],
          },
        ]
      : [
          {
            title: "SOC & SIEM",
            skills: ["Wazuh", "Splunk", "ELK Stack", "Falco / Falcosidekick", "Suricata", "Snort", "Log Analysis"],
          },
          {
            title: "Pentesting",
            skills: ["Burp Suite", "Metasploit", "Nmap", "Wireshark", "sqlmap", "Hydra", "John the Ripper", "Aircrack-ng"],
          },
          {
            title: "System & Kernel",
            skills: ["eBPF Rootkit Detection", "Seccomp", "SELinux", "AppArmor"],
          },
          {
            title: "DevSecOps",
            skills: ["Python", "Bash", "PowerShell", "Docker", "Kubernetes", "GitHub Actions", "Git", "GCP"],
          },
          {
            title: "Web & API Security",
            skills: ["OWASP Top 10", "SQL Injection", "XSS", "CSRF", "API Security", "JWT", "FastAPI"],
          },
          {
            title: "Network Security",
            skills: ["TCP/IP", "Wireshark", "Firewalls", "VPN", "IDS/IPS", "Zabbix"],
          },
        ];

  return (
    <section id="skills" className="py-20 md:py-32 px-4 sm:px-6 bg-[#0e0e0e]">
      <div className="container mx-auto max-w-6xl">
        {/* Eyebrow + Display Title */}
        <div className="mb-12 md:mb-14">
          <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#fff5df]/80 mb-4">
            <span className="inline-block w-8 h-[2px] bg-[#ff822e]" />
            <span>
              {lang === "fr"
                ? "Pratique & Certifications"
                : "Hands-on & Certifications"}
            </span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#fff5df] break-words">
            {lang === "fr" ? "SUR LE TERRAIN." : "ON THE FIELD."}
          </h2>
        </div>

        {/* TryHackMe (Left) + Certifications (Right) 2-Column Block */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          {/* TryHackMe Vertical Card */}
          <div className="lg:col-span-5 min-w-0 rounded-[8px] border border-[#fff5df]/14 bg-[#191817] p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff822e]">
                <ShieldCheck className="w-4 h-4" />
                <span>TryHackMe · TidiX</span>
              </div>
              <h3 className="text-2xl font-bold text-[#fff5df]">
                {lang === "fr"
                  ? "Entraînement continu en lab"
                  : "Continuous lab practice"}
              </h3>
              <p className="text-sm sm:text-base text-[#fff5df]/75 leading-relaxed">
                {lang === "fr"
                  ? "Pratique hebdomadaire sur des scénarios réels : investigation SOC, analyse de logs, Active Directory et exploitation web."
                  : "Weekly practice on realistic scenarios: SOC investigation, log analysis, Active Directory, and web exploitation."}
              </p>
            </div>

            <div className="space-y-4 min-w-0">
              <div className="w-full overflow-hidden h-[136px] sm:h-[176px]">
                <iframe
                  srcDoc={TRYHACKME_BADGE_SRC_DOC}
                  title="TryHackMe Badge TidiX"
                  className="w-[350px] h-[176px] border-0 bg-transparent overflow-hidden origin-top-left scale-[0.76] sm:scale-100"
                  scrolling="no"
                />
              </div>
              <a
                href="https://tryhackme.com/p/TidiX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff822e] hover:text-[#ffc576] underline underline-offset-4 transition-colors"
              >
                <span>
                  {lang === "fr" ? "Voir le profil TryHackMe" : "View TryHackMe profile"}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Certifications Editorial List */}
          <div className="lg:col-span-7 min-w-0 rounded-[8px] border border-[#fff5df]/14 bg-[#191817] p-5 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ffc576] mb-5">
              <Award className="w-4 h-4" />
              <span>Certifications</span>
            </div>

            <div className="divide-y divide-[#fff5df]/12">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-[#fff5df]">
                      {cert.name}
                    </p>
                    <p className="text-xs text-[#fff5df]/60 mt-0.5">{cert.issuer}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-[5px] ${
                      cert.status === "completed"
                        ? "bg-[#10352e] text-[#ffc576] border border-[#ffc576]/30"
                        : "bg-[#ff822e]/15 text-[#ff822e] border border-[#ff822e]/40"
                    }`}
                  >
                    {cert.status === "completed"
                      ? lang === "fr"
                        ? "Obtenue"
                        : "Earned"
                      : lang === "fr"
                      ? "En cours"
                      : "In progress"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="rounded-[8px] border border-[#fff5df]/14 bg-[#191817] p-6 hover:border-[#ff822e]/50 transition-colors"
            >
              <h3 className="text-lg font-bold text-[#ffc576] mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="font-mono-tech text-xs px-2.5 py-1 rounded-[4px] bg-[#0e0e0e] border border-[#fff5df]/15 text-[#fff5df]/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
