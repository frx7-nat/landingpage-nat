import { Camera, Film, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useRef, useState, useEffect, useCallback } from 'react';

gsap.registerPlugin(ScrollTrigger);

const photos = [
  ['/camara-coreau.jpg', '/fotografia-esportiva.jpg', '/IMG-1.jpeg', '/IMG-2.jpeg', '/IMG-3.jpeg'],
  ['/jovens-pelo-clima.jpg', '/aymi-linhares.jpg', '/IMG-4.jpeg', '/IMG-5.jpeg', '/IMG-6.jpeg'],
  ['/material-empresarial.jpg', '/about-natalier.jpg', '/virada-cafe-jeri.png', '/IMG-7.jpeg', '/IMG-8.jpeg'],
];

const categories = [
    { title: 'Fotografia', description: 'Construindo narrativas visuais sólidas. Cobertura de eventos corporativos, retratos profissionais e editoriais que transmitem a verdadeira essência da sua marca.', icon: Camera, iconBg: 'bg-emerald-500/10', iconColor: 'text-emerald-400', accentColor: '#10b981' },
    { title: 'Vídeo', description: 'Filmes institucionais, documentários e conteúdo dinâmico para redes sociais. Traduzindo complexidade em experiências cinematográficas fluidas.', icon: Film, iconBg: 'bg-amber-500/10', iconColor: 'text-amber-400', accentColor: '#f59e0b' },
    { title: 'Consultoria', description: 'Direção criativa detalhista para marcas e profissionais. Orientação tática para elevar o posicionamento visual e a comunicação estética do seu projeto.', icon: Lightbulb, iconBg: 'bg-teal-500/10', iconColor: 'text-teal-400', accentColor: '#14b8a6' },
];

const orbs = [
    { size: 280, top: '10%', left: '5%',  color: 'rgba(16,185,129,0.18)', anim: 'animate-orb-1', blur: 'blur-3xl' },
    { size: 220, top: '60%', left: '90%', color: 'rgba(245,158,11,0.14)', anim: 'animate-orb-2', blur: 'blur-3xl' },
    { size: 180, top: '80%', left: '15%', color: 'rgba(20,184,166,0.12)', anim: 'animate-orb-3', blur: 'blur-2xl' },
    { size: 320, top: '25%', left: '75%', color: 'rgba(16,185,129,0.1)',  anim: 'animate-orb-4', blur: 'blur-3xl' },
    { size: 140, top: '45%', left: '40%', color: 'rgba(245,158,11,0.08)', anim: 'animate-orb-1', blur: 'blur-2xl' },
    { size: 200, top: '5%',  left: '55%', color: 'rgba(20,184,166,0.1)',  anim: 'animate-orb-2', blur: 'blur-3xl' },
];

export default function Categories() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const wrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
    const layer1Refs = useRef<(HTMLDivElement | null)[]>([]);
    const layer2Refs = useRef<(HTMLDivElement | null)[]>([]);
    const carouselRefs = useRef<(HTMLDivElement | null)[]>([]);
    const imageRefs = useRef<(HTMLImageElement | null)[]>([]);

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [activeSlides, setActiveSlides] = useState<Record<number, number>>({ 0: 0, 1: 0, 2: 0 });
    const [slideDirections, setSlideDirections] = useState<Record<number, 'left' | 'right'>>({ 0: 'right', 1: 'right', 2: 'right' });

    const hoverTimelines = useRef<Map<number, gsap.core.Timeline>>(new Map());
    const floatTweens = useRef<Map<string, gsap.core.Tween>>(new Map());
    const glowTweens = useRef<Map<number, gsap.core.Tween>>(new Map());

    // ── ScrollTrigger: cards entrance ──
    useGSAP(() => {
        gsap.fromTo(cardsRef.current.filter(Boolean),
            { y: 100, opacity: 0, scale: 0.92 },
            {
                y: 0, opacity: 1, scale: 1,
                duration: 1, stagger: 0.15, ease: 'power3.out',
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
            }
        );

        // set initial layer transforms via GSAP
        layer1Refs.current.forEach((el, i) => {
            if (!el) return;
            gsap.set(el, { rotate: -3, y: 0 });
            const tw = gsap.to(el, { y: -6, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            floatTweens.current.set(`l1-${i}`, tw);
        });
        layer2Refs.current.forEach((el, i) => {
            if (!el) return;
            gsap.set(el, { rotate: 4, y: 4 });
            const tw = gsap.to(el, { y: 10, duration: 3.5 + i * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
            floatTweens.current.set(`l2-${i}`, tw);
        });
    }, { scope: sectionRef });

    // ── Glow pulse on hovered card ──
    useEffect(() => {
        glowTweens.current.forEach(tw => tw.kill());
        glowTweens.current.clear();

        if (hoveredIndex !== null) {
            const card = cardsRef.current[hoveredIndex];
            if (!card) return;
            const tw = gsap.to(card, {
                boxShadow: '0 0 18px rgba(245,158,11,0.3), 0 0 40px rgba(16,185,129,0.15), inset 0 0 14px rgba(245,158,11,0.08)',
                duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
            });
            glowTweens.current.set(hoveredIndex, tw);
        } else {
            cardsRef.current.forEach(card => {
                if (card) gsap.set(card, { boxShadow: 'none' });
            });
        }

        return () => {
            glowTweens.current.forEach(tw => tw.kill());
            glowTweens.current.clear();
        };
    }, [hoveredIndex]);

    // ── Auto-rotation of carousel ──
    useEffect(() => {
        if (hoveredIndex === null) return;
        const interval = setInterval(() => {
            setActiveSlides(prev => {
                const current = prev[hoveredIndex] ?? 0;
                const next = (current + 1) % photos[hoveredIndex].length;
                setSlideDirections(d => ({ ...d, [hoveredIndex]: 'right' }));
                return { ...prev, [hoveredIndex]: next };
            });
        }, 3000);
        return () => clearInterval(interval);
    }, [hoveredIndex]);

    // ── Animate image on slide change ──
    const animateSlide = useCallback((catIndex: number, direction: 'left' | 'right') => {
        const img = imageRefs.current[catIndex];
        if (!img) return;
        gsap.fromTo(img,
            { x: direction === 'right' ? 40 : -40, opacity: 0, scale: 0.95 },
            { x: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
        );
    }, []);

    const goToSlide = (catIndex: number, slideIndex: number) => {
        const current = activeSlides[catIndex] ?? 0;
        const dir = slideIndex > current ? 'right' : 'left';
        setSlideDirections(prev => ({ ...prev, [catIndex]: dir }));
        setActiveSlides(prev => ({ ...prev, [catIndex]: slideIndex }));
        requestAnimationFrame(() => animateSlide(catIndex, dir));
    };

    const prevSlide = (catIndex: number, e: React.MouseEvent) => {
        e.stopPropagation();
        const current = activeSlides[catIndex] ?? 0;
        const next = (current - 1 + photos[catIndex].length) % photos[catIndex].length;
        setSlideDirections(prev => ({ ...prev, [catIndex]: 'left' }));
        setActiveSlides(prev => ({ ...prev, [catIndex]: next }));
        requestAnimationFrame(() => animateSlide(catIndex, 'left'));
    };

    const nextSlide = (catIndex: number, e: React.MouseEvent) => {
        e.stopPropagation();
        const current = activeSlides[catIndex] ?? 0;
        const next = (current + 1) % photos[catIndex].length;
        setSlideDirections(prev => ({ ...prev, [catIndex]: 'right' }));
        setActiveSlides(prev => ({ ...prev, [catIndex]: next }));
        requestAnimationFrame(() => animateSlide(catIndex, 'right'));
    };

    // auto-slide animation
    useEffect(() => {
        if (hoveredIndex === null) return;
        animateSlide(hoveredIndex, slideDirections[hoveredIndex] ?? 'right');
    }, [activeSlides]); // eslint-disable-line react-hooks/exhaustive-deps

    // ── Hover: expand carousel + spread layers ──
    const handleMouseEnter = (index: number) => {
        setHoveredIndex(index);

        const tl = gsap.timeline();
        hoverTimelines.current.set(index, tl);

        const l1 = layer1Refs.current[index];
        const l2 = layer2Refs.current[index];
        const carousel = carouselRefs.current[index];

        // pause float
        floatTweens.current.get(`l1-${index}`)?.pause();
        floatTweens.current.get(`l2-${index}`)?.pause();

        if (l1) tl.to(l1, { rotate: -7, x: -8, y: -6, backgroundColor: 'rgba(16,185,129,0.06)', borderColor: 'rgba(16,185,129,0.18)', duration: 0.5, ease: 'power2.out' }, 0);
        if (l2) tl.to(l2, { rotate: 8, x: 8, y: 8, backgroundColor: 'rgba(245,158,11,0.04)', borderColor: 'rgba(245,158,11,0.14)', duration: 0.5, ease: 'power2.out' }, 0);
        if (carousel) {
            gsap.set(carousel, { height: 'auto' });
            gsap.from(carousel, { height: 0, duration: 0.6, ease: 'back.out(1.4)' });
        }
    };

    const handleMouseLeave = (index: number) => {
        setHoveredIndex(null);

        hoverTimelines.current.get(index)?.kill();
        hoverTimelines.current.delete(index);

        const tl = gsap.timeline();
        const l1 = layer1Refs.current[index];
        const l2 = layer2Refs.current[index];
        const carousel = carouselRefs.current[index];

        if (l1) {
            tl.to(l1, { rotate: -3, x: 0, y: 0, backgroundColor: 'rgba(16,185,129,0.02)', borderColor: 'rgba(16,185,129,0.06)', duration: 0.4, ease: 'power2.in' }, 0);
            tl.call(() => { floatTweens.current.get(`l1-${index}`)?.restart(); }, undefined, 0.4);
        }
        if (l2) {
            tl.to(l2, { rotate: 4, x: 0, y: 4, backgroundColor: 'rgba(245,158,11,0.015)', borderColor: 'rgba(245,158,11,0.04)', duration: 0.4, ease: 'power2.in' }, 0);
            tl.call(() => { floatTweens.current.get(`l2-${index}`)?.restart(); }, undefined, 0.4);
        }
        if (carousel) {
            tl.to(carousel, { height: 0, duration: 0.35, ease: 'power2.in' }, 0);
        }
    };

    // ── Mouse parallax on card ──
    const handleMouseMove = (e: React.MouseEvent, index: number) => {
        const wrapper = wrapperRefs.current[index];
        if (!wrapper) return;
        const rect = wrapper.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const l1 = layer1Refs.current[index];
        const l2 = layer2Refs.current[index];

        if (hoveredIndex === index) {
            if (l1) gsap.to(l1, { rotate: -7 + x * 10, x: -8 + x * 10, y: -6 + y * 10, duration: 0.3, overwrite: 'auto' });
            if (l2) gsap.to(l2, { rotate: 8 + x * 10, x: 8 + x * 10, y: 8 + y * 10, duration: 0.3, overwrite: 'auto' });
        }
    };

    return (
        <section
            ref={sectionRef}
            className="py-32 relative"
            style={{ background: 'linear-gradient(180deg, #061208 0%, #0a1a0e 40%, #0d2014 70%, #0a1810 100%)', overflow: 'clip' }}
        >
            {/* ── Orbs ── */}
            {orbs.map((orb, i) => (
                <div key={i} className={`absolute rounded-full pointer-events-none ${orb.anim}`}
                    style={{
                        width: orb.size, height: orb.size, top: orb.top, left: orb.left,
                        background: `radial-gradient(circle at 40% 40%, ${orb.color}, transparent 70%)`,
                        filter: `blur(${orb.size * 0.3}px)`,
                    }}
                />
            ))}

            {/* ── Light rays ── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[200%] h-[150%] animate-light-ray"
                    style={{ background: 'conic-gradient(from 180deg at 50% 0%, transparent 30%, rgba(245,158,11,0.06) 45%, rgba(245,158,11,0.12) 50%, rgba(245,158,11,0.06) 55%, transparent 70%)' }} />
                <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[180%] h-[130%] animate-light-ray"
                    style={{ background: 'conic-gradient(from 190deg at 50% 0%, transparent 32%, rgba(16,185,129,0.05) 47%, rgba(16,185,129,0.1) 50%, rgba(16,185,129,0.05) 53%, transparent 68%)', animationDelay: '3s' }} />
            </div>

            {/* ── Hex-grid ── */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='52' viewBox='0 0 60 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolygon points='30,0 60,15 60,37 30,52 0,37 0,15' fill='none' stroke='%2310b981' stroke-width='0.5'/%3E%3C/svg%3E")`, backgroundSize: '60px 52px' }} />

            {/* ═══════════ MAIN CONTENT ═══════════ */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-xs sm:text-sm font-barlow-condensed font-bold tracking-[0.3em] uppercase mb-4 text-amber-400/80">O que eu faço</h2>
                    <h3 className="text-3xl md:text-5xl font-bebas font-normal tracking-wide uppercase text-emerald-50">Categorias de Atuação</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
                    {categories.map((cat, index) => {
                        const isHovered = hoveredIndex === index;
                        const activeSlide = activeSlides[index] ?? 0;

                        return (
                            <div
                                key={index}
                                ref={(el) => { wrapperRefs.current[index] = el; }}
                                className="group/card relative pt-4 pb-2"
                                onMouseEnter={() => handleMouseEnter(index)}
                                onMouseLeave={() => handleMouseLeave(index)}
                                onMouseMove={(e) => handleMouseMove(e, index)}
                            >
                                {/* Layer 1 */}
                                <div
                                    ref={(el) => { layer1Refs.current[index] = el; }}
                                    className="absolute inset-x-1 top-2 bottom-2 rounded-3xl border"
                                    style={{ backgroundColor: 'rgba(16,185,129,0.02)', borderColor: 'rgba(16,185,129,0.06)' }}
                                />
                                {/* Layer 2 */}
                                <div
                                    ref={(el) => { layer2Refs.current[index] = el; }}
                                    className="absolute inset-x-1 top-2 bottom-2 rounded-3xl border"
                                    style={{ backgroundColor: 'rgba(245,158,11,0.015)', borderColor: 'rgba(245,158,11,0.04)' }}
                                />

                                {/* Main card */}
                                <div
                                    ref={(el) => { cardsRef.current[index] = el; }}
                                    className="relative p-8 lg:p-10 rounded-3xl border backdrop-blur-md flex flex-col z-10"
                                    style={{
                                        background: isHovered
                                            ? 'linear-gradient(135deg, rgba(10,26,14,0.9), rgba(13,32,20,0.85))'
                                            : 'linear-gradient(135deg, rgba(10,26,14,0.7), rgba(13,32,20,0.6))',
                                        borderColor: isHovered ? `${cat.accentColor}40` : 'rgba(16,185,129,0.08)',
                                    }}
                                >
                                    <div className="relative z-10 flex flex-col">
                                        <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-8 transition-all duration-500 ${cat.iconBg} ${cat.iconColor} ${isHovered ? 'scale-110' : ''}`}>
                                            <cat.icon size={24} strokeWidth={1.5} />
                                        </div>
                                        <h4 className="text-2xl font-barlow-condensed font-bold uppercase tracking-wider text-emerald-50 mb-4">{cat.title}</h4>
                                        <p className="leading-relaxed text-emerald-200/60 font-barlow font-normal">{cat.description}</p>
                                    </div>

                                    {/* Expandable carousel — GSAP height animation */}
                                    <div ref={(el) => { carouselRefs.current[index] = el; }} style={{ height: 0, overflow: 'hidden' }}>
                                        <div className="pt-3">
                                            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden group/photo ring-1 ring-white/5">
                                                <img
                                                    ref={(el) => { imageRefs.current[index] = el; }}
                                                    src={photos[index][activeSlide]}
                                                    alt={`${cat.title} ${activeSlide + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                                                <span className="absolute bottom-2.5 left-3 text-white/70 text-xs font-barlow-condensed font-bold tracking-widest">
                                                    {String(activeSlide + 1).padStart(2, '0')} / {String(photos[index].length).padStart(2, '0')}
                                                </span>

                                                <button onClick={(e) => prevSlide(index, e)}
                                                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-emerald-950/60 backdrop-blur border border-emerald-500/20 text-emerald-200 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 hover:bg-emerald-900/60 hover:border-emerald-400/40 hover:scale-110">
                                                    <ChevronLeft size={16} />
                                                </button>
                                                <button onClick={(e) => nextSlide(index, e)}
                                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-emerald-950/60 backdrop-blur border border-emerald-500/20 text-emerald-200 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 hover:bg-emerald-900/60 hover:border-emerald-400/40 hover:scale-110">
                                                    <ChevronRight size={16} />
                                                </button>
                                            </div>

                                            <div className="flex justify-center gap-2 mt-3">
                                                {photos[index].map((_, dotIdx) => (
                                                    <button key={dotIdx} onClick={() => goToSlide(index, dotIdx)}
                                                        className={`h-1.5 rounded-full transition-all duration-300 ${dotIdx === activeSlide ? 'bg-emerald-300 w-5' : 'bg-emerald-400/20 w-1.5 hover:bg-emerald-400/40'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
