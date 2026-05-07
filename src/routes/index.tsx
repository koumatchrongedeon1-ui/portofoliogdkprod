import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Palette,
  Image as ImageIcon,
  CreditCard,
  Megaphone,
  Code2,
  Smartphone,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  ArrowDown,
  Sparkles,
  Quote,
  MessageCircle,
} from "lucide-react";
import { Reveal } from "@/components/portfolio/Reveal";
import { Lightbox } from "@/components/portfolio/Lightbox";

export const Route = createFileRoute("/")({
  component: Index,
});

const portfolioImages = Array.from({ length: 17 }, (_, i) => {
  const n = String(i + 2).padStart(2, "0");
  return `/portfolio/p${n}.jpg`;
});

const services = [
  {
    icon: Palette,
    name: "Création de logo",
    desc: "Identité visuelle unique et mémorable, conçue pour représenter votre marque avec impact.",
  },
  {
    icon: Megaphone,
    name: "Affiche publicitaire",
    desc: "Affiches événementielles ou commerciales avec un message visuel fort et percutant.",
  },
  {
    icon: CreditCard,
    name: "Carte de visite",
    desc: "Design professionnel qui reflète votre identité et donne envie de vous contacter.",
  },
  {
    icon: ImageIcon,
    name: "Bannière réseaux sociaux",
    desc: "Visuels optimisés pour Facebook, Instagram, LinkedIn — adaptés à chaque format.",
  },
  {
    icon: Code2,
    name: "Développement web",
    desc: "Sites vitrines et portfolios modernes, rapides et responsive.",
  },
  {
    icon: Smartphone,
    name: "Application mobile",
    desc: "Design UI/UX et développement d'applications intuitives et performantes.",
  },
];

const tarifs = [
  {
    serv: "Design",
    name: "Logo",
    feats: [
      "Conception créative unique",
      "Fichiers HD (PNG, PDF, SVG)",
      "2 révisions incluses",
      "Délai : 2 à 5 jours",
    ],
  },
  {
    serv: "Pack",
    name: "Identité complète",
    featured: true,
    feats: [
      "Logo + Carte de visite",
      "Bannière réseaux sociaux",
      "Charte graphique",
      "Fichiers sources inclus",
      "3 révisions incluses",
    ],
  },
  {
    serv: "Design",
    name: "Affiche / Flyer",
    feats: [
      "Format personnalisé",
      "Prêt à l'impression",
      "Livraison sous 24h–48h",
      "1 révision incluse",
    ],
  },
  {
    serv: "Digital",
    name: "Site web",
    feats: [
      "Site vitrine ou portfolio",
      "Design responsive mobile",
      "Optimisé et rapide",
      "Délai : 1 à 2 semaines",
    ],
  },
];

const temoignages = [
  {
    initials: "AK",
    name: "A. Kaboré",
    role: "Entrepreneur, Ouagadougou",
    text: "GDK PROD a réalisé notre logo en un temps record. Résultat professionnel, moderne et parfaitement adapté à notre image de marque. Je recommande vivement !",
  },
  {
    initials: "MB",
    name: "M. Bambara",
    role: "Organisateur d'événements",
    text: "Nos affiches ont eu un grand impact lors de l'événement. Gédéon sait capter l'essence d'un projet et le traduire en visuel percutant. Travail très soigné !",
  },
  {
    initials: "SK",
    name: "S. Konaté",
    role: "Gérant de startup, BF",
    text: "Notre site web est exactement ce que nous voulions : élégant, rapide et fonctionnel. GDK PROD maîtrise autant le design que le code. Très satisfait !",
  },
];

const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "tarifs", label: "Tarifs" },
  { id: "temoignages", label: "Avis" },
  { id: "contact", label: "Contact" },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--noir)] text-[var(--blanc)] overflow-x-hidden">
      {/* NAV */}
      <nav
        className={`fixed top-0 inset-x-0 z-[200] transition-all duration-500 ${
          scrolled
            ? "bg-[var(--noir)]/90 backdrop-blur-xl border-b border-[var(--or)]/15 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <button
            onClick={() => scrollTo("accueil")}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl grid place-items-center font-display font-black text-[var(--noir)] text-sm tracking-tight bg-[var(--or)] shadow-or">
              GDK
            </div>
            <span className="hidden sm:block font-display font-bold text-sm tracking-[0.2em] text-[var(--blanc)]">
              GDK<span className="text-[var(--or)]">.PROD</span>
            </span>
          </button>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollTo(l.id)}
                  className="text-[11px] tracking-[0.25em] uppercase text-[var(--gris)] hover:text-[var(--or)] transition-colors font-medium"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/22607088979"
            target="_blank"
            rel="noopener"
            className="hidden sm:inline-flex items-center gap-2 border border-[var(--or)] text-[var(--or)] hover:bg-[var(--or)] hover:text-[var(--noir)] px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase font-semibold transition-all"
          >
            Devis gratuit <ArrowRight size={13} />
          </a>

          <button
            className="lg:hidden text-[var(--blanc)] p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span className={`h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span
                className={`h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[var(--noir-2)] border-t border-[var(--or)]/15">
            <ul className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      scrollTo(l.id);
                    }}
                    className="w-full text-left py-3 text-xs tracking-[0.25em] uppercase text-[var(--gris)] hover:text-[var(--or)]"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="accueil"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 overflow-hidden"
      >
        {/* gradient bg */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.78_0.13_85/0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_80%,oklch(0.72_0.2_280/0.18),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,oklch(0.78_0.18_220/0.12),transparent_45%)]" />
        </div>

        {/* grid */}
        <div className="absolute inset-0 -z-10 opacity-[0.04] [background-image:linear-gradient(var(--blanc)_1px,transparent_1px),linear-gradient(90deg,var(--blanc)_1px,transparent_1px)] [background-size:80px_80px]" />

        <Reveal>
          <div className="inline-flex items-center gap-2 border border-[var(--or)]/40 bg-[var(--or)]/5 px-4 py-2 rounded-full text-[10px] tracking-[0.3em] uppercase text-[var(--or)] mb-8">
            <Sparkles size={12} /> Studio créatif · Ouagadougou
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-display font-black leading-[0.85] tracking-tight text-[clamp(3.2rem,11vw,9.5rem)]">
            <span className="block text-[var(--blanc)]">Le design</span>
            <span className="block text-grad-or italic">qui marque.</span>
          </h1>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-8 max-w-2xl text-base sm:text-lg text-[var(--gris)] leading-relaxed font-light">
            <strong className="text-[var(--blanc)] font-medium">GDK PROD</strong> — Studio de
            design graphique et développement web. Logos, identités, affiches, sites web : des
            créations professionnelles qui font la différence.
          </p>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => scrollTo("portfolio")}
              className="group inline-flex items-center gap-3 bg-[var(--or)] hover:bg-[var(--or-2)] text-[var(--noir)] px-8 py-4 text-[11px] tracking-[0.3em] uppercase font-bold transition-all shadow-or"
            >
              Voir mes œuvres
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-3 border border-white/20 hover:border-[var(--or)] hover:text-[var(--or)] text-[var(--blanc)] px-8 py-4 text-[11px] tracking-[0.3em] uppercase font-medium transition-all"
            >
              Travailler ensemble
            </button>
          </div>
        </Reveal>

        {/* hero stats strip */}
        <Reveal delay={520}>
          <div className="mt-20 grid grid-cols-3 gap-10 sm:gap-16 text-left">
            {[
              { n: "3+", l: "Ans d'expérience" },
              { n: "50+", l: "Projets livrés" },
              { n: "100%", l: "Clients satisfaits" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display font-black text-3xl sm:text-4xl text-grad-or leading-none">
                  {s.n}
                </div>
                <div className="mt-2 text-[10px] tracking-[0.2em] uppercase text-[var(--gris)]">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <button
          onClick={() => scrollTo("apropos")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--gris)] hover:text-[var(--or)] transition-colors"
        >
          <span className="text-[9px] tracking-[0.4em] uppercase">Défiler</span>
          <ArrowDown size={14} className="animate-bounce" />
        </button>
      </section>

      {/* À PROPOS */}
      <section id="apropos" className="py-28 px-6 bg-[var(--noir-2)] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[var(--or)]/10 blur-3xl" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,420px)_1fr] gap-16 lg:gap-24 items-center relative">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 translate-x-6 translate-y-6 border-2 border-[var(--or)]/50" />
              <div className="absolute -inset-8 bg-[radial-gradient(circle_at_50%_60%,oklch(0.78_0.13_85/0.4),transparent_70%)] blur-2xl" />
              <div className="relative bg-gradient-to-b from-[var(--noir-3)] to-[var(--noir)] overflow-hidden">
                <img
                  src="/moi.png"
                  alt="KOUMATCHRON Gédéon Kossi"
                  className="w-full h-auto block animate-float-slow"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              À propos
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
              Derrière
              <br />
              <span className="text-grad-or italic">le graphisme.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
            <div className="space-y-4 text-[var(--gris)] leading-relaxed text-[15px]">
              <p>
                Je suis <strong className="text-[var(--blanc)] font-medium">KOUMATCHRON Gédéon Kossi</strong>,
                designer graphique basé à Ouagadougou, Burkina Faso. Depuis 2022, je mets ma
                créativité au service des entreprises, des associations, des artistes et des
                particuliers qui souhaitent se démarquer visuellement.
              </p>
              <p>
                Étudiant en{" "}
                <strong className="text-[var(--blanc)] font-medium">
                  Licence Informatique — option Systèmes d'Information et Réseaux
                </strong>
                , je combine la rigueur technique à la sensibilité artistique pour livrer des
                créations à la fois belles et stratégiques.
              </p>
              <p>
                Polyvalent et attentif aux besoins de chaque client, j'adapte mon style à votre
                univers : identités de marque, affiches, supports digitaux et bien plus encore.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6 bg-[var(--noir)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              Ce que je fais
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
              Mes <span className="text-grad-or italic">services.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--or)]/10">
            {services.map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <div className="group bg-[var(--noir-2)] hover:bg-[var(--noir-3)] p-10 h-full transition-all duration-500 relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-[var(--or)] transition-all duration-500" />
                  <s.icon
                    size={32}
                    className="text-[var(--or)] mb-6 group-hover:scale-110 transition-transform"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-display font-bold text-xl mb-3 text-[var(--blanc)]">
                    {s.name}
                  </h3>
                  <p className="text-[13.5px] text-[var(--gris)] leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-28 px-6 bg-[var(--noir-2)]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              Mes réalisations
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
              <span className="text-grad-or italic">Portfolio.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
            <p className="text-[var(--gris)] max-w-xl text-[15px] leading-relaxed">
              Une sélection de créations récentes — affiches, identités visuelles et
              communications événementielles. Cliquez sur une image pour la voir en grand.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {portfolioImages.map((src, i) => (
              <Reveal key={src} delay={(i % 8) * 50}>
                <button
                  onClick={() => setLightbox(i)}
                  className="group block w-full aspect-[3/4] bg-[var(--noir)] border border-white/5 hover:border-[var(--or)]/50 overflow-hidden relative transition-all"
                >
                  <img
                    src={src}
                    alt={`Réalisation ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)]/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--or)] font-semibold">
                      Voir →
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section id="tarifs" className="py-28 px-6 bg-[var(--noir)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              Investissement
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
              <span className="text-grad-or italic">Tarifs.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
          </Reveal>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tarifs.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <div
                  className={`relative h-full p-8 transition-all duration-500 ${
                    t.featured
                      ? "bg-gradient-to-b from-[var(--or)]/15 to-[var(--noir-3)] border border-[var(--or)]"
                      : "bg-[var(--noir-3)] border border-white/5 hover:border-[var(--or)]/40"
                  }`}
                >
                  {t.featured && (
                    <div className="absolute -top-3 left-6 bg-[var(--or)] text-[var(--noir)] text-[9px] tracking-[0.25em] uppercase font-bold px-3 py-1">
                      Populaire
                    </div>
                  )}
                  <div className="text-[10px] tracking-[0.3em] uppercase text-[var(--or)] mb-3 font-medium">
                    {t.serv}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--blanc)]">{t.name}</h3>
                  <p className="text-[13px] text-[var(--or)] border-b border-[var(--or)]/20 pb-4 mt-4 mb-4">
                    Devis gratuit sous 24h
                  </p>
                  <ul className="space-y-2.5">
                    {t.feats.map((f) => (
                      <li
                        key={f}
                        className="text-[13px] text-[var(--gris)] flex gap-2 leading-relaxed"
                      >
                        <span className="text-[var(--or)]">—</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <p className="mt-8 text-[12px] text-[var(--gris)] max-w-xl leading-relaxed">
              Les tarifs varient selon la complexité du projet. Contactez-moi pour un devis
              personnalisé et gratuit — je vous réponds sous 24h.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section id="temoignages" className="py-28 px-6 bg-[var(--noir-2)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              Ils me font confiance
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
              <span className="text-grad-or italic">Témoignages.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
          </Reveal>

          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {temoignages.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="relative bg-[var(--noir-3)] border border-white/5 p-8 h-full hover:border-[var(--or)]/30 transition-all">
                  <Quote
                    size={48}
                    className="absolute top-4 right-5 text-[var(--or)] opacity-15"
                    fill="currentColor"
                  />
                  <div className="flex gap-0.5 text-[var(--or)] mb-4">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[13.5px] text-[var(--gris)] italic leading-relaxed mb-6">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-11 h-11 rounded-full bg-[var(--or)] text-[var(--noir)] grid place-items-center font-bold text-sm">
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-[13px] text-[var(--blanc)] font-medium">{t.name}</div>
                      <div className="text-[11px] text-[var(--gris)]">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 bg-[var(--noir)] relative overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[var(--or)]/8 blur-3xl" />
        <div className="max-w-6xl mx-auto relative">
          <Reveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--or)] font-medium mb-4">
              Travaillons ensemble
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl">
              Me <span className="text-grad-or italic">contacter.</span>
            </h2>
            <div className="w-14 h-0.5 bg-[var(--or)] my-6" />
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-[1fr_1.2fr] gap-16">
            <Reveal>
              <div className="space-y-1">
                {[
                  { icon: Phone, label: "Téléphone / WhatsApp", val: "+226 07 08 89 79" },
                  { icon: Mail, label: "Email", val: "gdkentreprise@gmail.com" },
                  { icon: MapPin, label: "Localisation", val: "Ouagadougou, Burkina Faso" },
                  { icon: Clock, label: "Disponibilité", val: "Lun – Sam · 8h00 à 20h00" },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="flex items-start gap-5 py-5 border-b border-white/5"
                  >
                    <div className="w-11 h-11 border border-[var(--or)]/40 grid place-items-center text-[var(--or)] flex-shrink-0">
                      <c.icon size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.25em] uppercase text-[var(--or)] mb-1 font-medium">
                        {c.label}
                      </div>
                      <div className="text-[14px] text-[var(--blanc)]">{c.val}</div>
                    </div>
                  </div>
                ))}
                <a
                  href="https://wa.me/22607088979"
                  target="_blank"
                  rel="noopener"
                  className="mt-8 inline-flex items-center gap-3 bg-[var(--or)] hover:bg-[var(--or-2)] text-[var(--noir)] px-7 py-4 text-[11px] tracking-[0.3em] uppercase font-bold shadow-or transition-all"
                >
                  <MessageCircle size={15} /> Écrire sur WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const msg = `Bonjour GDK PROD,%0A%0ANom: ${fd.get("name")}%0AContact: ${fd.get("contact")}%0AService: ${fd.get("service")}%0A%0AMessage: ${fd.get("message")}`;
                  window.open(`https://wa.me/22607088979?text=${msg}`, "_blank");
                }}
                className="space-y-4 bg-[var(--noir-2)] border border-white/5 p-8"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field name="name" label="Nom complet" placeholder="Votre nom" required />
                  <Field
                    name="contact"
                    label="Téléphone / Email"
                    placeholder="+226 ou email"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--gris)] mb-2 font-medium">
                    Service souhaité
                  </label>
                  <select
                    name="service"
                    required
                    className="w-full bg-[var(--noir-3)] border border-white/10 focus:border-[var(--or)] outline-none text-[var(--blanc)] px-4 py-3.5 text-[14px] transition-colors"
                  >
                    <option value="">— Choisir un service —</option>
                    <option>Création de logo</option>
                    <option>Affiche publicitaire</option>
                    <option>Carte de visite</option>
                    <option>Bannière réseaux sociaux</option>
                    <option>Identité de marque</option>
                    <option>Site web</option>
                    <option>Application mobile</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--gris)] mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Décrivez votre projet…"
                    className="w-full bg-[var(--noir-3)] border border-white/10 focus:border-[var(--or)] outline-none text-[var(--blanc)] px-4 py-3.5 text-[14px] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[var(--or)] hover:bg-[var(--or-2)] text-[var(--noir)] py-4 text-[11px] tracking-[0.3em] uppercase font-bold transition-all flex items-center justify-center gap-3"
                >
                  Envoyer le message <ArrowRight size={14} />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--noir-2)] border-t border-[var(--or)]/15 py-12 text-center px-6">
        <div className="font-display font-black text-2xl tracking-tight">
          GDK<span className="text-[var(--or)]">.PROD</span>
        </div>
        <p className="mt-4 text-[12px] text-[var(--gris)]">
          © {new Date().getFullYear()} GDK PROD · Tous droits réservés ·{" "}
          <span className="text-[var(--or)]">Ouagadougou, Burkina Faso</span>
        </p>
      </footer>

      {/* WhatsApp float */}
      <a
        href="https://wa.me/22607088979"
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-[150] w-14 h-14 rounded-full bg-[#25D366] grid place-items-center text-white animate-pulse-or hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} fill="currentColor" />
      </a>

      <Lightbox
        images={portfolioImages}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onPrev={() =>
          setLightbox((v) => (v === null ? null : (v - 1 + portfolioImages.length) % portfolioImages.length))
        }
        onNext={() => setLightbox((v) => (v === null ? null : (v + 1) % portfolioImages.length))}
      />
    </div>
  );
}

function Field({
  name,
  label,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--gris)] mb-2 font-medium">
        {label}
      </label>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-[var(--noir-3)] border border-white/10 focus:border-[var(--or)] outline-none text-[var(--blanc)] px-4 py-3.5 text-[14px] transition-colors"
      />
    </div>
  );
}
