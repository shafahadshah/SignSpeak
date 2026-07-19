import { Hand, Keyboard, Zap, Globe, Lock, Users, Target, Heart, ArrowRight, Sparkles, ShieldCheck, Cpu, Eye } from "lucide-react";

// ─── BRAND TOKENS ───
const brand = {
  dark: "#0A2E1F",
  mid: "#115E3D",
  bright: "#22C55E",
  light: "#F0FDF4",
  glow: "#22C55E",
  muted: "#6B7280",
};

const features = [
  { icon: Hand, title: "Sign to Text", desc: "Computer vision detects hand landmarks and maps them to text in real-time with 97%+ accuracy.", tint: "bg-green-50 border-green-200/60" },
  { icon: Keyboard, title: "Text to Sign", desc: "Enter any sentence and get a visual breakdown of corresponding sign language gestures.", tint: "bg-emerald-50 border-emerald-200/60" },
  { icon: Zap, title: "Lightning Fast", desc: "Optimized to run in your browser with under 200ms latency. No server round-trips needed.", tint: "bg-lime-50 border-lime-200/60" },
  { icon: Globe, title: "Multi-Language", desc: "Starting with ASL, expanding to BSL, ISL, and more — built for global reach.", tint: "bg-teal-50 border-teal-200/60" },
  { icon: Lock, title: "Private by Design", desc: "No data leaves your device. All processing happens locally. Zero cloud dependency.", tint: "bg-green-50 border-green-200/60" },
  { icon: Eye, title: "Context Aware", desc: "Reads facial expressions and body language to improve translation accuracy.", tint: "bg-emerald-50 border-emerald-200/60" },
];

const teamMembers = [
  {
    name: 'Shafahad Shah',
    role: 'Team Lead & AI Architect',
    bio: "Pioneers the project's technical vision, combining AI models with production-grade architectures.",
    image: '/assets/images/1.jpg',
  },
  {
    name: 'Syed Sahil Shah',
    role: 'ML Engineer',
    bio: 'Shapes the core vision pipeline — training models that understand sign language with human precision.',
    image: '/assets/images/2.png',
  },
  {
    name: 'Danish',
    role: 'Product Designer & Frontend Developer',
    bio: 'Designs intuitive, engaging interfaces with a focus on usability and modern aesthetics.',
    image: '/assets/images/3.png',
  },
];

const stats = [
  { value: "97%", label: "Accuracy" },
  { value: "<200ms", label: "Latency" },
  { value: "500+", label: "Signs" },
  { value: "100%", label: "On-Device" },
];

const steps = [
  { step: "01", title: "Capture", desc: "Webcam frames at 30fps", icon: Eye },
  { step: "02", title: "Detect", desc: "21 hand landmarks extracted", icon: Cpu },
  { step: "03", title: "Classify", desc: "Neural net identifies gesture", icon: Sparkles },
  { step: "04", title: "Translate", desc: "Mapped to text or speech", icon: ArrowRight },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-white text-neutral-900">

      {/* ═══════ NAV ═══════ */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-100">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: brand.dark }}>
              <Hand className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight">SignSpeak</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {["Features", "How it Works", "Team"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} className="text-[13px] text-neutral-500 hover:text-neutral-900 transition-colors font-medium">
                {l}
              </a>
            ))}
          </div>
          <a href="/translator" className="px-4 py-1.5 rounded-full text-[12px] font-semibold text-white transition-colors" style={{ background: brand.dark }}>
            Try free
          </a>
        </div>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section className="relative overflow-hidden">
        {/* Big green blob */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full opacity-[0.07]" style={{ background: `radial-gradient(circle, ${brand.bright}, transparent 70%)` }} />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full opacity-[0.04]" style={{ background: `radial-gradient(circle, ${brand.mid}, transparent 70%)` }} />

        <div className="max-w-6xl mx-auto px-6 pt-24 md:pt-36 pb-20 md:pb-28 relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-8" style={{ background: brand.light, borderColor: `${brand.bright}20` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: brand.bright }} />
            <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: brand.mid }}>About SignSpeak</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.04em] leading-[0.95] mb-7 max-w-4xl">
            Breaking barriers<br />
            <span className="font-light text-neutral-400">with every gesture</span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-xl mb-10 font-light">
            Communication is a right, not a privilege. We're making sign language accessible to everyone — powered by AI, grounded in empathy.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#features" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity" style={{ background: brand.dark }}>
              Explore features
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#team" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-neutral-900 text-sm font-semibold border border-neutral-200 hover:border-neutral-300 hover:shadow-sm transition-all">
              Meet the team
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className="border-y border-neutral-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-9 text-center ${i < stats.length - 1 ? 'border-r border-neutral-100' : ''}`}>
                <div className="text-3xl md:text-4xl font-semibold tracking-tight mb-1" style={{ color: brand.dark }}>{s.value}</div>
                <div className="text-[11px] text-neutral-400 uppercase tracking-[0.15em] font-semibold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ MISSION ═══════ */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Target, title: "Mission", desc: "Bridge the communication gap between deaf and hearing individuals globally.", accent: brand.dark },
              { icon: Heart, title: "Values", desc: "Accessibility, privacy, inclusivity, and simplicity in everything we build.", accent: brand.mid },
              { icon: Users, title: "Community", desc: "Built with input from deaf educators, interpreters, and everyday users.", accent: brand.bright },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl border border-neutral-100 bg-white p-7 hover:shadow-xl hover:shadow-neutral-900/[0.04] hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${card.accent}10` }}
                >
                  <card.icon className="w-5 h-5" style={{ color: card.accent }} />
                </div>
                <h3 className="text-[15px] font-semibold mb-2">{card.title}</h3>
                <p className="text-[13px] text-neutral-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section id="features" className="py-20 md:py-28 px-6" style={{ background: brand.light }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3 block" style={{ color: brand.mid }}>Features</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">What makes us different</h2>
            <p className="text-sm text-neutral-500 max-w-md">Every feature designed with purpose — to make translation feel effortless.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`group flex items-start gap-4 p-5 rounded-2xl border border-neutral-200/60 bg-white hover:shadow-lg hover:shadow-neutral-900/[0.03] hover:-translate-y-0.5 transition-all duration-300 ${i === 0 ? 'md:col-span-2' : ''}`}
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 ${f.tint}`}>
                  <f.icon className="w-5 h-5" style={{ color: brand.dark }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold mb-1">{f.title}</h3>
                  <p className="text-[13px] text-neutral-500 leading-relaxed">{f.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-300 shrink-0 mt-1 group-hover:translate-x-1 group-hover:text-neutral-500 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section id="how-it-works" className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-3 block" style={{ color: brand.mid }}>Process</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">How it works</h2>
            <p className="text-sm text-neutral-500 max-w-md">From camera input to translated text — the journey each frame takes.</p>
          </div>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-7 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px" style={{ background: `linear-gradient(to right, transparent, ${brand.bright}30, transparent)` }} />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {steps.map((s) => (
                <div key={s.step} className="relative text-center group">
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center mx-auto mb-5 group-hover:border-green-300 group-hover:shadow-lg group-hover:shadow-green-500/[0.08] transition-all duration-300">
                    <s.icon className="w-5 h-5 text-neutral-400 group-hover:text-green-600 transition-colors duration-300" />
                  </div>
                  <div className="text-[10px] font-mono text-neutral-300 mb-1.5 tracking-widest">STEP {s.step}</div>
                  <h4 className="text-sm font-semibold mb-1.5">{s.title}</h4>
                  <p className="text-[12px] text-neutral-400 leading-relaxed px-1">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech badges */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
            {["TensorFlow.js", "MediaPipe", "WebGL", "Web Speech API", "WebAssembly"].map((tech) => (
              <span key={tech} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200 text-[11px] font-medium text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: brand.bright }} />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TEAM ═══════ */}
      <section id="team" className="py-24 md:py-32 px-6 relative overflow-hidden" style={{ background: brand.dark }}>
        {/* Decorative glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.08]" style={{ background: `radial-gradient(circle, ${brand.bright}, transparent 70%)` }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.05]" style={{ background: `radial-gradient(circle, ${brand.bright}, transparent 70%)` }} />

        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: brand.bright }}>The Team</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-tight mb-4">
              People behind the<br />movement
            </h2>
            <p className="text-sm text-white/40 max-w-md mx-auto font-light">United by a shared mission to make communication accessible for all.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative w-full max-w-[300px] md:max-w-[320px] rounded-3xl overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl group cursor-default shadow-xl shadow-black/30 border border-white/[0.06]"
              >
                <img
                  className="rounded-3xl w-full h-auto object-cover aspect-[3/4]"
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                />

                {/* Default gradient */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity duration-500"
                  style={{ background: `linear-gradient(to bottom, transparent 30%, ${brand.dark}99 100%)` }}
                />
                {/* Hover gradient — darker */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(to bottom, transparent 20%, rgba(0,0,0,0.85) 100%)` }}
                />

                {/* Content */}
                <div className="absolute bottom-5 left-6 right-6 flex flex-col">
                  <h3 className="text-xl md:text-2xl text-white font-semibold">{member.name}</h3>
                  <p className="text-sm text-white/50 font-light tracking-wide">{member.role}</p>

                  {/* Expandable */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="text-sm text-white/75 pt-3 font-light leading-relaxed">
                        {member.bio}
                      </p>
                      <button
                        className="mt-4 px-6 py-2.5 rounded-full border text-sm text-white/80 w-max hover:bg-white hover:text-neutral-900 hover:border-white transition-all duration-300 cursor-pointer"
                        style={{ borderColor: "rgba(255,255,255,0.5)" }}
                      >
                        See profile
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden px-8 py-16 md:px-16 md:py-20 text-center" style={{ background: brand.light }}>
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-bl-[80px] opacity-60" style={{ background: `${brand.bright}15` }} />
            <div className="absolute bottom-0 left-0 w-32 h-32 rounded-tr-[60px] opacity-40" style={{ background: `${brand.bright}10` }} />

            <div className="relative">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-6 flex items-center justify-center" style={{ background: brand.dark }}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-4 leading-tight" style={{ color: brand.dark }}>
                Ready to break the silence?
              </h2>
              <p className="text-sm md:text-base text-neutral-500 max-w-md mx-auto mb-8 leading-relaxed font-light">
                Join thousands already communicating more freely with SignSpeak.
              </p>
              <a
                href="/translator"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ background: brand.dark }}
              >
                Try SignSpeak free
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-neutral-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: brand.dark }}>
              <Hand className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-[13px] text-neutral-400 font-light">© {new Date().getFullYear()} SignSpeak</span>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a key={link} href="#" className="text-[11px] text-neutral-400 hover:text-neutral-900 transition-colors tracking-widest uppercase font-semibold">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}