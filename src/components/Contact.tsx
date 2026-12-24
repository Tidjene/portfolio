import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 2.503 6.38 6.38 0 0 0 .616 8.272 6.387 6.387 0 0 0 8.232.551 6.323 6.323 0 0 0 2.072-3.158V9.117a8.214 8.214 0 0 0 4.707 1.488V7.12a4.793 4.793 0 0 1-1.002-.434z" />
  </svg>
);

const Contact = () => {
  const { lang } = useLanguage();

  const contactLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      handle: "linkedin.com/in/tidjene-ouedraogo",
      href: "https://www.linkedin.com/in/tidjene-ouedraogo/",
    },
    {
      icon: Mail,
      label: "Email",
      handle: "tidjeneouedraogo1@gmail.com",
      href: "mailto:tidjeneouedraogo1@gmail.com",
    },
    {
      icon: TikTokIcon,
      label: "TikTok",
      handle: "@tidix_cyber",
      href: "https://www.tiktok.com/@tidix_cyber",
    },
  ];

  return (
    <section id="contact" className="pt-24 pb-12 px-6 bg-[#191817]">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start pb-20 border-b border-[#fff5df]/15">
          {/* Left editorial CTA */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#fff5df]/80">
              <span className="inline-block w-8 h-[2px] bg-[#ff822e]" />
              <span>Contact</span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#fff5df]">
              {lang === "fr" ? "ON DISCUTE ?" : "LET'S TALK."}
            </h2>

            <p className="text-base sm:text-lg text-[#fff5df]/80 max-w-lg leading-relaxed">
              {lang === "fr"
                ? "Vous recrutez un Analyste SOC ou souhaitez échanger sur la cybersécurité opérationnelle ? Écrivez-moi directement, je réponds rapidement."
                : "Hiring a SOC Analyst or looking to discuss operational cybersecurity? Reach out directly—I reply fast."}
            </p>
          </div>

          {/* Right clean contact rows */}
          <div className="lg:col-span-6 border-t border-[#fff5df]/20">
            {contactLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-5 border-b border-[#fff5df]/20 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-[5px] border border-[#fff5df]/20 bg-[#0e0e0e] flex items-center justify-center text-[#ff822e] group-hover:border-[#ff822e] transition-colors">
                    <link.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-[#fff5df] group-hover:text-[#ffc576] transition-colors">
                      {link.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[#fff5df]/60">
                      {link.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#ff822e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#fff5df]/60">
          <div className="flex items-center gap-3">
            <span className="font-display text-base text-[#fff5df] tracking-tight">
              TIDJENE <span className="text-[#ff822e]">OUEDRAOGO</span>
            </span>
            <span>·</span>
            <span>© 2026</span>
          </div>
          <p>
            {lang === "fr"
              ? "SOC Analyst · Cybersécurité Opérationnelle"
              : "SOC Analyst · Operational Cybersecurity"}
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
