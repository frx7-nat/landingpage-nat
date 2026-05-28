import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FULL_TEXT = 'Dar vida às suas ideias.';
const SPLIT_INDEX = 'Dar vida às '.length;

export default function Hero() {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayed(FULL_TEXT.slice(0, i + 1));
            i++;
            if (i >= FULL_TEXT.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, 55);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        if (!done) return;
        const el = [subtitleRef.current, ctaRef.current].filter(Boolean);
        gsap.fromTo(el,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 1, stagger: 0.2, ease: 'power2.out' }
        );
    }, [done]);

    return (
        <div className="relative h-screen w-full overflow-hidden bg-gunmetal-900">
            {/* Video Background Placeholder */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-gunmetal-900/80 via-gunmetal-900/50 to-gunmetal-900/90 z-10" />
                <iframe
                    className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 opacity-70"
                    src="https://www.youtube.com/embed/caOAsIC2R-4?autoplay=1&mute=1&controls=0&showinfo=0&autohide=1&loop=1&playlist=caOAsIC2R-4&modestbranding=1&playsinline=1&rel=0&vq=hd1080"
                    allow="autoplay; encrypted-media"
                    title="Background Video"
                />
            </div>

            <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bebas font-normal uppercase tracking-[0.02em] text-soft-linen-50 mb-6 drop-shadow-sm">
                    {displayed.split('').map((ch, i) => (
                        i < SPLIT_INDEX ? (
                            <span
                                key={i}
                                className="animate-char-fade-in"
                                style={{ animationDelay: '0ms', opacity: 0 }}
                            >
                                {ch}
                            </span>
                        ) : (
                            <span
                                key={i}
                                className="text-tomato-500 animate-char-fade-in"
                                style={{ animationDelay: '0ms', opacity: 0 }}
                            >
                                {ch}
                            </span>
                        )
                    ))}
                    <span className={`transition-opacity duration-200 ${done ? 'opacity-0' : 'animate-pulse'}`}>|</span>
                </h1>
                <p ref={subtitleRef} className="mt-4 text-lg sm:text-xl text-soft-linen-200 max-w-3xl mx-auto font-barlow font-normal leading-relaxed" style={{ opacity: 0 }}>
                    Planos no papel são apenas o início da jornada.<br />
                    Construí-los com voz e personalidade<br />
                    é a garantia de que a trajetória será valiosa.
                </p>

                <div ref={ctaRef} className="mt-12 flex gap-4" style={{ opacity: 0 }}>
                    <button
                        onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group flex items-center gap-2 bg-tomato-500 text-white px-8 py-4 rounded-full font-barlow-condensed font-bold uppercase tracking-widest hover:bg-tomato-600 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-tomato-500/30 cursor-pointer animate-glow-pulse"
                    >
                        conheça meu trabalho
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Scroll indicator down */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <div className="w-[30px] h-[50px] rounded-full border-2 border-soft-linen-400 flex justify-center p-1">
                    <div className="w-1 h-3 bg-soft-linen-300 rounded-full animate-scroll-down"></div>
                </div>
            </div>
        </div>
    );
}
