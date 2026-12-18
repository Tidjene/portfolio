import { useState } from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { lang } = useLanguage();
  const [badgeError, setBadgeError] = useState(false);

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
            title: "Sécurité Système & Kernel",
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
            title: "System & Kernel Security",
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
    <section id="skills" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary text-glow">$ ./hands-on_and_certs.sh --list-all</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto box-glow" />
        </div>

        {/* Section TryHackMe - Carte Terminal & Badge Officiel */}
        <div className="mt-12 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 md:p-6 box-glow overflow-hidden">
          <div className="font-mono space-y-4 text-xs md:text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-primary">$</span>
              <span className="text-foreground">curl -s https://tryhackme.com/p/TidiX | grep -i stats</span>
            </div>

            <div className="rounded-lg border border-primary/30 bg-background/60 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold text-base">
                  <ShieldCheck className="w-5 h-5" />
                  <span>
                    {lang === "fr" ? "Profil TryHackMe — TidiX" : "TryHackMe Profile — TidiX"}
                  </span>
                </div>
                <p className="text-muted-foreground text-xs md:text-sm max-w-md">
                  {lang === "fr"
                    ? "Pratique continue en sécurité offensive et défensive : CTF, Active Directory, OWASP Top 10 et investigation SOC."
                    : "Continuous hands-on practice in offensive and defensive security: CTFs, Active Directory, OWASP Top 10, and SOC investigation."}
                </p>
              </div>

              <div className="flex flex-col items-center gap-4">
                {!badgeError && (
                  <img
                    src="https://tryhackme-badges.s3.amazonaws.com/TidiX.png"
                    alt={lang === "fr" ? "Badge TryHackMe TidiX" : "TryHackMe Badge TidiX"}
                    loading="lazy"
                    onError={() => setBadgeError(true)}
                    className="rounded border border-primary/30 max-w-full h-auto"
                  />
                )}
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono"
                  asChild
                >
                  <a
                    href="https://tryhackme.com/p/TidiX"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {lang === "fr" ? "Voir le profil TryHackMe" : "View TryHackMe profile"}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Section Certifications - Format JSON */}
        <div className="mt-12 bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 md:p-6 box-glow overflow-x-auto">
          <div className="font-mono space-y-2 text-xs md:text-sm">
            <div className="text-primary whitespace-nowrap">
              $ cat ~/.certifications.json | jq .
            </div>
            
            <div className="text-muted-foreground pl-2 md:pl-4">
              <span className="text-amber-400 font-semibold">&#123;</span>
              <div className="pl-4">
                <span className="text-blue-400">"completed"</span>: [
                  <div className="pl-4 text-emerald-400 font-semibold">
                    "RHCSA (Red Hat Certified System Administrator)", 
                  </div>
                  <div className="pl-4 text-emerald-400 font-semibold">
                    "Google Cybersecurity Certificate (Coursera)",
                  </div>
                  <div className="pl-4 text-emerald-400 font-semibold">
                    "Ethical Hacker (Cisco)",
                  </div>
                  <div className="pl-4 text-emerald-400 font-semibold">
                    "Microsoft Certified Security, Compliance and Identity Fundamentals"
                  </div>
                ],
                <span className="text-blue-400">"in_progress"</span>: [
                  <div className="pl-4 text-yellow-400">
                    "CPTS (HackTheBox Certified Penetration Testing Specialist)"
                  </div>
                ]
              </div>
              <span className="text-amber-400 font-semibold">&#125;</span>
            </div>
          </div>
        </div>

        {/* Titre séparateur Skills Centré */}
        <div className="mt-16 mb-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold font-mono text-primary text-glow">
            $ Skills
          </h3>
          <div className="h-0.5 w-16 bg-primary/60 mt-2 box-glow mx-auto" />
        </div>

        {/* Grille des compétences */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-6 hover:border-primary/60 transition-all hover:box-glow"
            >
              <h3 className="text-xl font-bold text-primary mb-4 font-mono">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="outline"
                    className="border-primary/50 text-foreground hover:bg-primary/10 transition-colors font-mono text-xs"
                  >
                    {skill}
                  </Badge>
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