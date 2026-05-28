import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        category: 'Documentário Institucional',
        title: 'JOVENS PELO CLIMA 2025',
        image: '/jovens-pelo-clima.jpg'
    },
    {
        category: 'Material Empresarial',
        title: 'VULKAN STRENGTH',
        image: '/material-empresarial.jpg'
    },
    {
        category: 'Produção de Conteúdo',
        title: 'NUTRICIONISTA, AYMI LINHARES',
        image: '/aymi-linhares.jpg'
    },
    {
        category: 'Fotografia Esportiva',
        title: 'SEROOCLUB',
        image: '/fotografia-esportiva.jpg'
    },
    {
        category: 'Fotografia Corporativa',
        title: 'ABERTURA CÂMARA DE VEREADORES DE COREAÚ 2026',
        image: '/camara-coreau.jpg'
    },
    {
        category: 'Eventos',
        title: 'VIRADA DE ANO CAFÉ JERI',
        image: '/virada-cafe-jeri.png'
    }
];

export default function Portfolio() {
    const sectionRef = useRef<HTMLElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        gsap.fromTo(cardsRef.current.filter(Boolean),
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1, scale: 1,
                duration: 1.4, stagger: 0.18, ease: 'power2.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                    toggleActions: 'play none none none',
                },
            }
        );
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = scrollRef.current.clientWidth * 0.75;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section ref={sectionRef} className="py-24 bg-gunmetal-950 text-white" id="portfolio">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-sm font-barlow-condensed font-bold text-tomato-500 tracking-widest uppercase mb-3">Portfólio</h2>
                        <h3 className="text-4xl md:text-6xl font-bebas font-normal tracking-wide uppercase">Projetos Recentes</h3>
                    </div>
                    <p className="text-platinum-300 font-barlow font-normal max-w-sm">
                        Explore alguns dos trabalhos que ganharam forma através das nossas lentes.
                    </p>
                </div>

                <div className="relative">
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {projects.map((project, idx) => (
                            <div
                                key={idx}
                                ref={(el) => { cardsRef.current[idx] = el; }}
                                className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-gunmetal-900 flex-none w-[80vw] sm:w-[55vw] md:w-[40vw] lg:w-[calc(33.333%-16px)] snap-center"
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gunmetal-950 via-gunmetal-900/40 to-transparent opacity-90 transition-opacity duration-300" />

                                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-tomato-400 text-sm font-barlow-condensed font-bold tracking-widest uppercase mb-2 block">
                                        {project.category}
                                    </span>
                                    <h4 className="text-xl md:text-2xl font-barlow-condensed font-bold uppercase tracking-widest text-white drop-shadow-md">
                                        {project.title}
                                    </h4>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => scroll('left')}
                        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 items-center justify-center rounded-full bg-gunmetal-800/80 text-white backdrop-blur-md border border-white/10 hover:bg-gunmetal-700 hover:border-white/30 transition-all duration-300 shadow-lg"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 items-center justify-center rounded-full bg-gunmetal-800/80 text-white backdrop-blur-md border border-white/10 hover:bg-gunmetal-700 hover:border-white/30 transition-all duration-300 shadow-lg"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}
