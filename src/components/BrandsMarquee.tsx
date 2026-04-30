const logos = [
    <img key="1" src="/logo-alan-wells.png" alt="Alan Wells" className="h-16 md:h-20 w-auto object-contain shrink-0" />,
    <img key="2" src="/logo-cafe-jeri.png" alt="Café Jeri" className="h-24 md:h-32 w-auto object-contain shrink-0" />,
    <img key="3" src="/logo-bloomberg.png" alt="Bloomberg Philanthropies" className="h-10 md:h-14 w-auto object-contain shrink-0" />,
    <img key="4" src="/logo-coimbra.png" alt="Coimbra Academy" className="h-16 md:h-20 w-auto object-contain shrink-0" />,
    <img key="5" src="/logo-coreau.png" alt="Prefeitura de Coreaú" className="h-12 md:h-16 w-auto object-contain shrink-0 -translate-y-2" />,
    <img key="6" src="/logo-sobral.png" alt="Prefeitura de Sobral" className="h-10 md:h-14 w-auto object-contain shrink-0" />,
];

export default function BrandsMarquee() {
    return (
        <section 
            className="py-16 bg-[#0b0b0b] overflow-hidden relative" 
            id="parceiros"
            style={{
                backgroundImage: 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 10px)'
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 relative z-10">
                <div className="flex items-center justify-center gap-4 md:gap-6">
                    <div className="h-[1px] w-12 md:w-32 bg-gradient-to-l from-[#FF5722] to-transparent opacity-80"></div>
                    <h3 className="text-xs md:text-sm font-barlow-condensed font-bold text-center text-[#FF5722] tracking-[0.3em] uppercase whitespace-nowrap">
                        PARCEIROS & CLIENTES
                    </h3>
                    <div className="h-[1px] w-12 md:w-32 bg-gradient-to-r from-[#FF5722] to-transparent opacity-80"></div>
                </div>
            </div>
            
            <div className="relative flex w-full bg-black/60 py-10 shadow-inner">
                {/* Gradient Masks for smooth fade on edges */}
                <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 z-10 bg-gradient-to-r from-[#0b0b0b] to-transparent pointer-events-none"></div>
                <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 z-10 bg-gradient-to-l from-[#0b0b0b] to-transparent pointer-events-none"></div>

                <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] items-center">
                    {/* Double the array for seamless infinite scroll */}
                    {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
                        <div key={i} className="flex-none w-56 md:w-64 flex items-center justify-center relative grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-300 px-8">
                            {logo}
                            {/* Linha separadora vertical no lado direito */}
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-16 w-[1px] bg-gradient-to-b from-transparent via-[#FF5722]/30 to-transparent"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
