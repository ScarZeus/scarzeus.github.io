export default function Services() {
  const services = [
    {
      number: "01",
      title: "Backend Development",
      description:
        "Building scalable, secure and high-performance backend systems with robust architecture and clean code.",
      tags: ["Java", "Spring Boot", "REST APIs","Kafka","Redis"],
      color: "bg-[#C6F66A]",
     
    },
    {
      number: "02",
      title: "Fullstack Applications",
      description:
        "Developing complete web applications with seamless frontend experiences and powerful backend functionality.",
      tags: ["Next.js", "Spring Boot", "Fullstack"],
      color: "bg-[#A78BFA]",
      
    },
    {
      number: "03",
      title: "Database Design",
      description:
        "Designing structured, efficient and scalable database architectures that keep applications reliable.",
      tags: ["SQL", "Schema Design", "Optimization"],
      color: "bg-white",
      icon: "🗄️",
    },
    {
      number: "04",
      title: "AI Solutions",
      description:
        "Integrating intelligent AI capabilities into applications to automate workflows and improve user experiences.",
      tags: ["AI Integration", "LLMs", "Automation", "GenAI"],
      color: "bg-[#C6F66A]",
     
    },
    {
      number: "05",
      title: "AI Chatbots",
      description:
        "Creating intelligent conversational assistants that understand users, answer questions and simplify interactions.",
      tags: ["AI Chatbots", "LLM APIs", "RAG"],
      color: "bg-[#A78BFA]",
    
    },
    {
      number: "06",
      title: "API Development",
      description:
        "Building well-structured REST APIs that connect applications, services and data with reliability.",
      tags: ["REST API", "Spring Boot", "Integration"],
      color: "bg-white",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#F8F8F5] px-5 py-20 text-black sm:px-8 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-4 inline-block border-2 border-black bg-[#C6F66A] px-4 py-2 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_#000]">
              WHAT I CAN DO FOR YOU
            </span>

            <h2 className="max-w-2xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              Turning Your Ideas
              <br />
              Into <span className="text-[#8B5CF6]">Reality.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-medium text-justify border-l-[4px] border-[#A78BFA] pl-5 leading-7 text-gray-600 sm:text-base">
            From powerful backend systems to intelligent AI solutions, I
            build digital products that solve real-world problems and create
            meaningful experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className={`group flex flex-col justify-between border-[3px] border-black ${service.color} p-6 shadow-[6px_6px_0px_#000] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] sm:p-8`}
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="border-2 border-black bg-white px-3 py-1 text-sm font-black">
                    {service.number}
                  </span>

                
                </div>

                <h3 className="mb-4 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  {service.title}
                </h3>

                <p className="mb-8 text-sm font-medium leading-7 text-justify hyphens-auto text-black/70">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-black bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-wide sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-[3px] border-black bg-black p-7 text-white shadow-[6px_6px_0px_#A78BFA] sm:flex-row sm:p-10">
          <div>
            <h3 className="text-2xl font-black uppercase sm:text-3xl">
              Have an idea in mind?
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              Let's turn your vision into something extraordinary.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 border-2 border-black bg-[#C6F66A] px-6 py-4 text-sm font-black uppercase text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_#A78BFA]"
          >
            Let's Talk
            <span className="text-xl">↗</span>
          </a>  
        </div>
      </div>
    </section>
  );
}
