import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const contacts = [
    {
      number: "01",
      title: "EMAIL",
      value: "kevingladson2427@gmail.com",
      description: "Drop me an email anytime.",
      href: "mailto:kevingladson2427@gmail.com",
      icon: <Mail size={32} strokeWidth={2.5} />,
      color: "bg-[#C6F66A]",
      action: "SEND EMAIL",
    },
    {
      number: "02",
      title: "PHONE",
      value: "+91 7019543250",
      description: "Let's discuss something exciting.",
      href: "tel:+917019543250",
      icon: <Phone size={32} strokeWidth={2.5} />,
      color: "bg-[#A78BFA]",
      action: "CALL ME",
    },
    {
      number: "03",
      title: "LINKEDIN",
      value: "Connect with me",
      description: "Let's connect professionally.",
      href: "https://www.linkedin.com/in/kevingladsonk/",
      icon: <FaLinkedin size={32} />,
      color: "bg-white",
      action: "VISIT PROFILE",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#F8F8F5] px-5 py-15 text-black sm:px-8 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-16">
          <span className="mb-4 inline-block border-2 border-black bg-[#C6F66A] px-4 py-2 text-xs font-black uppercase tracking-widest shadow-[3px_3px_0px_#000]">
            GET IN TOUCH
          </span>

          <h2 className="max-w-3xl text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            Let's Build
            <br />
            Something <span className="text-[#8B5CF6]">Together.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm font-medium leading-7 text-gray-600 sm:text-base">
            Have an idea, a project, or an exciting opportunity?
            I'm always open to connecting with people and building
            meaningful digital experiences.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {contacts.map((contact) => (
            <a
              key={contact.number}
              href={contact.href}
              target={
                contact.title === "LINKEDIN" ? "_blank" : undefined
              }
              rel={
                contact.title === "LINKEDIN"
                  ? "noopener noreferrer"
                  : undefined
              }
              className={`group flex flex-col justify-between border-[3px] border-black ${contact.color} p-7 shadow-[7px_7px_0px_#000] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[11px_11px_0px_#000] sm:p-8`}
            >
              <div>
                {/* Card Top */}
                <div className="mb-10 flex items-center justify-between">
                  <span className="border-2 border-black bg-white px-3 py-1 text-sm font-black">
                    {contact.number}
                  </span>

                  <div className="transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110">
                    {contact.icon}
                  </div>
                </div>

                {/* Card Content */}
                <h3 className="mb-3 text-2xl font-black uppercase tracking-tight">
                  {contact.title}
                </h3>

                <p className="mb-2 break-all text-base font-bold">
                  {contact.value}
                </p>

                <p className="text-sm font-medium text-black/60">
                  {contact.description}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-10 flex items-center justify-between border-t-2 border-black pt-5">
                <span className="text-xs font-black uppercase tracking-widest">
                  {contact.action}
                </span>

                <ArrowUpRight
                  size={24}
                  strokeWidth={3}
                  className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 border-[3px] border-black bg-black p-8 text-white shadow-[7px_7px_0px_#A78BFA] sm:p-12">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <span className="mb-3 inline-block text-xs font-black uppercase tracking-widest text-[#C6F66A]">
                OPEN TO OPPORTUNITIES
              </span>

              <h3 className="text-2xl font-black uppercase sm:text-4xl">
                Have Something in Mind?
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-gray-300">
                Let's collaborate, exchange ideas, and create
                something that makes a difference.
              </p>
            </div>

            <a
              href="mailto:your.email@gmail.com"
              className="inline-flex shrink-0 items-center gap-3 border-2 border-black bg-[#C6F66A] px-7 py-4 text-sm font-black uppercase text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_#A78BFA]"
            >
              Let's Talk
              <ArrowUpRight size={20} strokeWidth={3} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}