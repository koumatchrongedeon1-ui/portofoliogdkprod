import { r as reactExports, V as jsxRuntimeExports } from "./server-bCrGwg0o.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const __iconNode$f = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$f);
const __iconNode$e = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$e);
const __iconNode$d = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$d);
const __iconNode$c = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
];
const Clock = createLucideIcon("clock", __iconNode$c);
const __iconNode$b = [
  ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
  ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
  ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
];
const CodeXml = createLucideIcon("code-xml", __iconNode$b);
const __iconNode$a = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$a);
const __iconNode$9 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$9);
const __iconNode$8 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$8);
const __iconNode$7 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$7);
const __iconNode$6 = [
  [
    "path",
    {
      d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
      key: "q8bfy3"
    }
  ],
  ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14", key: "1853fq" }],
  ["path", { d: "M8 6v8", key: "15ugcq" }]
];
const Megaphone = createLucideIcon("megaphone", __iconNode$6);
const __iconNode$5 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
];
const Quote = createLucideIcon("quote", __iconNode$3);
const __iconNode$2 = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function Reveal({ children, className = "", delay = 0 }) {
  const ref = reactExports.useRef(null);
  const [visible, setVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref, className: `reveal ${visible ? "is-visible" : ""} ${className}`, children });
}
function Lightbox({ images, index, onClose, onPrev, onNext }) {
  reactExports.useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose, onPrev, onNext]);
  if (index === null) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-[300] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8",
      onClick: onClose,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: onClose,
            className: "absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-[var(--or)] hover:text-[var(--noir)] text-white grid place-items-center transition-all",
            "aria-label": "Fermer",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 22 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: (e) => {
              e.stopPropagation();
              onPrev();
            },
            className: "absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[var(--or)] hover:text-[var(--noir)] text-white grid place-items-center transition-all",
            "aria-label": "Précédent",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 26 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            onClick: (e) => {
              e.stopPropagation();
              onNext();
            },
            className: "absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[var(--or)] hover:text-[var(--noir)] text-white grid place-items-center transition-all",
            "aria-label": "Suivant",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 26 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: images[index],
            alt: `Réalisation ${index + 1}`,
            className: "max-w-full max-h-[88vh] object-contain shadow-2xl",
            onClick: (e) => e.stopPropagation()
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] uppercase text-white/70", children: [
          index + 1,
          " / ",
          images.length
        ] })
      ]
    }
  );
}
const WA_NUMBER = "22607088979";
const WA_BASE = `https://wa.me/${WA_NUMBER}`;
const WA_LINK = `${WA_BASE}?text=Bonjour%20je%20viens%20depuis%20votre%20portfolio`;
function buildWhatsAppLink(message) {
  return `${WA_BASE}?text=${encodeURIComponent(message)}`;
}
function WhatsAppIcon({
  size = 22,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: size, height: size, viewBox: "0 0 32 32", fill: "currentColor", className, "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.11 17.46c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01a1 1 0 0 0-.73.34c-.25.27-.95.93-.95 2.27 0 1.34.97 2.63 1.11 2.81.14.18 1.91 2.92 4.63 4.09.65.28 1.15.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.29.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32zM16.04 5.33c-5.9 0-10.71 4.81-10.71 10.71 0 1.89.49 3.74 1.43 5.36L5.33 26.67l5.42-1.42a10.7 10.7 0 0 0 5.29 1.36h.01c5.9 0 10.71-4.81 10.71-10.71 0-2.86-1.11-5.55-3.13-7.57a10.62 10.62 0 0 0-7.59-3.14zm0 19.61h-.01a8.9 8.9 0 0 1-4.53-1.24l-.32-.19-3.21.84.86-3.13-.21-.33a8.86 8.86 0 0 1-1.36-4.74c0-4.91 4-8.91 8.92-8.91 2.38 0 4.62.93 6.3 2.61 1.68 1.69 2.61 3.92 2.61 6.3 0 4.91-4 8.91-8.91 8.91z" }) });
}
const portfolioImages = Array.from({
  length: 17
}, (_, i) => {
  const n = String(i + 2).padStart(2, "0");
  return `/portfolio/p${n}.jpg`;
});
const services = [{
  icon: Palette,
  name: "Création de logo",
  desc: "Identité visuelle unique et mémorable, conçue pour représenter votre marque avec impact."
}, {
  icon: Megaphone,
  name: "Affiche publicitaire",
  desc: "Affiches événementielles ou commerciales avec un message visuel fort et percutant."
}, {
  icon: CreditCard,
  name: "Carte de visite",
  desc: "Design professionnel qui reflète votre identité et donne envie de vous contacter."
}, {
  icon: Image,
  name: "Bannière réseaux sociaux",
  desc: "Visuels optimisés pour Facebook, Instagram, LinkedIn — adaptés à chaque format."
}, {
  icon: CodeXml,
  name: "Développement web",
  desc: "Sites vitrines et portfolios modernes, rapides et responsive."
}, {
  icon: Smartphone,
  name: "Application mobile",
  desc: "Design UI/UX et développement d'applications intuitives et performantes."
}];
const tarifs = [{
  serv: "Design",
  name: "Logo",
  feats: ["Conception créative unique", "Fichiers HD (PNG, PDF, SVG)", "2 révisions incluses", "Délai : 2 à 5 jours"]
}, {
  serv: "Pack",
  name: "Identité complète",
  featured: true,
  feats: ["Logo + Carte de visite", "Bannière réseaux sociaux", "Charte graphique", "Fichiers sources inclus", "3 révisions incluses"]
}, {
  serv: "Design",
  name: "Affiche / Flyer",
  feats: ["Format personnalisé", "Prêt à l'impression", "Livraison sous 24h–48h", "1 révision incluse"]
}, {
  serv: "Digital",
  name: "Site web",
  feats: ["Site vitrine ou portfolio", "Design responsive mobile", "Optimisé et rapide", "Délai : 1 à 2 semaines"]
}];
const temoignages = [{
  initials: "JT",
  name: "Jean Tougman",
  role: "Responsable de la Chorale Anglaise du TE",
  text: "GDK PROD a réalisé notre identité visuelle en un temps record. Résultat professionnel, moderne et parfaitement adapté à notre image. Je recommande vivement !"
}, {
  initials: "NE",
  name: "Mme. NEBOUA Edvige",
  role: "Chef d'entreprise — FENGIE HOUSE",
  text: "Nos affiches ont eu un grand impact lors de nos événements. Gédéon sait capter l'essence d'un projet et le traduire en visuel percutant. Travail très soigné !"
}, {
  initials: "SK",
  name: "S. Konaté",
  role: "Gérant de startup, BF",
  text: "Notre site web est exactement ce que nous voulions : élégant, rapide et fonctionnel. GDK PROD maîtrise autant le design que le code. Très satisfait !"
}];
const navLinks = [{
  id: "accueil",
  label: "Accueil"
}, {
  id: "apropos",
  label: "À propos"
}, {
  id: "services",
  label: "Services"
}, {
  id: "portfolio",
  label: "Portfolio"
}, {
  id: "tarifs",
  label: "Tarifs"
}, {
  id: "temoignages",
  label: "Avis"
}, {
  id: "contact",
  label: "Contact"
}];
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
function Index() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [lightbox, setLightbox] = reactExports.useState(null);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--noir)] text-[var(--blanc)] overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: `fixed top-0 inset-x-0 z-[200] transition-all duration-300 border-b ${scrolled ? "bg-[var(--noir)]/95 backdrop-blur-xl border-white/10 py-3" : "bg-[var(--noir)]/70 backdrop-blur-md border-white/5 py-4"}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => scrollTo("accueil"), className: "flex items-center gap-3 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full grid place-items-center font-display font-extrabold text-white text-[12px] tracking-tight bg-grad-fs", children: "GDK" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden sm:block font-display font-extrabold text-white text-[15px] tracking-tight", children: [
            "GDK ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "PROD" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-5 xl:gap-8 mx-auto overflow-x-auto whitespace-nowrap max-w-full py-1", children: navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => scrollTo(l.id), className: "px-2 py-2 text-[10px] sm:text-[11px] lg:text-[12px] tracking-[0.08em] sm:tracking-[0.14em] lg:tracking-[0.22em] uppercase font-extrabold text-white/82 hover:text-[oklch(0.76_0.18_55)] transition-colors", children: l.label }) }, l.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: WA_LINK, target: "_blank", rel: "noopener noreferrer", className: "hidden sm:inline-flex items-center gap-2 border-2 border-[oklch(0.85_0.16_85)] text-[oklch(0.85_0.16_85)] hover:bg-[oklch(0.85_0.16_85)] hover:text-[var(--noir)] px-5 py-2.5 rounded-sm text-[11px] tracking-[0.22em] uppercase font-extrabold transition-all", children: "Me contacter" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hidden text-white p-2", onClick: () => setMenuOpen((v) => !v), "aria-label": "Menu", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-6 flex flex-col gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-0.5 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-0.5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `h-0.5 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}` })
        ] }) })
      ] }),
      menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden bg-[var(--noir-2)] border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "px-6 py-4 flex flex-col gap-1", children: navLinks.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        setMenuOpen(false);
        scrollTo(l.id);
      }, className: "w-full text-left py-3 text-[12px] tracking-[0.22em] uppercase font-bold text-white/85", children: l.label }) }, l.id)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "accueil", className: "relative min-h-screen flex flex-col items-center justify-center text-center px-5 pt-32 pb-20 bg-grad-page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.6rem,9vw,8rem)] max-w-[1400px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-white", children: "Designer graphique," }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-grad-fs", children: "je donne vie à vos idées." })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-10 max-w-2xl text-lg sm:text-xl text-white/65 leading-relaxed font-medium", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold", children: "GDK PROD" }),
        " — Studio de design graphique, développement web et formation à Ouagadougou. Logos, identités, affiches, sites web et accompagnement sur mesure."
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 350, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 inline-flex items-center gap-3 bg-[var(--noir-2)] border border-white/10 rounded-full pl-2 pr-6 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex w-3 h-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-[oklch(0.75_0.2_145)] animate-pulse-dot" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full w-3 h-3 bg-[oklch(0.75_0.2_145)]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-white/85", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60", children: "Déjà" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs font-bold", children: "50+" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60", children: "clients accompagnés par" }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: "GDK PROD" }),
          " !"
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 500, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 w-full bg-white/95 py-6 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => scrollTo("contact"), className: "bg-[var(--noir)] hover:bg-black text-white px-12 py-4 rounded-md text-base font-bold transition-all", children: "Obtenir un devis gratuit" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-20 w-full marquee-mask overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6 animate-marquee w-max", children: [...portfolioImages, ...portfolioImages].map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative shrink-0 w-[200px] sm:w-[260px] h-[140px] sm:h-[180px] rounded-xl overflow-hidden border border-white/10 bg-[var(--noir-2)] group", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", className: "w-full h-full object-cover blur-[1px] opacity-80 group-hover:blur-0 group-hover:opacity-100 transition-all duration-500" }) }, `${src}-${i}`)) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "apropos", className: "py-28 px-6 bg-[var(--noir)] relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "À propos " }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "de moi." })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 grid md:grid-cols-[minmax(0,380px)_1fr] gap-16 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-4 bg-grad-fs blur-2xl opacity-30 rounded-3xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative rounded-2xl overflow-hidden border border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/moi.png", alt: "KOUMATCHRON Gédéon Kossi", className: "w-full h-auto block" }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 150, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 text-white/75 leading-relaxed text-[16px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Je suis ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: "KOUMATCHRON Gédéon Kossi" }),
            ", designer graphique basé à Ouagadougou, Burkina Faso. Depuis 2022, je mets ma créativité au service des entreprises, des associations, des artistes et des particuliers qui souhaitent se démarquer visuellement."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            "Étudiant en",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: "Licence Informatique — option Systèmes d'Information et Réseaux" }),
            ", je combine la rigueur technique à la sensibilité artistique pour livrer des créations à la fois belles et stratégiques."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Polyvalent et attentif aux besoins de chaque client, j'adapte mon style à votre univers : identités de marque, affiches, supports digitaux et bien plus encore." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-6 pt-6", children: [{
            n: "3+",
            l: "Ans d'exp."
          }, {
            n: "50+",
            l: "Projets"
          }, {
            n: "100%",
            l: "Satisfaction"
          }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-3xl sm:text-4xl text-grad-fs leading-none", children: s.n }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-xs text-white/60 font-medium", children: s.l })
          ] }, s.l)) })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "services", className: "py-28 px-6 bg-[var(--noir-2)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Mes " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "services." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-white/60 max-w-xl mx-auto text-base", children: "Des solutions créatives complètes pour donner vie à votre vision." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: services.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 70, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative bg-[var(--noir-3)] hover:bg-[oklch(0.22_0.015_260)] p-8 rounded-2xl border border-white/5 hover:border-white/15 h-full transition-all duration-300", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-grad-fs grid place-items-center mb-6 group-hover:scale-110 transition-transform", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 22, className: "text-white", strokeWidth: 2.2 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl mb-3 text-white", children: s.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] text-white/65 leading-relaxed", children: s.desc })
      ] }) }, s.name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "portfolio", className: "py-28 px-6 bg-[var(--noir)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Mes " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "réalisations." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-white/60 max-w-xl mx-auto text-base", children: "Une sélection de créations récentes. Cliquez sur une image pour la voir en grand." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5", children: portfolioImages.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i % 8 * 50, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setLightbox(i), className: "group block w-full aspect-[3/4] bg-[var(--noir-2)] rounded-xl border border-white/5 hover:border-white/20 overflow-hidden relative transition-all", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: `Réalisation ${i + 1}`, loading: "lazy", className: "w-full h-full object-contain p-2 group-hover:scale-[1.04] transition-transform duration-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[var(--noir)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-white", children: "Voir le projet →" }) })
      ] }) }, src)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "tarifs", className: "py-28 px-6 bg-[var(--noir-2)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Mes " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "tarifs." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-white/60 max-w-xl mx-auto text-base", children: "Des formules adaptées à chaque besoin et chaque budget." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: tarifs.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 70, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative h-full p-8 rounded-2xl transition-all duration-300 ${t.featured ? "bg-grad-fs text-[var(--noir)]" : "bg-[var(--noir-3)] border border-white/5 hover:border-white/15"}`, children: [
        t.featured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 right-6 bg-white text-[var(--noir)] text-[10px] tracking-wider uppercase font-extrabold px-3 py-1 rounded-full", children: "Populaire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `text-[10px] tracking-[0.25em] uppercase mb-3 font-bold ${t.featured ? "text-[var(--noir)]/70" : "text-white/50"}`, children: t.serv }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: `font-display font-extrabold text-2xl ${t.featured ? "text-[var(--noir)]" : "text-white"}`, children: t.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-[13px] pb-4 mt-3 mb-4 border-b font-semibold ${t.featured ? "text-[var(--noir)]/80 border-[var(--noir)]/20" : "text-white/70 border-white/10"}`, children: "Devis gratuit sous 24h" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: t.feats.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `text-[13.5px] flex gap-2 leading-relaxed ${t.featured ? "text-[var(--noir)]/85" : "text-white/65"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "✓" }),
          f
        ] }, f)) })
      ] }) }, t.name)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-14 text-center text-white/70 text-[15px] sm:text-base max-w-3xl mx-auto leading-relaxed", children: [
        "Les tarifs varient selon la complexité du projet.",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold", children: "Contactez-moi pour un devis personnalisé et gratuit" }),
        " ",
        "— je vous réponds sous 24h."
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "temoignages", className: "py-28 px-6 bg-[var(--noir)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Ce qu'ils en " }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "pensent." })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid md:grid-cols-3 gap-5", children: temoignages.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: i * 100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-[var(--noir-2)] rounded-2xl border border-white/5 p-8 h-full hover:border-white/15 transition-all", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { size: 42, className: "absolute top-5 right-5 text-white/10", fill: "currentColor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-5", children: Array.from({
          length: 5
        }).map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 15, className: "text-[oklch(0.85_0.16_85)]", fill: "currentColor" }, k)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14.5px] text-white/75 leading-relaxed mb-6", children: t.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-4 border-t border-white/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full bg-grad-fs text-white grid place-items-center font-extrabold text-sm", children: t.initials }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[14px] text-white font-bold", children: t.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] text-white/55", children: t.role })
          ] })
        ] })
      ] }) }, t.name)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "py-28 px-6 bg-[var(--noir-2)] relative overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Reveal, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-center text-[clamp(2.4rem,6vw,5rem)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Travaillons " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "ensemble." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-center text-white/60 max-w-xl mx-auto text-base", children: "Un projet en tête ? Parlons-en — réponse sous 24h garantie." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          [{
            icon: Phone,
            label: "Téléphone / WhatsApp",
            val: "+226 07 08 89 79"
          }, {
            icon: Mail,
            label: "Email",
            val: "gdkentreprise@gmail.com"
          }, {
            icon: MapPin,
            label: "Localisation",
            val: "Ouagadougou, Burkina Faso"
          }, {
            icon: Clock,
            label: "Disponibilité",
            val: "Lun – Sam · 8h – 20h"
          }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 p-4 bg-[var(--noir-3)] rounded-xl border border-white/5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-grad-fs grid place-items-center text-white flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] tracking-wider uppercase text-white/55 font-semibold mb-0.5", children: c.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[15px] text-white font-medium", children: c.val })
            ] })
          ] }, c.label)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: WA_LINK, target: "_blank", rel: "noopener noreferrer", className: "mt-3 inline-flex items-center justify-center gap-3 w-full bg-grad-fs text-white px-7 py-4 rounded-xl text-base font-bold transition-transform hover:scale-[1.02]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, { size: 20 }),
            " Écrire sur WhatsApp"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Reveal, { delay: 120, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const msg = `Bonjour GDK PROD,

Nom: ${fd.get("name")}
Contact: ${fd.get("contact")}
Service: ${fd.get("service")}

Message: ${fd.get("message")}`;
          window.open(buildWhatsAppLink(msg), "_blank", "noopener,noreferrer");
        }, className: "space-y-4 bg-[var(--noir-3)] border border-white/5 p-8 rounded-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "name", label: "Nom complet", placeholder: "Votre nom", required: true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { name: "contact", label: "Téléphone / Email", placeholder: "+226 ou email", required: true })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold", children: "Service souhaité" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "service", required: true, className: "w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Choisir un service —" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Création de logo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Affiche publicitaire" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Carte de visite" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Bannière réseaux sociaux" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Identité de marque" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Site web" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Application mobile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Autre" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold", children: "Message" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", rows: 5, required: true, placeholder: "Décrivez votre projet…", className: "w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors resize-none" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "w-full bg-grad-fs text-white py-4 rounded-lg text-base font-bold transition-transform hover:scale-[1.01] flex items-center justify-center gap-3", children: [
            "Envoyer le message ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ] })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-[var(--noir)] border-t border-white/5 py-12 text-center px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-2xl tracking-tight", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-grad-fs", children: "GDK PROD" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-[13px] text-white/55", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " GDK PROD · Tous droits réservés ·",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/85", children: "Ouagadougou, Burkina Faso" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: WA_LINK, target: "_blank", rel: "noopener noreferrer", "aria-label": "WhatsApp", className: "fixed bottom-6 right-6 z-[150] w-14 h-14 rounded-full bg-[#25D366] grid place-items-center text-white animate-pulse-wa hover:scale-110 transition-transform", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, { size: 28, className: "text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbox, { images: portfolioImages, index: lightbox, onClose: () => setLightbox(null), onPrev: () => setLightbox((v) => v === null ? null : (v - 1 + portfolioImages.length) % portfolioImages.length), onNext: () => setLightbox((v) => v === null ? null : (v + 1) % portfolioImages.length) })
  ] });
}
function Field({
  name,
  label,
  placeholder,
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "block text-[11px] tracking-wider uppercase text-white/55 mb-2 font-semibold", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name, placeholder, required, className: "w-full bg-[var(--noir)] border border-white/10 focus:border-[var(--cyan)] outline-none text-white px-4 py-3.5 rounded-lg text-[14px] transition-colors" })
  ] });
}
export {
  Index as component
};
