import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react';
import { quoteLink } from '../data/contact';
import { WindowExperience } from './WindowExperience';
import { frames } from '../data/frames';

// Matches the six excerpts in the local preview film, with 0.6-second dissolves.
const scenes = [
    frames[0],
    frames[1],
    { ...frames[4], startSeconds: 36 },
    frames[3],
    { ...frames[2], startSeconds: 9 },
    frames[14],
];
const SCENE_INTERVAL = 3;

export interface HeroProps { className?: string }

export function Hero({ className = '' }: HeroProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const glassRef = useRef<HTMLDivElement>(null);
    const [filmOpen, setFilmOpen] = useState(false);
    const [sceneIndex, setSceneIndex] = useState(0);
    const [isPlaying, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [inView, setInView] = useState(true);
    const [videoFailed, setVideoFailed] = useState(false);
    const scene = scenes[sceneIndex];
    const closeFilm = useCallback(() => setFilmOpen(false), []);

    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onPreferenceChange = (event: MediaQueryListEvent) => setPlaying(!event.matches);
        preference.addEventListener('change', onPreferenceChange);
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            preference.removeEventListener('change', onPreferenceChange);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || videoFailed) return;
        let cancelled = false;
        if (isPlaying && inView && !filmOpen) {
            video.play().catch(() => { if (!cancelled) setPlaying(false); });
        } else {
            video.pause();
        }
        return () => {
            cancelled = true;
            video.pause();
        };
    }, [isPlaying, inView, filmOpen, videoFailed]);

    const selectScene = (direction: number) => {
        const index = (sceneIndex + direction + scenes.length) % scenes.length;
        setSceneIndex(index);
        if (videoRef.current && videoRef.current.readyState >= 1) {
            videoRef.current.currentTime = index * SCENE_INTERVAL + 0.35;
        }
    };

    const moveReflection = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== 'mouse') return;
        const panel = event.currentTarget;
        const bounds = panel.getBoundingClientRect();
        panel.style.setProperty('--reflection-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`);
        panel.style.setProperty('--reflection-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`);
    };

    return (
        <section ref={sectionRef} aria-labelledby="hero-title" data-playing={isPlaying && inView && !filmOpen} className={`hero-vitrine relative isolate overflow-hidden bg-gunmetal-950 text-soft-linen-50 ${className}`}>
            <div className="hero-window-background" aria-hidden="true">
                {scenes.map((item, index) => <img key={`${item.videoId}-${index}`} src={item.preview} alt="" loading={index === 0 ? 'eager' : 'lazy'} className={index === sceneIndex ? 'is-active' : ''} />)}
            </div>
            <div className="hero-window-shade" aria-hidden="true" />
            <div className="hero-stage relative mx-auto max-w-7xl px-6 md:px-8">
                <div className="hero-layout grid items-center gap-7 lg:grid-cols-[.95fr_1.05fr] lg:gap-12">
                    <div className="hero-story-copy relative z-10">
                        <p className="type-label mb-3 text-soft-linen-200 lg:mb-5">Produção de vídeo em Sobral e Fortaleza</p>
                        <h1 id="hero-title" className="hero-window-title">O primeiro olhar<br /><span className="type-editorial">é só o começo.</span></h1>
                        <p className="mb-5 mt-4 max-w-sm text-base leading-relaxed text-soft-linen-200 md:text-lg lg:mb-7 lg:mt-6">Da captação à edição, produzo campanhas para marcas, documentários para instituições e coberturas de eventos.</p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-soft-linen-50 px-5 py-3 text-sm font-semibold text-gunmetal-950 transition-colors hover:bg-white">Consultar disponibilidade <ArrowUpRight size={16} aria-hidden="true" /></a>
                            <a href="#galeria" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-soft-linen-50 underline decoration-white/40 underline-offset-4 hover:decoration-white">Explorar filmes <ArrowDown size={16} aria-hidden="true" /></a>
                        </div>
                    </div>
                    <div ref={glassRef} onPointerMove={moveReflection} onPointerLeave={event => { event.currentTarget.style.removeProperty('--reflection-x'); event.currentTarget.style.removeProperty('--reflection-y'); }} className="hero-glass">
                        <div className="hero-glass-picture relative aspect-[16/11] overflow-hidden">
                            {videoFailed ? <img src={scene.image} alt="" className="hero-window-film h-full w-full object-cover" /> : (
                                <video
                                    ref={videoRef}
                                    className="hero-window-film h-full w-full object-cover"
                                    src="/films/vitrine.mp4"
                                    poster={scenes[0].image}
                                    muted loop playsInline preload="metadata"
                                    aria-label="Prévia dos filmes de Natalier Júnior"
                                    onLoadedMetadata={() => { if (videoRef.current) videoRef.current.currentTime = sceneIndex * SCENE_INTERVAL; }}
                                    onTimeUpdate={event => setSceneIndex(Math.min(scenes.length - 1, Math.floor(event.currentTarget.currentTime / SCENE_INTERVAL)))}
                                    onError={() => { setVideoFailed(true); setPlaying(false); }}
                                />
                            )}
                            <button onClick={() => setFilmOpen(true)} aria-label="Entrar na experiência" aria-haspopup="dialog" className="hero-glass-open group absolute inset-0 z-10 cursor-pointer">
                                <span className="hero-film-invitation absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/25 px-4 py-2.5 text-xs text-white backdrop-blur-sm transition-colors group-hover:bg-black/50"><Expand size={14} /> Entre na cena</span>
                            </button>
                        </div>
                        <div className="hero-glass-reflection" aria-hidden="true" />
                        <div className="hero-glass-sheen" aria-hidden="true" />
                        <div className="hero-glass-caption relative z-20 flex min-h-15 items-center justify-between gap-2 border-t border-white/15 px-3 py-2 sm:px-5 lg:min-h-18">
                            <div className="min-w-0"><p className="type-label mb-1 text-soft-linen-200">Em cena</p><p className="truncate text-sm text-white">{scene.title}</p></div>
                            <div role="group" aria-label="Controles da vitrine" className="flex shrink-0 items-center gap-1">
                                <button onClick={() => selectScene(-1)} aria-label="Cena anterior" className="glass-control"><ChevronLeft size={17} /></button>
                                <button onClick={() => setPlaying(value => !value)} disabled={videoFailed} aria-label={isPlaying ? 'Pausar a vitrine' : 'Reproduzir a vitrine'} className="glass-control">{isPlaying ? <Pause size={16} /> : <Play size={16} />}</button>
                                <button onClick={() => selectScene(1)} aria-label="Próxima cena" className="glass-control"><ChevronRight size={17} /></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-story-footer mt-7 flex items-center justify-between gap-5 border-t border-white/15 py-3 text-xs text-soft-linen-200 lg:mt-14 lg:py-5">
                    <span>Sobral & Fortaleza · Ceará</span>
                    <a href="#galeria" className="inline-flex min-h-11 items-center gap-3 text-white">Continue explorando <ArrowDown size={16} /></a>
                </div>
            </div>
            {filmOpen && <WindowExperience initialFrame={scene} originRef={glassRef} onClose={closeFilm} />}
        </section>
    );
}
export default Hero;
