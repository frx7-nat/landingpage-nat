import { useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const categorias = [
    { id: 'eventos', nome: 'Eventos', capa: '/galeria/fotos/eventos/eventos-01.jpg' },
    { id: 'marketing', nome: 'Marketing', capa: '/galeria/fotos/marketing/marketing-01.jpg' },
    { id: 'cerimonias', nome: 'Cerimônias', capa: '/galeria/fotos/cerimonias/cerimonias-01.jpg' },
    { id: 'esportes', nome: 'Esportes', capa: '/galeria/fotos/esportes/esportes-01.jpg', pos: '35% 22%' },
    { id: 'reels', nome: 'Reels', capa: '/galeria/fotos/reels/reel-01.jpg', video: true },
];

export default function GalleryShowcase() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const ctaRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(headerRef.current,
            { opacity: 0, y: 24 },
            {
                opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none none' },
            }
        );
        gsap.fromTo(cardsRef.current.filter(Boolean),
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
            }
        );
        gsap.fromTo(ctaRef.current,
            { opacity: 0, scale: 0.92 },
            {
                opacity: 1, scale: 1, duration: 0.8, delay: 0.4, ease: 'power2.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
            }
        );
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} id="galeria" className="py-24 bg-soft-linen-50 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-platinum-200/30 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-tomato-100/20 rounded-full blur-3xl opacity-50"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div ref={headerRef} className="text-center mb-14" style={{ opacity: 0 }}>
                    <div className="mb-6 flex justify-center">
                        <div className="w-12 h-1 bg-tomato-500 rounded-full"></div>
                    </div>
                    <h2 className="text-xs sm:text-sm font-barlow-condensed font-bold tracking-[0.3em] uppercase mb-4 text-gunmetal-500">Galeria</h2>
                    <h3 className="text-3xl md:text-5xl font-bebas font-normal uppercase tracking-wide text-gunmetal-900 leading-tight">
                        Meu trabalho em cinco olhares
                    </h3>
                    <p className="mt-5 text-lg text-gunmetal-600 font-barlow font-normal max-w-2xl mx-auto">
                        Eventos, marketing, cerimônias, esportes e reels —<br className="hidden sm:block" />
                        {' '}uma seleção do que produzo, reunida em uma galeria imersiva.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
                    {categorias.map((cat, index) => (
                        <a
                            key={cat.id}
                            ref={(el) => { cardsRef.current[index] = el; }}
                            href={`/galeria/#${cat.id}`}
                            aria-label={`Abrir a galeria na seção ${cat.nome}`}
                            className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-gunmetal-900 ring-1 ring-platinum-200/60 shadow-sm hover:shadow-xl transition-shadow duration-500"
                            style={{ opacity: 0 }}
                        >
                            <img
                                src={cat.capa}
                                alt={`Fotografia da categoria ${cat.nome}`}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                style={cat.pos ? { objectPosition: cat.pos } : undefined}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gunmetal-950/80 via-gunmetal-950/10 to-transparent transition-opacity duration-500 group-hover:from-gunmetal-950/90" />

                            {cat.video && (
                                <span className="absolute top-3 right-3 w-9 h-9 rounded-full border border-white/60 bg-gunmetal-950/40 backdrop-blur flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-110">
                                    <Play size={13} fill="currentColor" className="ml-0.5" />
                                </span>
                            )}

                            <div className="absolute inset-x-0 bottom-0 p-4">
                                <h4 className="text-xl lg:text-2xl font-bebas font-normal uppercase tracking-wide text-soft-linen-50">
                                    {cat.nome}
                                </h4>
                                <span className="flex items-center gap-1.5 text-[11px] font-barlow-condensed font-bold uppercase tracking-widest text-tomato-300 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                    Ver galeria
                                    <ArrowRight size={12} />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                <div ref={ctaRef} className="mt-14 flex justify-center" style={{ opacity: 0 }}>
                    <a
                        href="/galeria/"
                        className="group flex items-center gap-2 bg-tomato-500 text-white px-8 py-4 rounded-full font-barlow-condensed font-bold uppercase tracking-widest hover:bg-tomato-600 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-tomato-500/30 cursor-pointer"
                    >
                        explorar a galeria completa
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
}
