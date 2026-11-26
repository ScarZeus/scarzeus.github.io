import Image from "next/image";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-[calc(100svh-80px)] bg-[#FAF9F6] px-5 sm:px-8 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-10 grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] lg:grid-cols-[1.2fr_0.8fr] items-center gap-10 md:gap-8 lg:gap-12"
        >

            <div className="w-full max-w-2xl mx-auto md:mx-0 text-center md:text-left">


                <p className="inline-block text-[11px] sm:text-sm font-bold tracking-widest uppercase mb-5 sm:mb-6 bg-[#A78BFA] border-2 border-black px-3 sm:px-4 py-2 shadow-[3px_3px_0px_#000] sm:shadow-[4px_4px_0px_#000]">
                    Software Developer
                </p>


                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.08] tracking-tight text-black">
                    Got a Problem?
                    <span className="block text-[#A78BFA] [text-shadow:2px_2px_0px_#000] mt-2">
                        Let's Build the Solution.
                    </span>
                </h1>


                <p className="text-gray-700 text-base sm:text-lg mt-5 sm:mt-6 leading-relaxed font-medium max-w-xl mx-auto md:mx-0">
                    I help businesses solve real-world problems with custom
                    websites, powerful web applications, and smart software
                    solutions designed to save time, simplify work, and drive growth.
                </p>

            
                <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 sm:gap-5 mt-7 sm:mt-8">

                    <a
                        href="#contact"
                        className="w-full sm:w-auto text-center bg-[#A78BFA] text-black border-2 border-black px-6 sm:px-7 py-3 font-bold shadow-[5px_5px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-200"
                    >
                        Let's Solve Your Problem →
                    </a>

                    <a
                        href="#projects"
                        className="w-full sm:w-auto text-center bg-white text-black border-2 border-black px-6 sm:px-7 py-3 font-bold shadow-[5px_5px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-200"
                    >
                        View My Work
                    </a>

                </div>
            </div>

          
            <div className="relative w-[220px] sm:w-[270px] md:w-full max-w-[340px] mx-auto md:ml-auto bg-[#FDE047] border-[3px] border-black p-3 shadow-[8px_8px_0px_#000] rotate-2 hover:rotate-0 transition-transform duration-300">

    {/* Wanted Header */}
    <div className="text-center border-b-[3px] border-black pb-2 mb-3">
        <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-widest">
            Wanted!
        </h2>
        <p className="text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase">
            Most Wanted Developer
        </p>
    </div>

    {/* Profile Image */}
    <div className="border-[3px] border-black">
        <Image
            src="/profile.png"
            alt="Kevin Gladson - Software Developer"
            width={400}
            height={480}
            className="w-full h-auto object-cover grayscale"
            priority
        />
    </div>

 
    <div className="text-center mt-3">
        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Kevin Gladson K
        </h3>

        <p className="text-xs font-bold uppercase tracking-widest mt-1">
            Software Developer
        </p>
    </div>

    {/* Bottom Text */}
    <div className="border-t-[3px] border-black mt-3 pt-2 text-center">
        <p className="text-xs font-black uppercase">
            Reward: Great Ideas & Solutions
        </p>
    </div>

</div>

        </section>
    );
}
