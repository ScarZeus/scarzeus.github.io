"use client";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function NavBar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", href: "#home" },
        { name: "Services", href: "#services" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="w-full bg-white border-b-4 border-black relative z-50">

            <div className="flex justify-between items-center px-6 md:px-12 lg:px-20 py-4">

               
                <a href="#home" className="flex items-center gap-2">
                    <div className="bg-[#A78BFA] border-2 border-black px-3 py-2
                        font-black text-2xl shadow-[4px_4px_0px_#000]
                        hover:translate-x-1 hover:translate-y-1
                        hover:shadow-none transition-all">
                        KG
                    </div>

                    <span className="font-black text-xl tracking-tight">
                        Devs<span className="text-[#A78BFA]">.</span>
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-4">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="px-4 py-2 font-bold border-2 border-transparent
                            hover:border-black hover:bg-[#C6F66A]
                            hover:shadow-[3px_3px_0px_#000]
                            transition-all"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="flex items-center gap-2 bg-[#A78BFA]
                        border-2 border-black px-5 py-3 font-black
                        shadow-[4px_4px_0px_#000]
                        hover:translate-x-1 hover:translate-y-1
                        hover:shadow-none transition-all"
                    >
                        LET'S TALK
                        <ArrowUpRight size={18} />
                    </a>
                </nav>


                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden bg-[#C6F66A] border-2 border-black
                    p-2 shadow-[3px_3px_0px_#000]
                    active:translate-x-1 active:translate-y-1
                    active:shadow-none transition-all"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={25} /> : <Menu size={25} />}
                </button>

            </div>

            {isOpen && (
                <nav className="md:hidden border-t-4 border-black bg-white p-6">
                    <div className="flex flex-col gap-4">

                        {links.map((link, index) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="flex justify-between items-center
                                border-2 border-black p-4 font-black text-lg
                                hover:bg-[#A78BFA]
                                shadow-[3px_3px_0px_#000]
                                transition-all"
                            >
                                <span>0{index + 1}. {link.name}</span>
                                <ArrowUpRight size={20} />
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="bg-[#C6F66A] border-2 border-black
                            p-4 text-center font-black text-lg
                            shadow-[4px_4px_0px_#000]"
                        >
                            LET'S TALK →
                        </a>

                    </div>
                </nav>
            )}

        </header>
    );
}
