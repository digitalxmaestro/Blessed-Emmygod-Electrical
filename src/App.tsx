import { useEffect, useState } from 'react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specs: string[];
  image: string;
  badge?: string;
}

interface Capability {
  icon: string;
  title: string;
  description: string;
}

interface Stat {
  value: string;
  label: string;
}

interface FAQItem {
  q: string;
  a: string;
}

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: 'grid-distribution',
    name: 'Grid Distribution Systems',
    category: 'Switchgear & Panels',
    description: 'Heavy-duty circuit breakers, switchgears, and main panel assemblies engineered to absorb industrial grid variations safely.',
    specs: ['Air & vacuum circuit breakers', 'LV/MV distribution panels', 'Busbar trunking systems', 'IP54–IP65 rated enclosures'],
    image: 'https://images.pexels.com/photos/18468536/pexels-photo-18468536.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
    badge: 'Core Range',
  },
  {
    id: 'armored-cabling',
    name: 'Armored & High-Voltage Cabling',
    category: 'Copper & Aluminum Conductors',
    description: 'High-voltage structural copper and aluminum wiring built to IEC and NIS standards for durability, thermal resistance, and safety.',
    specs: ['Single/multi-core copper (4mm²–400mm²)', 'XLPE/SWA/PVC armored cables', 'Aluminum conductors up to 630mm²', 'Nigerian standard compliant'],
    image: 'https://images.pexels.com/photos/236089/pexels-photo-236089.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
    badge: 'Certified',
  },
  {
    id: 'conduit-installation',
    name: 'Conduit & Cable Management',
    category: 'Raceways & Trunking',
    description: 'Galvanized steel conduits, PVC trunking, and cable trays engineered for structural installations and cable protection.',
    specs: ['Rigid & flexible conduits', 'Galvanized cable trays', 'PVC trunking & accessories', 'Fire-rated raceways'],
    image: 'https://images.pexels.com/photos/30762645/pexels-photo-30762645.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
  },
  {
    id: 'transformers',
    name: 'Transformers & Step-Down Units',
    category: 'Power Conversion',
    description: 'Distribution and isolation transformers for commercial facilities, with step-down units built for Nigerian grid conditions.',
    specs: ['Oil-immersed (50–2500 kVA)', 'Dry-type transformers', 'Step-down 33kV/0.415kV', 'Automatic voltage regulators'],
    image: 'https://images.pexels.com/photos/36137497/pexels-photo-36137497.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
    badge: 'Industrial',
  },
  {
    id: 'safety-automation',
    name: 'Safety & Protection Devices',
    category: 'RCDs, Fuses & Surge Protection',
    description: 'Residual current devices, surge protectors, and industrial fuses that safeguard infrastructure from faults and transient overvoltages.',
    specs: ['RCCBs & RCBOs (30mA–300mA)', 'Type 1/2 surge arrestors', 'HRC fuse links', 'Earth leakage relays'],
    image: 'https://images.pexels.com/photos/27844418/pexels-photo-27844418.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
  },
  {
    id: 'project-supply',
    name: 'Project Supply & Logistics',
    category: 'Procurement & Bulk Delivery',
    description: 'Optimized logistics and flexible bulk pricing pipelines tailored for site foreman procurement and contractor bill-of-materials.',
    specs: ['BOM fulfillment within 72hrs', 'Site delivery across the South-East', 'Volume-tiered contractor pricing', 'Credit terms for verified firms'],
    image: 'https://images.pexels.com/photos/21812146/pexels-photo-21812146.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop',
    badge: 'B2B',
  },
];

const CAPABILITIES: Capability[] = [
  {
    icon: 'shield',
    title: 'Certified Quality',
    description: 'Every product line meets IEC, NIS, and SON standards. We stock only from verified manufacturers with full traceability.',
  },
  {
    icon: 'truck',
    title: 'Rapid BOM Fulfillment',
    description: 'Submit your bill of engineering materials and receive a consolidated quote within 48 hours, with site delivery across the South-East.',
  },
  {
    icon: 'layers',
    title: 'Volume Pricing',
    description: 'Tiered contractor pricing scales with your project size — from single-phase residential to three-phase industrial installations.',
  },
  {
    icon: 'headset',
    title: 'Technical Advisory',
    description: 'Our supply desk includes certified electrical engineers who advise on specification, load calculation, and compliance.',
  },
];

const STATS: Stat[] = [
  { value: '15+', label: 'Years in commercial supply' },
  { value: '2,400+', label: 'Projects supplied' },
  { value: '72hrs', label: 'BOM turnaround' },
  { value: '100%', label: 'Standards-compliant stock' },
];

const FAQS: FAQItem[] = [
  {
    q: 'Do you supply to individual contractors or only large firms?',
    a: 'We supply to everyone — from independent electricians and site foremen to large engineering firms. Our pricing tiers scale with order volume, and we offer credit terms for verified corporate clients.',
  },
  {
    q: 'How do I submit a Bill of Engineering Materials (BOM)?',
    a: 'Send your BOM via WhatsApp or call our supply desk. You can also use the inquiry form on this page. We return a consolidated quote with availability and delivery timeline within 48 hours.',
  },
  {
    q: 'What geographical area do you deliver to?',
    a: 'Our facility is in Obosi, Onitsha. We deliver across Anambra and the broader South-East region. For large industrial orders, we coordinate logistics to project sites nationwide.',
  },
  {
    q: 'Are your cables and equipment standards-compliant?',
    a: 'Yes. All copper cabling, switchgear, and distribution units meet IEC, Nigerian Industrial Standard (NIS), and SON requirements. We provide certification documentation on request.',
  },
  {
    q: 'Can you help with specification and load calculation?',
    a: 'Our supply desk includes certified electrical engineers who advise on conductor sizing, panel specification, and regulatory compliance at no additional cost for verified orders.',
  },
];

const BRANDS = ['Schneider Electric', 'ABB', 'Legrand', 'Nexans', 'Cutix', 'Cutix Cables', 'Hager', 'Siemens'];

// --- Hooks ---
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

// --- Icons (inline SVG) ---
function Icon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    truck: (
      <>
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-1" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </>
    ),
    layers: (
      <>
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 12.5-8.58 3.91a2 2 0 0 1-1.66 0L2 12.5" />
        <path d="m22 17.5-8.58 3.91a2 2 0 0 1-1.66 0L2 17.5" />
      </>
    ),
    headset: (
      <>
        <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
        <path d="M21 16a2 2 0 0 1-2 2h-1v-6h3v4zM3 16a2 2 0 0 0 2 2h1v-6H3v4z" />
        <path d="M21 14v3a4 4 0 0 1-4 4h-5" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    whatsapp: (
      <path d="M17.6 6.32A7.85 7.85 0 0 0 12 4a7.94 7.94 0 0 0-6.8 12l-1.1 4 4.1-1.08A7.93 7.93 0 0 0 12 20a8 8 0 0 0 5.6-13.68zM12 18.5a6.4 6.4 0 0 1-3.3-.9l-.24-.14-2.4.63.64-2.34-.16-.24a6.45 6.45 0 1 1 5.46 3z M15.6 13.5c-.24-.12-1.5-.74-1.74-.82s-.4-.12-.57.12-.66.82-.8.98-.3.18-.54.06a7.7 7.7 0 0 1-2.28-1.4 8.5 8.5 0 0 1-1.58-1.96c-.16-.28 0-.42.12-.56s.24-.3.36-.45a1.6 1.6 0 0 0 .24-.4.44.44 0 0 0 0-.42c0-.12-.57-1.38-.78-1.88s-.42-.42-.57-.42h-.5a.9.9 0 0 0-.66.3A2.7 2.7 0 0 0 4 9.5a4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.6c.57.24 1 .4 1.35.5a3.3 3.3 0 0 0 1.5.1 2.5 2.5 0 0 0 1.6-1.15 2 2 0 0 0 .14-1.15c-.05-.1-.2-.16-.44-.28z" />
    ),
    mapPin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    check: <path d="M20 6 9 17l-5-5" />,
    arrowRight: (
      <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    zap: (
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    ),
    bolt: (
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    ),
    cable: (
      <>
        <path d="M4 9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2" />
        <path d="M20 9a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-2" />
        <path d="M4 15a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2" />
        <path d="M20 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
        <path d="M9 5h6M9 19h6" />
      </>
    ),
    gauge: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
    factory: (
      <>
        <path d="M2 20a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3a3 3 0 0 1 3 3v8a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3z" />
        <path d="M9 20v-8h6v8" />
      </>
    ),
    building: (
      <>
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    x: (
      <>
        <path d="M18 6 6 18M6 6l12 12" />
      </>
    ),
    star: (
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    ),
    quote: (
      <>
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-.5 2-2 2s-1 .5-1 1v1c0 .5.5 1 1 1z" />
        <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 .5.5 1 1 1z" />
      </>
    ),
  };
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

// --- Components ---

function Navbar() {
  const scrolled = useScrolled(40);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Process', href: '#process' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-iron-900/95 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between h-18 py-4">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-ember-500 to-ember-700 flex items-center justify-center shadow-lg shadow-ember-600/30 transition-transform group-hover:scale-105">
            <Icon name="bolt" className="w-6 h-6 text-white" />
            <div className="absolute inset-0 rounded-xl bg-ember-400/0 group-hover:bg-ember-400/20 transition-colors" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-base tracking-tight">
              BLESSED <span className="text-ember-500">EMMYGOD</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-iron-400 font-medium">
              Electrical Merchandise Ltd
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-iron-300 hover:text-white transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-ember-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+2348035551234"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white border border-white/10 hover:bg-white/5 transition-all"
          >
            <Icon name="phone" className="w-4 h-4 text-ember-400" />
            0803 555 1234
          </a>
          <a
            href="#inquiry"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-ember-600 hover:bg-ember-500 transition-all shadow-lg shadow-ember-600/25 hover:shadow-ember-500/40 hover:-translate-y-0.5"
          >
            Request Quote
            <Icon name="arrowRight" className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          <Icon name={mobileOpen ? 'x' : 'menu'} className="w-7 h-7" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-iron-900/98 backdrop-blur-xl border-t border-white/5 px-5 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-iron-300 hover:text-white font-medium py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+2348035551234"
            className="flex items-center gap-2 text-white font-semibold py-2"
          >
            <Icon name="phone" className="w-4 h-4 text-ember-400" />
            0803 555 1234
          </a>
          <a
            href="#inquiry"
            onClick={() => setMobileOpen(false)}
            className="text-center bg-ember-600 text-white font-bold py-3 rounded-lg"
          >
            Request Quote
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-iron-900">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/18468536/pexels-photo-18468536.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="High-voltage electrical substation infrastructure"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-iron-950 via-iron-900/95 to-iron-900/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-iron-950 via-transparent to-iron-950/60" />
      </div>

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow accents */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-ember-600/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-copper-500/10 rounded-full blur-[120px] animate-pulse-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-28 pb-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ember-500" />
            </span>
            <span className="text-xs font-medium text-iron-200 tracking-wide uppercase">
              Anambra's Industrial Electrical Supply Chain
            </span>
          </div>

          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight mb-6 animate-fade-up">
            Heavy-Duty
            <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-ember-400 via-ember-500 to-copper-400 bg-clip-text text-transparent">
                Electrical Infrastructure
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="12"
                viewBox="0 0 400 12"
                fill="none"
              >
                <path
                  d="M2 9C100 3 300 3 398 9"
                  stroke="url(#underline-grad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="underline-grad" x1="0" y1="0" x2="400" y2="0">
                    <stop stopColor="#FB7185" />
                    <stop offset="1" stopColor="#E6AC5E" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <br />
            Supply, Delivered.
          </h1>

          <p className="text-lg lg:text-xl text-iron-300 max-w-2xl leading-relaxed mb-10 animate-fade-up [animation-delay:150ms] opacity-0">
            The definitive commercial supply chain in Anambra for high-gauge copper cables,
            armored conduit installations, and main grid distribution units — serving contractors,
            engineers, and industrial projects across the South-East.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:300ms] opacity-0">
            <a
              href="#inquiry"
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-ember-600 hover:bg-ember-500 text-white font-bold text-base shadow-2xl shadow-ember-600/30 hover:shadow-ember-500/50 transition-all hover:-translate-y-1"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              Submit Bill of Materials
              <Icon name="arrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+2348035551234"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base backdrop-blur-sm transition-all hover:-translate-y-1"
            >
              <Icon name="phone" className="w-5 h-5 text-ember-400" />
              Call Supply Desk
            </a>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 animate-fade-up [animation-delay:500ms] opacity-0">
            {STATS.map((stat, i) => (
              <div key={i} className="border-l-2 border-ember-600/40 pl-4">
                <div className="font-display font-bold text-2xl lg:text-3xl text-white">
                  {stat.value}
                </div>
                <div className="text-xs lg:text-sm text-iron-400 mt-1 leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-iron-500">
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-iron-500 to-transparent" />
      </div>
    </section>
  );
}

function BrandMarquee() {
  return (
    <section className="bg-iron-950 border-y border-white/5 py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 mb-6">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-iron-500 font-medium">
          Authorized supply partners & certified brands
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee gap-16 whitespace-nowrap">
          {[...BRANDS, ...BRANDS].map((brand, i) => (
            <span
              key={i}
              className="font-display font-bold text-2xl text-iron-600 hover:text-iron-300 transition-colors cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="py-24 lg:py-32 bg-iron-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-16 reveal">
          <span className="text-sm font-bold text-ember-600 uppercase tracking-[0.15em]">
            Why Contractors Choose Us
          </span>
          <h2 className="font-display font-bold text-iron-900 text-3xl lg:text-5xl mt-3 mb-5 tracking-tight">
            Built for the scale of industrial procurement.
          </h2>
          <p className="text-lg text-iron-600 leading-relaxed">
            We don't just sell electrical parts. We operate a supply pipeline engineered for
            contractors who can't afford delays, substandard materials, or guesswork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((cap, i) => (
            <div
              key={i}
              className="reveal group bg-white rounded-2xl p-7 border border-iron-200/70 hover:border-ember-300 hover:shadow-2xl hover:shadow-ember-600/5 transition-all duration-500 hover:-translate-y-1.5"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-iron-900 to-iron-800 flex items-center justify-center mb-5 group-hover:from-ember-600 group-hover:to-ember-700 transition-all duration-500 shadow-lg">
                <Icon name={cap.icon} className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-iron-900 text-xl mb-3">
                {cap.title}
              </h3>
              <p className="text-iron-600 leading-relaxed text-[15px]">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="reveal group relative bg-white rounded-2xl overflow-hidden border border-iron-200/70 hover:border-ember-300 transition-all duration-500 hover:shadow-2xl hover:shadow-ember-600/10 hover:-translate-y-1"
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-iron-950/80 via-iron-950/20 to-transparent" />
        {product.badge && (
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-ember-600 text-white text-xs font-bold uppercase tracking-wide shadow-lg">
            {product.badge}
          </div>
        )}
        <div className="absolute bottom-4 left-4">
          <span className="text-xs font-semibold text-white/90 uppercase tracking-wider bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-iron-900 text-xl mb-3 group-hover:text-ember-700 transition-colors">
          {product.name}
        </h3>
        <p className="text-iron-600 text-[15px] leading-relaxed mb-5">
          {product.description}
        </p>
        <ul className="space-y-2.5">
          {product.specs.map((spec, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-iron-700">
              <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-ember-100 flex items-center justify-center">
                <Icon name="check" className="w-3 h-3 text-ember-600" />
              </span>
              {spec}
            </li>
          ))}
        </ul>
      </div>

      {/* Hover accent bar */}
      <div
        className={`h-1 bg-gradient-to-r from-ember-500 to-copper-400 transition-all duration-500 ${
          hovered ? 'w-full' : 'w-0'
        }`}
      />
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="py-24 lg:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 reveal">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-ember-600 uppercase tracking-[0.15em]">
              Certified Industrial Merchandise
            </span>
            <h2 className="font-display font-bold text-iron-900 text-3xl lg:text-5xl mt-3 tracking-tight">
              Six supply lines. One standard.
            </h2>
          </div>
          <p className="text-iron-600 lg:max-w-md text-[15px] leading-relaxed">
            Every product category is stocked to fulfill contractor bills of engineering materials
            without substitution or delay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    {
      num: '01',
      title: 'Submit Your BOM',
      description: 'Send your bill of engineering materials via WhatsApp, phone, or the inquiry form. Include specifications, quantities, and delivery location.',
      icon: 'whatsapp',
    },
    {
      num: '02',
      title: 'Receive Consolidated Quote',
      description: 'Our supply desk returns a line-item quote with availability, pricing tiers, and estimated delivery within 48 hours.',
      icon: 'factory',
    },
    {
      num: '03',
      title: 'Confirm & Schedule',
      description: 'Approve the quote, arrange payment or credit terms, and we schedule packing and logistics to your project site.',
      icon: 'truck',
    },
    {
      num: '04',
      title: 'Delivery & Support',
      description: 'Materials arrive on-site with documentation. Our engineers remain available for specification and installation advisory.',
      icon: 'headset',
    },
  ];

  return (
    <section id="process" className="py-24 lg:py-32 bg-iron-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-ember-600/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-copper-500/5 rounded-full blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-16 reveal">
          <span className="text-sm font-bold text-ember-500 uppercase tracking-[0.15em]">
            The Supply Process
          </span>
          <h2 className="font-display font-bold text-white text-3xl lg:text-5xl mt-3 mb-5 tracking-tight">
            From bill of materials to site delivery.
          </h2>
          <p className="text-lg text-iron-400 leading-relaxed">
            A procurement pipeline designed for engineering professionals who need reliability
            more than promises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="reveal relative" style={{ transitionDelay: `${i * 100}ms` }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-px bg-gradient-to-r from-ember-600/40 to-transparent" />
              )}
              <div className="relative bg-iron-800/50 backdrop-blur-sm rounded-2xl p-7 border border-white/5 hover:border-ember-500/30 transition-all duration-500 hover:-translate-y-1.5 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ember-500 to-ember-700 flex items-center justify-center shadow-lg shadow-ember-600/20">
                    <Icon name={step.icon} className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-display font-bold text-4xl text-white/10">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-3">
                  {step.title}
                </h3>
                <p className="text-iron-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote:
        'We sourced the entire electrical bill for a 32-unit housing development from Blessed Emmygod. Every line item was delivered on spec, on time. That reliability is rare in this market.',
      author: 'Engr. Chidi Okafor',
      role: 'Principal Contractor, Okafor & Associates Construction',
    },
    {
      quote:
        'Their supply desk actually understands engineering. They flagged a conductor sizing issue in our BOM before we ordered — saved us from a costly rework.',
      author: 'Engr. Ngozi Eze',
      role: 'Electrical Engineer, Eze Consulting Engineers',
    },
    {
      quote:
        'For our factory expansion in Nnewi, we needed armored cabling and switchgear on a tight timeline. They fulfilled the full bill within 72 hours. No substitutions, no excuses.',
      author: 'Emeka Nwosu',
      role: 'Facilities Manager, Nwosu Industries Ltd',
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-iron-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <span className="text-sm font-bold text-ember-600 uppercase tracking-[0.15em]">
            Field Testimony
          </span>
          <h2 className="font-display font-bold text-iron-900 text-3xl lg:text-5xl mt-3 tracking-tight">
            Trusted by the engineers who build the South-East.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="reveal group bg-white rounded-2xl p-8 border border-iron-200/70 hover:border-ember-300 hover:shadow-2xl hover:shadow-ember-600/5 transition-all duration-500"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Icon name="quote" className="w-10 h-10 text-ember-200 group-hover:text-ember-300 transition-colors mb-5" />
              <p className="text-iron-700 leading-relaxed mb-7 text-[15px]">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-iron-100">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-iron-800 to-iron-900 flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0">
                  {t.author.split(' ').slice(-1)[0].charAt(0)}
                </div>
                <div>
                  <div className="font-display font-bold text-iron-900 text-sm">
                    {t.author}
                  </div>
                  <div className="text-xs text-iron-500 mt-0.5">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InquiryForm() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    projectType: 'Industrial',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Hello Blessed Emmygod Electrical,%0A%0AName: ${form.name}%0ACompany: ${form.company}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProject Type: ${form.projectType}%0A%0AInquiry:%0A${form.message}`;
    window.open(`https://wa.me/2348035551234?text=${whatsappMsg}`, '_blank');
    setSubmitted(true);
  };

  const projectTypes = ['Industrial', 'Commercial', 'Residential', 'Infrastructure', 'Other'];

  return (
    <section id="inquiry" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Info */}
          <div className="reveal">
            <span className="text-sm font-bold text-ember-600 uppercase tracking-[0.15em]">
              Start Your Supply Request
            </span>
            <h2 className="font-display font-bold text-iron-900 text-3xl lg:text-5xl mt-3 mb-6 tracking-tight">
              Submit your bill of materials.
            </h2>
            <p className="text-lg text-iron-600 leading-relaxed mb-10">
              Share your project requirements and our supply desk will return a consolidated quote
              within 48 hours. For urgent procurement, call us directly.
            </p>

            <div className="space-y-6">
              <a href="tel:+2348035551234" className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-ember-100 group-hover:bg-ember-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Icon name="phone" className="w-6 h-6 text-ember-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-iron-500 uppercase tracking-wide font-medium mb-1">Call Supply Desk</div>
                  <div className="font-display font-bold text-iron-900 text-lg group-hover:text-ember-600 transition-colors">
                    0803 555 1234
                  </div>
                </div>
              </a>

              <a href="https://wa.me/2348035551234" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 group-hover:bg-emerald-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Icon name="whatsapp" className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-iron-500 uppercase tracking-wide font-medium mb-1">WhatsApp</div>
                  <div className="font-display font-bold text-iron-900 text-lg group-hover:text-emerald-600 transition-colors">
                    Chat with us directly
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-iron-100 flex items-center justify-center flex-shrink-0">
                  <Icon name="mapPin" className="w-6 h-6 text-iron-700" />
                </div>
                <div>
                  <div className="text-xs text-iron-500 uppercase tracking-wide font-medium mb-1">Facility Address</div>
                  <div className="font-display font-bold text-iron-900 text-lg leading-snug">
                    Electrical Dealers International Market
                  </div>
                  <div className="text-iron-600 text-sm mt-1">
                    Obosi 434242, Onitsha, Anambra State
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-iron-100 flex items-center justify-center flex-shrink-0">
                  <Icon name="clock" className="w-6 h-6 text-iron-700" />
                </div>
                <div>
                  <div className="text-xs text-iron-500 uppercase tracking-wide font-medium mb-1">Business Hours</div>
                  <div className="font-display font-bold text-iron-900 text-base">
                    Mon – Sat: 8:30 AM – 5:00 PM
                  </div>
                  <div className="text-iron-500 text-sm mt-0.5">Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal">
            <div className="bg-iron-900 rounded-3xl p-8 lg:p-10 shadow-2xl shadow-iron-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-ember-600/10 rounded-full blur-[100px]" />

              {submitted ? (
                <div className="relative text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                    <Icon name="check" className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="font-display font-bold text-white text-2xl mb-3">
                    Inquiry Submitted
                  </h3>
                  <p className="text-iron-400 mb-8 leading-relaxed">
                    Your request has been forwarded to our supply desk via WhatsApp. We'll respond
                    with a consolidated quote within 48 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-ember-400 hover:text-ember-300 font-semibold text-sm"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <h3 className="font-display font-bold text-white text-2xl mb-2">
                    Request a Quote
                  </h3>
                  <p className="text-iron-400 text-sm mb-6">
                    Fill in your project details. We'll route this directly to our supply desk.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-iron-500 focus:outline-none focus:border-ember-500 focus:bg-white/10 transition-all"
                        placeholder="Engr. John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                        Company / Firm
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-iron-500 focus:outline-none focus:border-ember-500 focus:bg-white/10 transition-all"
                        placeholder="Doe Engineering Ltd"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                        Phone *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-iron-500 focus:outline-none focus:border-ember-500 focus:bg-white/10 transition-all"
                        placeholder="0803 XXX XXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-iron-500 focus:outline-none focus:border-ember-500 focus:bg-white/10 transition-all"
                        placeholder="john@firm.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                      Project Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, projectType: type })}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            form.projectType === type
                              ? 'bg-ember-600 text-white border border-ember-500'
                              : 'bg-white/5 text-iron-300 border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-iron-400 uppercase tracking-wide mb-2">
                      Project Details / BOM Summary *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-iron-500 focus:outline-none focus:border-ember-500 focus:bg-white/10 transition-all resize-none"
                      placeholder="Describe your project requirements, materials needed, quantities, delivery location..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-ember-600 hover:bg-ember-500 text-white font-bold text-base shadow-lg shadow-ember-600/30 transition-all hover:-translate-y-0.5"
                  >
                    <Icon name="whatsapp" className="w-5 h-5" />
                    Send via WhatsApp
                  </button>
                  <p className="text-center text-xs text-iron-500">
                    Your inquiry opens a pre-filled WhatsApp message to our supply desk.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-iron-50">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-sm font-bold text-ember-600 uppercase tracking-[0.15em]">
            Frequently Asked
          </span>
          <h2 className="font-display font-bold text-iron-900 text-3xl lg:text-5xl mt-3 tracking-tight">
            Questions from the field.
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="reveal bg-white rounded-2xl border border-iron-200/70 overflow-hidden transition-all duration-300 hover:border-ember-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-display font-bold text-iron-900 text-lg">
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === i
                      ? 'bg-ember-600 text-white rotate-45'
                      : 'bg-iron-100 text-iron-700'
                  }`}
                >
                  <Icon name="plus" className="w-5 h-5" />
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-400 ${
                  openIndex === i ? 'max-h-60' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-iron-600 leading-relaxed text-[15px]">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 bg-iron-950 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/236089/pexels-photo-236089.jpeg?auto=compress&cs=tinysrgb&w=1920&h=600&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-iron-950 via-iron-950/95 to-iron-950/70" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ember-600/10 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center reveal">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-ember-500 to-ember-700 shadow-2xl shadow-ember-600/30 mb-8">
          <Icon name="bolt" className="w-8 h-8 text-white" />
        </div>
        <h2 className="font-display font-bold text-white text-3xl lg:text-5xl mb-6 tracking-tight leading-tight">
          Ready to power your next project?
        </h2>
        <p className="text-lg text-iron-400 leading-relaxed mb-10 max-w-2xl mx-auto">
          Whether it's a single-phase residential installation or a three-phase industrial
          expansion, our supply desk is standing by.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#inquiry"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-ember-600 hover:bg-ember-500 text-white font-bold text-base shadow-2xl shadow-ember-600/30 transition-all hover:-translate-y-1"
          >
            Submit Bill of Materials
            <Icon name="arrowRight" className="w-5 h-5" />
          </a>
          <a
            href="tel:+2348035551234"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-base backdrop-blur-sm transition-all hover:-translate-y-1"
          >
            <Icon name="phone" className="w-5 h-5 text-ember-400" />
            0803 555 1234
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-iron-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ember-500 to-ember-700 flex items-center justify-center">
                <Icon name="bolt" className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-white text-sm tracking-tight">
                  BLESSED <span className="text-ember-500">EMMYGOD</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.18em] text-iron-500 font-medium">
                  Electrical Merchandise Ltd
                </span>
              </div>
            </div>
            <p className="text-iron-400 text-sm leading-relaxed max-w-md mb-6">
              The definitive commercial electrical supply chain in Anambra. Serving contractors,
              engineers, and industrial projects across the South-East with certified, standards-compliant
              electrical infrastructure materials.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/2348035551234"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-emerald-600 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Icon name="whatsapp" className="w-5 h-5 text-iron-300" />
              </a>
              <a
                href="tel:+2348035551234"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-ember-600 flex items-center justify-center transition-colors"
                aria-label="Call"
              >
                <Icon name="phone" className="w-5 h-5 text-iron-300" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide mb-5">
              Supply Lines
            </h4>
            <ul className="space-y-3 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href="#products" className="text-iron-400 hover:text-ember-400 transition-colors">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-iron-400">
              <li className="flex items-start gap-2.5">
                <Icon name="mapPin" className="w-4 h-4 text-ember-500 mt-0.5 flex-shrink-0" />
                <span>Electrical Dealers International Market, Obosi 434242, Onitsha, Anambra State</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="phone" className="w-4 h-4 text-ember-500 flex-shrink-0" />
                <a href="tel:+2348035551234" className="hover:text-white transition-colors">
                  0803 555 1234
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="w-4 h-4 text-ember-500 mt-0.5 flex-shrink-0" />
                <span>Mon – Sat: 8:30 AM – 5:00 PM<br />Sunday: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-iron-500 text-sm">
            &copy; 2026 Blessed Emmygod Electrical Merchandise Ltd. All rights reserved.
          </p>
          <p className="text-iron-600 text-xs">
            Onitsha, Anambra State, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/2348035551234"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center shadow-2xl shadow-emerald-500/40 transition-all hover:scale-110 group"
      aria-label="WhatsApp"
    >
      <Icon name="whatsapp" className="w-7 h-7 text-white" />
      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20 group-hover:opacity-0 transition-opacity" />
    </a>
  );
}

// --- Main App ---
function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-iron-700">
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <Capabilities />
        <Products />
        <Process />
        <Testimonials />
        <InquiryForm />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;

