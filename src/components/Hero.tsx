import { ArrowDownRight, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/hero-cyber.jpg";

const Hero = () => {
  const { lang } = useLanguage();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#100f0d] pt-24 pb-8"
    >
      {/* Atmospheric background with warm dark vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e0e] via-[#0e0e0e]/85 to-[#0e0e0e]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-[#0e0e0e]/60" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 my-auto py-10 sm:py-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-8 min-w-0 space-y-6 text-left">
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#fff5df]/80">
              <span className="inline-block w-8 h-[2px] bg-[#ff822e]" />
              <span>
                {lang === "fr"
                  ? "Tunis · Analyste SOC & Cybersécurité Opérationnelle"
                  : "Tunis · SOC Analyst & Operational Cybersecurity"}
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.2rem] text-[#fff5df] break-words">
              SOC ANALYST
              <br />
              <span className="text-[#ff822e]">
                {lang === "fr" ? "DÉFENSE HUMAINE." : "HUMAN DEFENSE."}
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#fff5df]/85 max-w-2xl leading-relaxed">
              {lang === "fr"
                ? "Je m'appelle Tidjene Ouedraogo. Je surveille, j'investigue et je protège les systèmes en production — avec la curiosité d'un pentester pour anticiper chaque menace."
                : "I'm Tidjene Ouedraogo. I monitor, investigate, and protect production systems — bringing a pentester's curiosity to anticipate every threat."}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[5px] bg-[#ff822e] hover:bg-[#ff944d] text-[#100e0b] font-bold text-sm sm:text-base transition-colors cursor-pointer"
              >
                <span>{lang === "fr" ? "Voir mes projets" : "Explore projects"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[5px] border border-[#fff5df]/30 hover:border-[#ff822e] text-[#fff5df] hover:text-[#ffc576] font-semibold text-sm sm:text-base transition-colors cursor-pointer bg-transparent"
              >
                <span>{lang === "fr" ? "Me contacter" : "Get in touch"}</span>
              </button>
            </div>
          </div>

          {/* Right human portrait column */}
          <div className="lg:col-span-4 min-w-0 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[260px] sm:max-w-[300px]">
              <div className="aspect-[4/5] rounded-[8px] overflow-hidden border border-[#fff5df]/15 bg-[#191817]">
                <img
                  src={`${import.meta.env.BASE_URL}image.jpg`}
                  alt="Tidjene Ouedraogo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#fff5df]/75">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {lang === "fr" ? "Disponible · Poste SOC" : "Available · SOC Role"}
                </span>
                <span className="text-[#ffc576] font-semibold">SUP&apos;COM M2</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom utility bar */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 pt-6 border-t border-[#fff5df]/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#fff5df]/65">
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="inline-flex items-center gap-1.5 hover:text-[#ff822e] transition-colors cursor-pointer bg-transparent border-none"
        >
          <span>{lang === "fr" ? "Découvrir mon parcours" : "Explore my story"}</span>
          <ArrowDownRight className="w-4 h-4 text-[#ff822e]" />
        </button>

        <span>
          {lang === "fr"
            ? "Blue Team · SIEM · Threat Hunting · Culture Offensive"
            : "Blue Team · SIEM · Threat Hunting · Offensive Mindset"}
        </span>
      </div>
    </section>
  );
};

export default Hero;
