import FadeIn from './FadeIn';


const SERVICES = [
  {
    number: '01',
    title: 'Generative AI & Agentic Systems',
    description:
      'Designing and building advanced AI-powered systems using LangGraph, LangChain, and Multi-Agent Orchestration — like autonomous developer agents and self-debugging pipelines.',
  },
  {
    number: '02',
    title: 'Retrieval-Augmented Generation (RAG)',
    description:
      'Architecting intelligent, high-precision document chat and retrieval systems with semantic search, vector databases (ChromaDB, PGVector), MMR re-ranking, and minimized hallucinations.',
  },
  {
    number: '03',
    title: 'Scalable Backend Microservices',
    description:
      'Developing production-grade REST and WebSocket APIs using Node.js, Express, FastAPI, and Flask — optimized for high throughput, caching, and background job queues.',
  },
  {
    number: '04',
    title: 'Cloud, Containers & Orchestration',
    description:
      'Packing applications securely into Docker containers and orchestrating them on Kubernetes clusters with robust CI/CD, Elasticsearch logging, and Prometheus monitoring.',
  },
  {
    number: '05',
    title: 'Full-Stack AI Integration',
    description:
      'Seamlessly connecting complex machine learning backends with beautiful, modern frontend interfaces in React.js and highly responsive interactive dashboards.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-16 sm:mb-20 md:mb-28 leading-none"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.15)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.15)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-3 sm:gap-4 md:gap-5 pt-2 sm:pt-3 md:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-light leading-relaxed text-[#0C0C0C] max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.6,
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
