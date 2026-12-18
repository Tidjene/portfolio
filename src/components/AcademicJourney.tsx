import { useEffect, useState } from "react";
import { GraduationCap, MapPin, Play, RotateCcw, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CyberGlobe from "@/components/CyberGlobe";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

interface JourneyHop {
  id: number;
  code: string;
  country: string;
  city: string;
  institution: string;
  shortName: string;
  degree: string;
  highlight: string;
  latency: string;
  lat: number;
  lon: number;
}

const getHops = (lang: Language): JourneyHop[] => [
  {
    id: 1,
    code: "HOP_01",
    country: "Burkina Faso",
    city: "Ouagadougou",
    institution: "Lycée Privé des Assemblées de Dieu Penndel",
    shortName: "Lycée Penndel",
    degree: lang === "fr" ? "Baccalauréat" : "High School Diploma (Baccalauréat)",
    highlight:
      lang === "fr"
        ? "Obtention du Baccalauréat et d'une bourse d'études pour la Tunisie."
        : "Earned High School Diploma and a merit scholarship to study in Tunisia.",
    latency: "12 ms",
    lat: 12.37,
    lon: -1.52,
  },
  {
    id: 2,
    code: "HOP_02",
    country: lang === "fr" ? "Tunisie" : "Tunisia",
    city: "Mahdia",
    institution: "Institut Supérieur des Sciences Appliquées et de Technologie de Mahdia",
    shortName: "ISSAT Mahdia",
    degree:
      lang === "fr"
        ? "Licence en Télécommunications"
        : "Bachelor's Degree in Telecommunications",
    highlight:
      lang === "fr"
        ? "Première étape universitaire en Tunisie : bases solides en télécommunications et systèmes."
        : "First university milestone in Tunisia: strong foundations in telecommunications and systems.",
    latency: "34 ms",
    lat: 35.5,
    lon: 11.05,
  },
  {
    id: 3,
    code: "HOP_03",
    country: lang === "fr" ? "Tunisie" : "Tunisia",
    city: "Tunis",
    institution: "SUP'COM — École Supérieure des Communications de Tunis",
    shortName: "SUP'COM Tunis",
    degree:
      lang === "fr"
        ? "Master 2 — Cybersécurité Opérationnelle"
        : "Master's Degree — Operational Cybersecurity",
    highlight:
      lang === "fr"
        ? "Formation d'excellence en sécurité offensive, défensive et réponse aux incidents."
        : "Advanced engineering training in offensive security, defensive operations, and incident response.",
    latency: "58 ms",
    lat: 36.85,
    lon: 10.18,
  },
];

const AcademicJourney = () => {
  const { lang } = useLanguage();
  const hops = getHops(lang);
  const [activeHop, setActiveHop] = useState<number>(3);
  const [isTracing, setIsTracing] = useState<boolean>(false);

  useEffect(() => {
    if (!isTracing) return;

    const timer = setInterval(() => {
      setActiveHop((prev) => {
        if (prev >= hops.length) {
          setIsTracing(false);
          return hops.length;
        }
        return prev + 1;
      });
    }, 1100);

    return () => clearInterval(timer);
  }, [isTracing, hops.length]);

  const startTrace = () => {
    setActiveHop(1);
    setIsTracing(true);
  };

  const currentHop = hops.find((h) => h.id === activeHop) ?? hops[2];

  return (
    <section id="journey" className="py-20 px-4 relative bg-cyber-dark/30 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary text-glow">$ traceroute --academic</span>
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto box-glow" />
          <p className="mt-4 text-sm md:text-base font-mono text-muted-foreground max-w-2xl mx-auto">
            {lang === "fr"
              ? "Du Burkina Faso à SUP'COM Tunis : le parcours académique étape par étape."
              : "From Burkina Faso to SUP'COM Tunis: my academic journey step by step."}
          </p>
        </div>

        {/* Interactive 3D Cyber Map Container */}
        <div className="bg-card/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 md:p-6 box-glow mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-primary/20 font-mono text-xs md:text-sm">
            <div className="flex items-center gap-2 text-primary overflow-x-auto">
              <Compass className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">
                {lang === "fr"
                  ? "traceroute to supcom.tn (Tunis), 3 hops max — Burkina Faso ──▶ Tunisie"
                  : "traceroute to supcom.tn (Tunis), 3 hops max — Burkina Faso ──▶ Tunisia"}
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={startTrace}
              disabled={isTracing}
              className="border-primary/50 text-primary hover:bg-primary/10 font-mono shrink-0"
            >
              {isTracing ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 mr-2 animate-spin" />
                  {lang === "fr" ? "Traçage en cours..." : "Tracing route..."}
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 mr-2" />
                  {lang === "fr" ? "Tracer le parcours" : "Trace journey"}
                </>
              )}
            </Button>
          </div>

          <div className="relative space-y-4 lg:space-y-0">
            {/* Full-Width Interactive 3D Cyber Globe */}
            <CyberGlobe
              hops={hops}
              activeHop={activeHop}
              onSelectHop={(id) => {
                setIsTracing(false);
                setActiveHop(id);
              }}
            />

            {/* Floating Cyber HUD on desktop, stacked below on mobile */}
            <div className="lg:absolute lg:bottom-4 lg:right-4 lg:w-96 font-mono pointer-events-auto">
              <div className="p-4 md:p-5 rounded-lg border border-primary/50 bg-background/85 backdrop-blur-md space-y-2.5 box-glow">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="bg-primary/20 text-primary border border-primary/40 font-mono">
                    {currentHop.code} • {currentHop.latency}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {currentHop.city}, {currentHop.country}
                  </span>
                </div>

                <h3 className="text-base md:text-lg font-bold text-primary">
                  {currentHop.degree}
                </h3>

                <p className="text-xs md:text-sm text-foreground font-semibold flex items-start gap-2">
                  <GraduationCap className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>{currentHop.institution}</span>
                </p>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {currentHop.highlight}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step 3D Perspective Cards */}
        <div className="grid md:grid-cols-3 gap-4 perspective-1000">
          {hops.map((hop) => {
            const isSelected = hop.id === activeHop;
            return (
              <button
                key={hop.id}
                type="button"
                onClick={() => {
                  setIsTracing(false);
                  setActiveHop(hop.id);
                }}
                className={`text-left p-5 rounded-lg border transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5 ${
                  isSelected
                    ? "bg-card/80 border-primary box-glow-strong"
                    : "bg-card/40 border-primary/25 hover:border-primary/60 hover:box-glow"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs mb-2">
                  <span className="text-primary font-bold">{hop.code}</span>
                  <span className="text-muted-foreground">{hop.country}</span>
                </div>
                <h4 className="font-bold text-sm md:text-base text-foreground mb-1">
                  {hop.degree}
                </h4>
                <p className="text-xs text-primary/90 font-mono mb-2">
                  {hop.shortName}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {hop.institution}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademicJourney;
