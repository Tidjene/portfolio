import { Shield, Terminal, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { lang } = useLanguage();

  const features =
    lang === "fr"
      ? [
          {
            icon: Lock,
            title: "Sécurité Défensive & SOC",
            description:
              "Monitoring SIEM (Wazuh, Splunk, ELK), détection d'intrusions et réponse aux incidents",
          },
          {
            icon: Terminal,
            title: "Linux, Cloud & Scripting",
            description:
              "Administration système (RHCSA), automatisation, Kubernetes, Bash & Python",
          },
          {
            icon: Shield,
            title: "Culture Offensive (Pentest)",
            description:
              "Audits intrusifs, pentest web & Active Directory pour anticiper les TTP des attaquants",
          },
        ]
      : [
          {
            icon: Lock,
            title: "Defensive Security & SOC",
            description:
              "SIEM monitoring (Wazuh, Splunk, ELK), intrusion detection, and incident response",
          },
          {
            icon: Terminal,
            title: "Linux, Cloud & Scripting",
            description:
              "System administration (RHCSA), automation, Kubernetes, Bash & Python",
          },
          {
            icon: Shield,
            title: "Offensive Mindset (Pentest)",
            description:
              "Intrusive audits, web & Active Directory pentesting to anticipate attacker TTPs",
          },
        ];

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary text-glow">$ whoami</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto box-glow" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            {lang === "fr" ? (
              <>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Titulaire d&apos;un <span className="text-primary font-semibold">Master 2 en Cybersécurité Opérationnelle de SUP&apos;COM Tunis</span>
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  En tant que <span className="text-primary font-semibold">Co-Founder &amp; Security Lead sur PESAT</span>, j&apos;assure la conduite des audits intrusifs (pentests), la rédaction de la PSSI et la mise en place du monitoring. J&apos;identifie les vulnérabilités critiques et déploie des mesures correctives pour sécuriser les systèmes en production.
                </p>
              </>
            ) : (
              <>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Holder of a <span className="text-primary font-semibold">Master&apos;s Degree in Operational Cybersecurity from SUP&apos;COM Tunis</span>
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  As <span className="text-primary font-semibold">Co-Founder &amp; Security Lead at PESAT</span>, I lead intrusive security audits (pentests), author the security policy (PSSI), and deploy continuous monitoring. I identify critical vulnerabilities and implement remediation to secure production systems.
                </p>
              </>
            )}
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 md:p-6 box-glow overflow-x-auto">
  <div className="font-mono space-y-2 text-xs md:text-sm">
    {/* Identification / Passwd */}
    <div className="text-primary whitespace-nowrap">$ cat /etc/passwd | grep tidjene</div>
    <div className="text-muted-foreground break-all">
      tidjene:x:1000:1000:Tidjene (SOC Analyst):/home/tidjene:/bin/bash
    </div>

    {/* Statut Recherche D'emploi */}
    <div className="text-primary pt-2 whitespace-nowrap">$ env | grep -E "STATUS|TARGET"</div>
    <div className="text-emerald-400 font-semibold break-all">
      JOB_SEARCH_STATUS=ACTIVE_LOOKING
    </div>
    <div className="text-muted-foreground break-all">
      TARGET_ROLES="SOC Analyst, Blue Team Engineer"
    </div>   
  </div>
</div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card/50 backdrop-blur-sm border-primary/30 hover:border-primary/60 transition-all hover:box-glow group"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;