import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const images = Array.from({ length: 10 }, (_, i) => `/IMG-${i + 1}.jpeg`);

const SportsProject: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <section id="frx" className="relative w-full bg-[#111213] overflow-hidden">
            {/* O flex-col atua no mobile (criando o empilhamento). No lg, volta a ser block para preservar as posições absolutas */}
            <div className="relative w-full max-w-[1920px] mx-auto flex flex-col lg:block py-16 lg:py-0 gap-8 min-h-screen lg:min-h-0">

                {/* ---------------- BACKGROUNDS ---------------- */}
                {/* Background para Desktop: dita a proporção/altura da seção para manter a compatibilidade com posições absolutas */}
                <div className="hidden lg:block w-full h-auto relative z-0">
                    <img
                        src="/background-frx.jpeg"
                        alt="Projeto FRX Fotografia Esportiva"
                        className="w-full h-auto opacity-15 mix-blend-lighten"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111213] via-[#111213]/60 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#111213] via-transparent to-[#111213]"></div>
                </div>

                {/* Background para Mobile: cover para moldura dos grafismos sem amassar */}
                <div className="absolute inset-0 z-0 lg:hidden">
                    <img
                        src="/background-frx.jpeg"
                        alt="Background Mobile Fundo"
                        className="w-full h-full object-cover object-center opacity-10 mix-blend-lighten"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#111213] via-[#111213]/80 to-[#111213]"></div>
                </div>

                {/* ---------------- 1. CONTEÚDO ESQUERDA (Títulos e Textos) ---------------- */}
                <div className="
                        relative lg:absolute z-20 
                        flex flex-col items-center lg:items-start justify-center
                        w-full lg:w-[45%] xl:w-[50%]
                        px-4 lg:px-0
                        lg:top-[50%] lg:-translate-y-1/2 lg:left-[12%]
                        order-1 lg:order-none
                ">
                    {/* Linha laranja + FOTOGRAFIA ESPORTIVA DE ELITE */}
                    <div className="flex items-center gap-4 mb-4 lg:mb-6">
                        <div className="w-8 sm:w-12 h-[2px] bg-[#ec3e13]"></div>
                        <span className="text-[#ec3e13] font-barlow-condensed font-bold text-xs sm:text-sm tracking-[0.2em] uppercase">
                            O Fotógrafo RX - Fotografia Esportiva
                        </span>
                    </div>

                    {/* Título Principal */}
                    <h2 className="
                        text-center lg:text-left text-white 
                        text-4xl sm:text-5xl lg:text-[4.5rem] xl:text-[5.5rem] 
                        font-bebas font-normal tracking-[0.02em] leading-[1] uppercase 
                        [text-shadow:0_10px_30px_rgba(0,0,0,0.9)] 
                        mb-6 lg:mb-8 whitespace-nowrap
                    ">
                        <div>CAPTURANDO</div>
                        <div className="flex justify-center lg:justify-start gap-3 lg:gap-4 my-1 lg:my-2">
                            <span className="text-transparent [-webkit-text-stroke:1.5px_#ec3e13] lg:[-webkit-text-stroke:2px_#ec3e13]">INSTANTE</span>
                            <span>DECISIVO</span>
                        </div>
                    </h2>

                    {/* Texto Base */}
                    <p className="text-[#A0A0A0] text-base sm:text-lg lg:text-xl font-barlow font-medium tracking-normal leading-snug text-center lg:text-left mb-8 max-w-lg">
                        O momento exato da ação, onde <br className="hidden lg:block" />
                        os elementos se encontram, vira <span className="text-white font-bold">memória,</span> <br className="hidden lg:block" />
                        quando a decisão se torna <span className="text-white font-bold"> certeza. </span>
                    </p>
                    {/* Botão de Explorar */}
                    <a
                        href="https://www.instagram.com/ofotograforx/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            group flex items-center justify-center 
                            border border-white/20 bg-transparent
                            rounded-tl-[1.5rem] rounded-br-[1.5rem]
                            px-8 py-4 lg:px-10 lg:py-5
                            text-white font-barlow-condensed font-bold text-sm lg:text-base tracking-[0.2em] uppercase
                            transition-all duration-300 hover:bg-white/10 hover:border-white/40
                        "
                    >
                        EXPLORAR PORTFÓLIO
                        <ArrowRight size={20} className="ml-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>

                    {/* Estatísticas */}
                    <div className="flex items-center justify-center lg:justify-start gap-6 lg:gap-10 mt-10 lg:mt-12">
                        <div className="flex flex-col">
                            <span className="text-4xl lg:text-5xl font-bebas font-normal text-white flex items-baseline">
                                3<span className="text-[#ec3e13] text-2xl lg:text-3xl ml-1 font-sans">k</span>
                            </span>
                            <span className="text-[#A0A0A0] text-[0.65rem] lg:text-xs font-barlow-condensed font-bold tracking-[0.2em] uppercase mt-1">
                                Atletas Fotografados
                            </span>
                        </div>

                        <div className="w-[1px] h-10 bg-white/10"></div>

                        <div className="flex flex-col">
                            <span className="text-4xl lg:text-5xl font-bebas font-normal text-white flex items-baseline">
                                8<span className="text-[#ec3e13] text-2xl lg:text-3xl ml-1 font-sans">+</span>
                            </span>
                            <span className="text-[#A0A0A0] text-[0.65rem] lg:text-xs font-barlow-condensed font-bold tracking-[0.2em] uppercase mt-1">
                                Anos de Experiência
                            </span>
                        </div>
                    </div>
                </div>

                {/* ---------------- 2. GALERIA (Carrossel) ---------------- */}
                <div
                    className="
                        relative lg:absolute z-10 
                        w-[90%] mx-auto lg:mx-0 
                        lg:w-[32.5%] lg:h-[61%] 
                        rounded-2xl lg:rounded-[2.5%] overflow-hidden shadow-2xl
                        order-2 lg:order-none
                        lg:top-[19.5%] lg:right-[7.8%]
                        group aspect-square lg:aspect-auto
                    "
                >
                    {images.map((src, index) => (
                        <img
                            key={src}
                            src={src}
                            alt={`Galeria Fotografia Esportiva ${index + 1}`}
                            className={`absolute inset-0 w-full h-full object-cover rounded-2xl lg:rounded-[2.5%] transition-all duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
                                }`}
                        />
                    ))}

                    {/* Controles */}
                    <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/60 hover:scale-110"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/40 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/60 hover:scale-110"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Indicadores */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-white w-6' : 'bg-white/50 w-1.5 hover:bg-white/80'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* A parte do botão e texto base do mobile foi incorporada ao título acima */}
            </div>
        </section>
    );
};

export default SportsProject;
