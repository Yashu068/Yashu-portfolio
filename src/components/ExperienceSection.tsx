import FadeIn from './FadeIn';

const EXPERIENCE = [
  {
    number: '01',
    role: 'Software Developer',
    company: 'Sarv.com',
    period: 'April 2025 - Present · Jaipur, Rajasthan',
    bullets: [
      'Leading backend development for Deepenrich (B2B data enrichment platform) using Node.js, Express.js, Docker, and Kubernetes.',
      'Designing, building, and deploying scalable microservices end-to-end for production-grade data enrichment workflows.',
      'Optimizing API performance and system reliability across high-traffic microservices infrastructure.'
    ]
  },
  {
    number: '02',
    role: 'Software Developer Intern',
    company: 'Sarv.com',
    period: 'Nov 2024 - March 2025 · Jaipur, Rajasthan',
    bullets: [
      'Designed, built, and deployed scalable Node.js microservices using Docker and Kubernetes for production data workflows.',
      'Implemented Elasticsearch and Kibana for real-time search indexing and analytics across the naam.ai data pipeline.',
      'Developed a Google Drive Clone focusing on API design and system architecture as an internal reference implementation.'
    ]
  },
  {
    number: '03',
    role: 'Web Developer Intern',
    company: 'Zucol Solutions',
    period: 'Nov 2025 · Jaipur, Rajasthan',
    bullets: [
      'Worked on production-grade industrial software for a premium product-based company.',
      'Conducted robust Quality Assurance (QA) and end-to-end testing on active industry applications: BTRoomer and BTHawk.',
      'Developed and optimized responsive frontend interfaces and components for BTHawk software.'
    ]
  },
  {
    number: '04',
    role: 'Web Development Intern',
    company: 'CodTech IT Solutions',
    period: 'July 2024 - Aug 2024 · Remote',
    bullets: [
      'Improved UI performance by 45% on real client projects using HTML, CSS, JavaScript, Node.js, and React.js.',
      'Completed all deliverables 20% ahead of schedule through Agile collaboration and proactive task ownership.',
      'Communicated technical updates to stakeholders, ensuring alignment and timely delivery throughout the project lifecycle.'
    ]
  }
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#D7E2EA] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {EXPERIENCE.map((exp, i) => (
          <FadeIn key={exp.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(215, 226, 234, 0.15)',
                ...(i === EXPERIENCE.length - 1
                  ? { borderBottom: '1px solid rgba(215, 226, 234, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#D7E2EA] leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {exp.number}
              </div>

              <div className="group flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <div className="flex flex-col gap-1">
                  <h3
                    className="font-medium uppercase text-[#D7E2EA] leading-tight"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {exp.role}
                  </h3>
                  <span className="text-sm font-semibold uppercase tracking-widest text-[#D7E2EA]/80">
                    {exp.company}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-2">
                  {exp.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="font-light leading-relaxed text-[#D7E2EA]/70 hover:text-[#D7E2EA] transition-colors"
                      style={{
                        fontSize: 'clamp(0.85rem, 1.5vw, 1.15rem)',
                      }}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
