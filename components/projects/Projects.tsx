export default function Projects() {
    const projects = [
        {
            number: "01",
            category: "AI / KNOWLEDGE MANAGEMENT",
            title: "AI-Powered RAG System",
            subtitle: "Making organizational knowledge accessible.",
            description:
                "An intelligent knowledge retrieval system that helps businesses turn internal documents into actionable information. Powered by Phi-3 and Retrieval-Augmented Generation (RAG), it delivers context-aware answers while reducing manual information searches.",
            businessValue:
                "Improves information accessibility, reduces repetitive queries, and helps teams make faster, knowledge-driven decisions.",
            technologies: ["Python", "Phi-3", "RAG", "LLMs", "Vector Database"],
            color: "bg-[#C6F66A]",
            type: "AI SOLUTION",
            github: "#",
        },
        {
            number: "02",
            category: "BACKEND / DISTRIBUTED SYSTEMS",
            title: "Bookstore POS System",
            subtitle: "Building smarter retail operations.",
            description:
                "A microservices-based Point of Sale system designed to streamline bookstore operations. Using Apache Kafka for event-driven communication, the system connects independent services to manage sales, inventory, and business transactions efficiently.",
            businessValue:
                "Enables reliable transaction processing, improves inventory visibility, and provides a scalable foundation for growing retail operations.",
            technologies: [
                "Java",
                "Spring Boot",
                "Microservices",
                "Apache Kafka",
                "REST APIs",
            ],
            color: "bg-[#A78BFA]",
            type: "ENTERPRISE SYSTEM",
            github: "#",
        },
        {
            number: "03",
            category: "MACHINE LEARNING / COMPUTER VISION",
            title: "Cattle Breed Detection",
            subtitle: "Bringing intelligence to livestock identification.",
            description:
                "An AI-powered image classification solution using MobileNetV2 to identify cattle breeds from images. Designed to support livestock-related businesses with faster and more consistent breed identification.",
            businessValue:
                "Reduces dependence on manual identification, supports livestock record management, and creates opportunities for smarter agricultural decision-making.",
            technologies: [
                "Python",
                "TensorFlow",
                "MobileNetV2",
                "Deep Learning",
                "Computer Vision",
            ],
            color: "bg-white",
            type: "AI / AGRITECH",
            github: "#",
        },
        {
            number: "04",
            category: "AI / COMPUTER VISION",
            title: "Emotion Recognition System",
            subtitle: "Understanding human emotions through intelligent vision.",
            description:
                "An AI-powered emotion recognition system that analyzes facial expressions from images or video streams using computer vision and deep learning techniques to classify visible facial expressions.",
            businessValue:
                "Can support research into human-computer interaction, interactive applications, and emotion-aware user experiences. Designed as an experimental tool rather than a definitive measure of a person's emotional state.",
            technologies: [
                "Python",
                "TensorFlow",
                "Deep Learning",
                "Computer Vision",
                "CNN"
            ],

            color: "bg-[#A78BFA]",
            type: "AI SOLUTION",
            github: "#",
        },
    ];

    return (
        <section
            id="projects"
            className="bg-[#F8F8F5] px-5 py-15 text-black sm:px-8 lg:px-16 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">

                <div className="mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-2 md:gap-12">

                    {/* Left Content */}
                    <div>
                        <span className="mb-5 inline-block border-2 border-black bg-[#A78BFA] px-4 py-2 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_#000]">
                            MY SELECTED WORK
                        </span>

                        <h2 className="max-w-3xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
                            Ideas Into
                            <br />
                            <span className="text-[#8B5CF6]">Impactful</span> Solutions.
                        </h2>
                    </div>

                    {/* Right Content */}
                    <div className="flex md:justify-end">
                        <p className="max-w-md border-l-[4px] border-[#A78BFA] pl-5 text-sm font-medium text-justify leading-7 text-gray-600 sm:text-base">
                            A collection of projects focused on solving real-world business
                            challenges through intelligent systems, scalable architectures,
                            and practical technology.
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className={`group flex flex-col justify-between border-[3px] border-black ${project.color} p-6 shadow-[7px_7px_0px_#000] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[11px_11px_0px_#000] sm:p-8`}
                        >

                            <div>
                                <div className="mb-8 flex items-center justify-between">
                                    <span className="border-2 border-black bg-white px-3 py-1 text-sm font-black">
                                        PROJECT {project.number}
                                    </span>


                                </div>


                                <span className="mb-3 inline-block text-[10px] font-black uppercase tracking-[0.15em] text-black/60 sm:text-xs">
                                    {project.category}
                                </span>


                                <h3 className="mb-3 text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl">
                                    {project.title}
                                </h3>

                                <p className="mb-5 text-sm font-bold">
                                    {project.subtitle}
                                </p>


                                <p className="mb-6 text-sm font-medium leading-7 text-justify hyphens-auto text-black/70">
                                    {project.description}
                                </p>

                                <div className="mb-8 border-l-[5px] border-black bg-white/70 p-4">
                                    <span className="mb-2 block text-[10px] font-black uppercase tracking-widest">
                                        BUSINESS IMPACT
                                    </span>

                                    <p className="text-sm font-medium leading-6 text-justify hyphens-auto">
                                        {project.businessValue}
                                    </p>
                                </div>
                            </div>


                            <div>
                                <div className="mb-8 flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="border-2 border-black bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-wide sm:text-xs"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>


                                <div className="flex flex-wrap gap-3 border-t-2 border-black pt-5">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 border-2 border-black bg-black px-5 py-3 text-xs font-black uppercase text-white transition-all hover:-translate-y-1 hover:bg-[#8B5CF6]"
                                    >
                                        GitHub
                                        <span className="text-base">↗</span>
                                    </a>

                                    <span className="inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-3 text-xs font-black uppercase">
                                        {project.type}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}
