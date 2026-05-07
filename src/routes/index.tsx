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
  Quote,
} from "lucide-react";
import { Reveal } from "@/components/portfolio/Reveal";
import { Lightbox } from "@/components/portfolio/Lightbox";

export const Route = createFileRoute("/")({ component: Index });

const WA_NUMBER = "22607088979";
const WA_BASE = `https://wa.me/${WA_NUMBER}`;
const WA_LINK = `${WA_BASE}?text=Bonjour%20je%20viens%20depuis%20votre%20portfolio`;

function buildWhatsAppLink(message: string) {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}

function WhatsAppIcon({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.11 17.46c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01a1 1 0 0 0-.73.34c-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.14.18 1.91 2.92 4.63 4.09.65.28 1.15.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32zM16.04 5.33c-5.9 0-10.71 4.81-10.71 10.71 0 1.89.49 3.74 1.43 5.36L5.33 26.67l5.42-1.42a10.7 10.7 0 0 0 5.29 1.36h.01c5.9 0 10.71-4.81 10.71-10.71 0-2.86-1.11-5.55-3.13-7.57a10.62 10.62 0 0 0-7.59-3.14zm0 19.61h-.01a8.9 8.9 0 0 1-4.53-1.24l-.32-.19-3.21.84.86-3.13-.21-.33a8.86 8.86 0 0 1-1.36-4.74c0-4.91 4-8.91 8.92-8.91 2.38 0 4.62.93 6.3 2.61 1.68 1.69 2.61 3.92 2.61 6.3 0 4.91-4 8.91-8.91 8.91z" />
    </svg>
  );
}

const portfolioImages = Array.from({ length: 17 }, (_, i) => {
  const n = String(i + 2).padStart(2, "0");
  return `/portfolio/p${n}.jpg`;
});

const services = [
  { icon: Palette, name: "Création de logo", desc: "Identité visuelle unique et mémorable, conçue pour représenter votre marque avec impact." },
  { icon: Megaphone, name: "Affiche publicitaire", desc: "Affiches événementielles ou commerciales avec un message visuel fort et percutant." },
  { icon: CreditCard, name: "Carte de visite", desc: "Design professionnel qui reflète votre identité et donne envie de vous contacter." },
  { icon: ImageIcon, name: "Bannière réseaux sociaux", desc: "Visuels optimisés pour Facebook, Instagram, LinkedIn — adaptés à chaque format." },
  { icon: Code2, name: "Développement web", desc: "Sites vitrines et portfolios modernes, rapides et responsive." },
  { icon: Smartphone, name: "Application mobile", desc: "Design UI/UX et développement d'applications intuitives et performantes." },
];

const tarifs = [
  { serv: "Design", name: "Logo", feats: ["Conception créative unique", "Fichiers HD (PNG, PDF, SVG)", "2 révisions incluses", "Délai : 2 à 5 jours"] },
  { serv: "Pack", name: "Identité complète", featured: true, feats: ["Logo + Carte de visite", "Bannière réseaux sociaux", "Charte graphique", "Fichiers sources inclus", "3 révisions incluses"] },
  { serv: "Design", name: "Affiche / Flyer", feats: ["Format personnalisé", "Prêt à l'impression", "Livraison sous 24h–48h", "1 révision incluse"] },
  { serv: "Digital", name: "Site web", feats: ["Site vitrine ou portfolio", "Design responsive mobile", "Optimisé et rapide", "Délai : 1 à 2 semaines"] },
];

const temoignages = [
  { initials: "JT", name: "Jean Tougman", role: "Responsable de la Chorale Anglaise du TE", text: "GDK PROD a réalisé notre identité visuelle en un temps record. Résultat professionnel, moderne et parfaitement adapté à notre image. Je recommande vivement !" },
  { initials: "NE", name: "Mme. NEBOUA Edvige", role: "Chef d'entreprise — FENGIE HOUSE", text: "Nos affiches ont eu un grand impact lors de nos événements. Gédéon sait capter l'essence d'un projet et le traduire en visuel percutant. Travail très soigné !" },
  { initials: "SK", name: "S. Konaté", role: "Gérant de startup, BF", text: "Notre site web est exactement ce que nous voulions : élégant, rapide et fonctionnel. GDK PROD maîtrise autant le design que le code. Très satisfait !" },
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
      {/* NAV — barre haute pro inspirée du modèle Flyer Studio */}
      <nav
        className={`fixed top-0 inset-x-0 z-[200] transition-all duration-300 border-b ${
          scrolled
            ? "bg-[var(--noir)]/95 backdrop-blur-xl border-white/10 py-3"
            : "bg-[var(--noir)]/70 backdrop-blur-md border-white/5 py-4"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between gap-6">
          <button onClick={() => scrollTo("accueil")} className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full grid place-items-center font-display font-extrabold text-white text-[12px] tracking-tight bg-grad-fs">
              GDK
            </div>
            <span className="hidden sm:block font-display font-extrabold text-white text-[15px] tracking-tight">
              GDK <span className="text-grad-fs">PROD</span>
            </span>
          </button>

          <ul className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-5 xl:gap-8 mx-auto overflow-x-auto whitespace-nowrap max-w-full py-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollTo(l.id)}
                  className="px-2 py-2 text-[10px] sm:text-[11px] lg:text-[12px] tracking-[0.08em] sm:tracking-[0.14em] lg:tracking-[0.22em] uppercase font-extrabold text-white/82 hover:text-[oklch(0.76_0.18_55)] transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 border-2 border-[oklch(0.85_0.16_85)] text-[oklch(0.85_0.16_85)] hover:bg-[oklch(0.85_0.16_85)] hover:text-[var(--noir)] px-5 py-2.5 rounded-sm text-[11px] tracking-[0.22em] uppercase font-extrabold transition-all"
          >
            Me contacter
          </a>

          <button
            className="hidden text-white p-2"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[var(--noir-2)] border-t border-white/10">
            <ul className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => { setMenuOpen(false); scrollTo(l.id); }}
                    className="w-full text-left py-3 text-[12px] tracking-[0.22em] uppercase font-bold text-white/85"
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
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-5 pt-32 pb-20 bg-grad-page"
      >
        <Reveal>
          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.6rem,9vw,8rem)] max-w-[1400px]">
            <span className="block text-white">Designer graphique,</span>
            <span className="block text-grad-fs">je donne vie à vos idées.</span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-10 max-w-2xl text-lg sm:text-xl text-white/65 leading-relaxed font-medium">
            <span className="text-white font-semibold">GDK PROD</span> — Studio de design graphique,
            développement web et formation à Ouagadougou. Logos, identités, affiches, sites web et
            accompagnement sur mesure.
          </p>
        </Reveal>

        <Reveal delay={350}>
          <div className="mt-12 inline-flex items-center gap-3 bg-[var(--noir-2)] border border-white/10 rounded-full pl-2 pr-6 py-2">
            <span className="relative flex w-3 h-3">
              <span className="absolute inset-0 rounded-full bg-[oklch(0.75_0.2_145)] animate-pulse-dot" />
              <span className="relative inline-flex rounded-full w-3 h-3 bg-[oklch(0.75_0.2_145)]" />
            </span>
            <p className="text-sm text-white/85">
              <span className="text-white/60">Déjà</span>{" "}
              <span className="text-grad-fs font-bold">50+</span>{" "}
              <span className="text-white/60">clients accompagnés par</span>{" "}
              <span className="font-bold text-white">GDK PROD</span> !
            </p>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-14 w-full bg-white/95 py-6 px-6">
            <button
              onClick={() => scrollTo("contact")}
              className="bg-[var(--noir)] hover:bg-black text-white px-12 py-4 rounded-md text-base font-bold transition-all"
            >
              Obtenir un devis gratuit
            </button>
          </div>
        </Reveal>

        {/* Marquee — défilement fluide des œuvres (style esta.bf) */}
        <div className="mt-20 w-full marquee-mask overflow-hidden">
          <div className="flex gap-6 animate-marquee w-max">
            {[...portfolioImages, ...portfolioImages].map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="relative shrink-0 w-[200px] sm:w-[260px] h-[140px] sm:h-[180px] rounded-xl overflow-hidden border border-white/10 bg-[var(--noir-2)] group"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover blur-[1px] opacity-80 group-hover:blur-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS */}
      <section id="apropos" className="py-28 px-6 bg-[var(--noir)] relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">À propos </span>
              <span className="text-grad-fs">de moi.</span>
            </h2>
          </Reveal>

          <div className="mt-20 grid md:grid-cols-[minmax(0,380px)_1fr] gap-16 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 bg-grad-fs blur-2xl opacity-30 rounded-3xl" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src="/moi.png"
                    alt="KOUMATCHRON Gédéon Kossi"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="space-y-5 text-white/75 leading-relaxed text-[16px]">
                <p>
                  Je suis <strong className="text-white">KOUMATCHRON Gédéon Kossi</strong>, designer
                  graphique basé à Ouagadougou, Burkina Faso. Depuis 2022, je mets ma créativité au
                  service des entreprises, des associations, des artistes et des particuliers qui
                  souhaitent se démarquer visuellement.
                </p>
                <p>
                  Étudiant en{" "}
                  <strong className="text-white">
                    Licence Informatique — option Systèmes d'Information et Réseaux
                  </strong>
                  , je combine la rigueur technique à la sensibilité artistique pour livrer des
                  créations à la fois belles et stratégiques.
                </p>
                <p>
                  Polyvalent et attentif aux besoins de chaque client, j'adapte mon style à votre
                  univers : identités de marque, affiches, supports digitaux et bien plus encore.
                </p>

                <div className="grid grid-cols-3 gap-6 pt-6">
                  {[
                    { n: "3+", l: "Ans d'exp." },
                    { n: "50+", l: "Projets" },
                    { n: "100%", l: "Satisfaction" },
                  ].map((s) => (
                    <div key={s.l}>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-grad-fs leading-none">
                        {s.n}
                      </div>
                      <div className="mt-2 text-xs text-white/60 font-medium">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6 bg-[var(--noir-2)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">Mes </span>
              <span className="text-grad-fs">services.</span>
            </h2>
            <p className="mt-6 text-center text-white/60 max-w-xl mx-auto text-base">
              Des solutions créatives complètes pour donner vie à votre vision.
            </p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <Reveal key={s.name} delay={i * 70}>
                <div className="group relative bg-[var(--noir-3)] hover:bg-[oklch(0.22_0.015_260)] p-8 rounded-2xl border border-white/5 hover:border-white/15 h-full transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-grad-fs grid place-items-center mb-6 group-hover:scale-110 transition-transform">
                    <s.icon size={22} className="text-white" strokeWidth={2.2} />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3 text-white">{s.name}</h3>
                  <p className="text-[14px] text-white/65 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-28 px-6 bg-[var(--noir)]">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">Mes </span>
              <span className="text-grad-fs">réalisations.</span>
            </h2>
            <p className="mt-6 text-center text-white/60 max-w-xl mx-auto text-base">
              Une sélection de créations récentes. Cliquez sur une image pour la voir en grand.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {portfolioImages.map((src, i) => (
              <Reveal key={src} delay={(i % 8) * 50}>
                <button
                  onClick={() => setLightbox(i)}
                  className="group block w-full aspect-[3/4] bg-[var(--noir-2)] rounded-xl border border-white/5 hover:border-white/20 overflow-hidden relative transition-all"
                >
                  <img
                    src={src}
                    alt={`Réalisation ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-xs font-bold text-white">Voir le projet →</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section id="tarifs" className="py-28 px-6 bg-[var(--noir-2)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">Mes </span>
              <span className="text-grad-fs">tarifs.</span>
            </h2>
            <p className="mt-6 text-center text-white/60 max-w-xl mx-auto text-base">
              Des formules adaptées à chaque besoin et chaque budget.
            </p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tarifs.map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <div
                  className={`relative h-full p-8 rounded-2xl transition-all duration-300 ${
                    t.featured
                      ? "bg-grad-fs text-[var(--noir)]"
                      : "bg-[var(--noir-3)] border border-white/5 hover:border-white/15"
                  }`}
                >
                  {t.featured && (
                    <div className="absolute -top-3 right-6 bg-white text-[var(--noir)] text-[10px] tracking-wider uppercase font-extrabold px-3 py-1 rounded-full">
                      Populaire
                    </div>
                  )}
                  <div
                    className={`text-[10px] tracking-[0.25em] uppercase mb-3 font-bold ${
                      t.featured ? "text-[var(--noir)]/70" : "text-white/50"
                    }`}
                  >
                    {t.serv}
                  </div>
                  <h3
                    className={`font-display font-extrabold text-2xl ${
                      t.featured ? "text-[var(--noir)]" : "text-white"
                    }`}
                  >
                    {t.name}
                  </h3>
                  <p
                    className={`text-[13px] pb-4 mt-3 mb-4 border-b font-semibold ${
                      t.featured
                        ? "text-[var(--noir)]/80 border-[var(--noir)]/20"
                        : "text-white/70 border-white/10"
                    }`}
                  >
                    Devis gratuit sous 24h
                  </p>
                  <ul className="space-y-2.5">
                    {t.feats.map((f) => (
                      <li
                        key={f}
                        className={`text-[13.5px] flex gap-2 leading-relaxed ${
                          t.featured ? "text-[var(--noir)]/85" : "text-white/65"
                        }`}
                      >
                        <span>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-14 text-center text-white/70 text-[15px] sm:text-base max-w-3xl mx-auto leading-relaxed">
              Les tarifs varient selon la complexité du projet.{" "}
              <span className="text-white font-semibold">
                Contactez-moi pour un devis personnalisé et gratuit
              </span>{" "}
              — je vous réponds sous 24h.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section id="temoignages" className="py-28 px-6 bg-[var(--noir)]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">Ce qu'ils en </span>
              <span className="text-grad-fs">pensent.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-5">
            {temoignages.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="relative bg-[var(--noir-2)] rounded-2xl border border-white/5 p-8 h-full hover:border-white/15 transition-all">
                  <Quote size={42} className="absolute top-5 right-5 text-white/10" fill="currentColor" />
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={15} className="text-[oklch(0.85_0.16_85)]" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-[14.5px] text-white/75 leading-relaxed mb-6">{t.text}</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-11 h-11 rounded-full bg-grad-fs text-white grid place-items-center font-extrabold text-sm">
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-[14px] text-white font-bold">{t.name}</div>
                      <div className="text-[12px] text-white/55">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 bg-[var(--noir-2)] relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <Reveal>
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]">
              <span className="text-white">Travaillons </span>
              <span className="text-grad-fs">ensemble.</span>
            </h2>
            <p className="mt-6 text-center text-white/60 max-w-xl mx-auto text-base">
              Un projet en tête ? Parlons-en — réponse sous 24h garantie.
            </p>
          </Reveal>

          <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10">
            <Reveal>
              <div className="space-y-3">
                {[
                  { icon: Phone, label: "Téléphone / WhatsApp", val: "+226 07 08 89 79" },
                  { icon: Mail, label: "Email", val: "gdkentreprise@gmail.com" },
                  { icon: MapPin, label: "Localisation", val: "Ouagadougou, Burkina Faso" },
                  { icon: Clock, label: "Disponibilité", val: "Lun – Sam · 8h – 20h" },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="flex items-center gap-4 p-4 bg-[var(--noir-3)] rounded-xl border border-white/5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-grad-fs grid place-items-center text-white flex-shrink-0">
                      <c.icon size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] tracking-wider uppercase text-white/55 font-semibold mb-0.5">
                        {c.label}
                      </div>
                      <div className="text-[15px] text-white font-medium">{c.val}</div>
                    </div>
                  </div>
                ))}
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-3 w-full bg-grad-fs text-white px-7 py-4 rounded-xl text-base font-bold transition-transform hover:scale-[1.02]"
                >
                  <WhatsAppIcon size={20} /> Écrire sur WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const msg = `Bonjour GDK PROD,\n\nNom: ${fd.get("name")}\nContact: ${fd.get("contact")}\nService: ${fd.get("service")}\n\nMessage: ${fd.get("message")}`;
                  window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
                }}
                className="space-y-4 bg-[var(--noir-3)] border border-white/5 p-8 rounded-2xl"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field name="name" label="Nom complet" placeholder="Votre nom" required />
                  <Field name="contact" label="Téléphone / Email" placeholder="+226 ou email" required />
                </div>
                <div>
                  <label className="block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold">
                    Service souhaité
                  </label>
                  <select
                    name="service"
                    required
                    className="w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors"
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
                  <label className="block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Décrivez votre projet…"
                    className="w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-grad-fs text-white py-4 rounded-lg text-base font-bold transition-transform hover:scale-[1.01] flex items-center justify-center gap-3"
                >
                  Envoyer le message <ArrowRight size={16} />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[var(--noir)] border-t border-white/5 py-12 text-center px-6">
        <div className="font-display font-extrabold text-2xl tracking-tight">
          <span className="text-grad-fs">GDK PROD</span>
        </div>
        <p className="mt-4 text-[13px] text-white/55">
          © {new Date().getFullYear()} GDK PROD · Tous droits réservés ·{" "}
          <span className="text-white/85">Ouagadougou, Burkina Faso</span>
        </p>
      </footer>

      {/* WhatsApp float */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-[150] w-14 h-14 rounded-full bg-[#25D366] grid place-items-center text-white animate-pulse-wa hover:scale-110 transition-transform"
      >
        <WhatsAppIcon size={28} className="text-white" />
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
      <label className="block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold">
        {label}
      </label>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors"
      />
    </div>
  );
}
