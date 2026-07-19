// components/TeamSection.jsx
import { Geist } from 'next/font/google';

const geist = Geist({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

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

export default function TeamSection() {
  return (
    <section
      className={`${geist.className} flex flex-col items-center justify-center gap-8 py-24 px-6 md:px-16 lg:px-24 xl:px-32 w-full min-h-screen bg-gradient-to-b from-indigo-50/30 via-white to-white`}
    >
      {/* Heading (badge removed) */}
      <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 max-w-3xl text-center leading-tight tracking-tight">
        Meet the expert driving<br className="hidden md:block" /> creativity and innovation
      </h2>

      {/* Cards container */}
      <div className="flex flex-wrap items-center justify-center gap-6 mt-4">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="relative w-full max-w-[280px] rounded-3xl overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group cursor-default shadow-xl shadow-gray-900/5 border border-white/10"
          >
            <img
              className="rounded-3xl w-full h-auto"
              src={member.image}
              alt={member.name}
            />

            {/* Default gradient (lighter, subtle) */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#951a20]/50 to-[#03005E] pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity duration-500"></div>
            {/* Hover gradient (darker, more dramatic) */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/80 to-[#03005E] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Content overlay */}
            <div className="absolute bottom-5 left-6 right-6 flex flex-col">
              <h3 className="text-2xl text-white font-medium">{member.name}</h3>
              <p className="text-sm text-white/70 font-light tracking-wide">{member.role}</p>

              {/* Expandable bio + button */}
              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                <div className="overflow-hidden">
                  <p className="text-sm text-white/90 pt-3 font-light leading-relaxed">
                    {member.bio}
                  </p>
                  <button className="mt-4 px-6 py-2.5 rounded-full border border-white/80 text-sm text-white/90 w-max hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer">
                    See profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}