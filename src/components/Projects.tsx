import { ArrowUpRight, Github, Lock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Projects = () => {
  const { lang } = useLanguage();

  const projects =
    lang === "fr"
      ? [
          {
            role: "En cours · Infrastructure PKI & Cryptographie",
            title: "Système National de Facturation Électronique",
            description:
              "Conception et mise en œuvre d'une infrastructure à clés publiques (PKI) pour un système national de facturation électronique. Garantit la conformité, l'authenticité et la non-falsifiabilité des factures émises via EJBCA, SignServer et des mécanismes cryptographiques avancés.",
            tags: ["PKI", "EJBCA", "SignServer", "Cryptographie", "Signature Électronique"],
            isPrivate: true,
          },
          {
            role: "Production · Co-Founder & Security Lead",
            title: "PESAT Platform",
            description:
              "Direction de la sécurité pour la plateforme communautaire PESAT : audits intrusifs en production (+20 vulnérabilités critiques corrigées), déploiement du monitoring continu et rédaction de la PSSI.",
            tags: ["Pentest Prod", "PSSI & Gouvernance", "Monitoring", "Web Security"],
            liveUrl: "https://pesat.tn",
          },
          {
            role: "R&D · Sécurité Kernel & CI/CD",
            title: "eBPF & Falco Security Pipeline",
            description:
              "Architecture de sécurisation CI/CD axée sur la détection d'intrusions au niveau noyau. Écriture de +50 règles Falco personnalisées pour modéliser les rootkits Linux et bloquer les menaces en temps réel.",
            tags: ["eBPF", "Falco (+50 règles)", "Linux Kernel", "DevSecOps"],
            isPrivate: true,
          },
          {
            role: "Threat Hunting · IA & SIEM",
            title: "AI-Powered APT Detection Sandbox",
            description:
              "Environnement d'analyse de malwares isolé sous pfSense/VirtualBox avec modèle Isolation Forest pour détecter les comportements anormaux et APTs depuis les métriques système et Wazuh.",
            tags: ["Isolation Forest", "pfSense", "Wazuh SIEM", "Python"],
            isPrivate: true,
          },
          {
            role: "Communauté · Rapports & Writeups",
            title: "CTF Writeups",
            description:
              "Publication de rapports d'audit structurés et de writeups détaillant les étapes d'exploitation (OWASP, Active Directory, escalade de privilèges) et les recommandations de remédiation.",
            tags: ["Rapports d'Audit", "Active Directory", "OWASP Top 10"],
            codeUrl: "https://github.com/Tidjene/CTF-Writeups",
          },
          {
            role: "Cloud · Kubernetes Hardening",
            title: "Pipeline CI/CD DevSecOps",
            description:
              "Déploiement automatisé et durci d'une application IA (RAG) sur Kubernetes avec RBAC, Network Policies, gestion sécurisée des secrets et scan d'images.",
            tags: ["Kubernetes", "DevSecOps", "Network Policies", "Docker"],
            codeUrl: "https://github.com/Tidjene/pipeline-configuration-file",
          },
        ]
      : [
          {
            role: "In Progress · PKI & Cryptography",
            title: "National E-Invoicing PKI System",
            description:
              "Design and implementation of a Public Key Infrastructure (PKI) for a national e-invoicing system. Ensures compliance, authenticity, and tamper-proof verification of issued invoices using EJBCA, SignServer, and advanced cryptographic controls.",
            tags: ["PKI", "EJBCA", "SignServer", "Cryptography", "Digital Signatures"],
            isPrivate: true,
          },
          {
            role: "Production · Co-Founder & Security Lead",
            title: "PESAT Platform",
            description:
              "Led security operations for the PESAT community platform: intrusive production pentests (20+ critical vulnerabilities remediated), continuous monitoring, and Information Security Policy (PSSI).",
            tags: ["Prod Pentest", "PSSI & Governance", "Monitoring", "Web Security"],
            liveUrl: "https://pesat.tn",
          },
          {
            role: "R&D · Kernel & CI/CD Security",
            title: "eBPF & Falco Security Pipeline",
            description:
              "CI/CD security architecture focused on kernel-level intrusion detection. Authored 50+ custom Falco rules to model Linux rootkit behavior and block real-time threats during builds.",
            tags: ["eBPF", "Falco (50+ rules)", "Linux Kernel", "DevSecOps"],
            isPrivate: true,
          },
          {
            role: "Threat Hunting · AI & SIEM",
            title: "AI-Powered APT Detection Sandbox",
            description:
              "Isolated malware analysis sandbox using pfSense and VirtualBox with an Isolation Forest ML model to detect anomalous behavior and APT activity from system and Wazuh telemetry.",
            tags: ["Isolation Forest", "pfSense", "Wazuh SIEM", "Python"],
            isPrivate: true,
          },
          {
            role: "Community · Reports & Writeups",
            title: "CTF Writeups",
            description:
              "Structured audit reports and detailed walkthroughs covering exploitation steps (OWASP, Active Directory, privilege escalation) alongside actionable remediation advice.",
            tags: ["Audit Reports", "Active Directory", "OWASP Top 10"],
            codeUrl: "https://github.com/Tidjene/CTF-Writeups",
          },
          {
            role: "Cloud · Kubernetes Hardening",
            title: "DevSecOps CI/CD Pipeline",
            description:
              "Automated, hardened CI/CD deployment of an AI web app (RAG architecture) on Kubernetes enforcing RBAC, Network Policies, secrets management, and image scanning.",
            tags: ["Kubernetes", "DevSecOps", "Network Policies", "Docker"],
            codeUrl: "https://github.com/Tidjene/pipeline-configuration-file",
          },
        ];

  return (
    <section id="projects" className="py-20 md:py-32 px-4 sm:px-6 bg-[#10352e]">
      <div className="container mx-auto max-w-6xl">
        {/* Eyebrow + Display Title */}
        <div className="mb-12 md:mb-14">
          <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#fff5df]/80 mb-4">
            <span className="inline-block w-8 h-[2px] bg-[#ff822e]" />
            <span>{lang === "fr" ? "Réalisations" : "Selected Work"}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#ffc576] break-words">
            {lang === "fr" ? "CE QUE J'AI CONSTRUIT." : "WHAT I'VE BUILT."}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#fff5df]/80 max-w-2xl">
            {lang === "fr"
              ? "Des projets concrets menés en production, en laboratoire et en environnement DevSecOps."
              : "Real-world projects built across production platforms, detection labs, and DevSecOps pipelines."}
          </p>
        </div>

        {/* Asymmetric Bento Grid (6 projects: 4+2, 2+4, 3+3) */}
        <div className="grid md:grid-cols-6 gap-6">
          {projects.map((project, index) => {
            const colSpan =
              index === 0 || index === 3
                ? "md:col-span-4"
                : index === 1 || index === 2
                ? "md:col-span-2"
                : "md:col-span-3";
            return (
              <article
                key={index}
                className={`${colSpan} min-w-0 rounded-[8px] border border-[#fff5df]/15 bg-[#0b2621] p-5 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#ff822e]/60 transition-colors`}
              >
                <div className="space-y-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#ff822e]">
                    {project.role}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#fff5df]">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#fff5df]/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="font-mono-tech text-xs px-2.5 py-1 rounded-[4px] bg-[#10352e] border border-[#fff5df]/15 text-[#ffc576]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#fff5df]/10">
                    {project.codeUrl && (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff822e] hover:text-[#ffc576] transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>
                          {lang === "fr" ? "Voir sur GitHub" : "View on GitHub"}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff822e] hover:text-[#ffc576] transition-colors"
                      >
                        <span>
                          {lang === "fr" ? "Visiter la plateforme" : "Visit platform"}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.isPrivate && (
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#fff5df]/65">
                        <Lock className="w-3.5 h-3.5 text-[#ff822e]" />
                        <span>
                          {lang === "fr"
                            ? "Dépôt privé · Démo sur demande"
                            : "Private repo · Demo on request"}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* GitHub footer link */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-[#fff5df]/15">
          <p className="text-sm sm:text-base text-[#fff5df]/75">
            {lang === "fr"
              ? "Envie d'explorer d'autres scripts, writeups et configurations ?"
              : "Want to explore more scripts, writeups, and configurations?"}
          </p>
          <a
            href="https://github.com/Tidjene"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[5px] border border-[#fff5df]/25 hover:border-[#ff822e] text-sm font-semibold text-[#fff5df] hover:text-[#ffc576] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>
              {lang === "fr" ? "Tous les projets sur GitHub" : "All projects on GitHub"}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
