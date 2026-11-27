import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { frames } from '../data/frames';
import { VideoPlayer } from './ui/VideoPlayer';

type Frame = (typeof frames)[number];
const looks = [
    { label: 'Paisagens', description: 'Lugares que convidam a ficar.', frames: [1, 8, 11, 14, 4].map(index => frames[index]) },
    { label: 'Pessoas', description: 'Histórias que começam em um encontro.', frames: [2, 7, 9, 12, 13].map(index => frames[index]) },
    { label: 'Bastidores', description: 'O olhar por trás de cada imagem.', frames: [0, 5, 6, 3, 10].map(index => frames[index]) },
];

interface WindowExperienceProps {
    initialFrame: Frame;
    originRef: RefObject<HTMLElement | null>;
    onClose: () => void;
}

export function WindowExperience({ initialFrame, originRef, onClose }: WindowExperienceProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const surfaceRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef(() => {});
    const [lookIndex, setLookIndex] = useState(() => Math.max(0, looks.findIndex(look => look.frames.some(frame => frame.image === initialFrame.image))));
    const [selected, setSelected] = useState(initialFrame);
    const [showFilm, setShowFilm] = useState(false);
    const look = looks[lookIndex];

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const surface = surfaceRef.current;
        const origin = originRef.current;
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let animation: Animation | undefined;
        let closing = false;
        document.body.style.overflow = 'hidden';
        dialog?.showModal();

        const windowTransform = () => {
            if (!origin?.isConnected || !surface) return 'scale(.96)';
            const source = origin.getBoundingClientRect();
            const target = surface.getBoundingClientRect();
            return `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${source.width / target.width}, ${source.height / target.height})`;
        };

        if (surface && !reducedMotion) {
            animation = surface.animate([
                { transform: windowTransform(), opacity: .45, borderRadius: '5px' },
                { transform: 'none', opacity: 1, borderRadius: '0px' },
            ], { duration: 580, easing: 'cubic-bezier(.22,1,.36,1)' });
        }
        closeRef.current = () => {
            if (closing) return;
            closing = true;
            animation?.cancel();
            if (dialog) dialog.style.overflow = 'hidden';
            if (surface && !reducedMotion) {
                animation = surface.animate([
                    { transform: 'none', opacity: 1 },
                    { transform: windowTransform(), opacity: 0 },
                ], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
                animation.finished.then(onClose).catch(() => {});
            } else onClose();
        };

        return () => {
            animation?.cancel();
            dialog?.close();
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus({ preventScroll: true });
        };
    }, [originRef, onClose]);

    const chooseFrame = (frame: Frame) => { setSelected(frame); setShowFilm(false); };

    return (
        <dialog ref={dialogRef} aria-labelledby="experience-title" className="window-experience" onCancel={event => { event.preventDefault(); closeRef.current(); }}>
            <div ref={surfaceRef} className="experience-surface">
                <header className="experience-header">
                    <div><p className="type-label">Do outro lado da janela</p><h2 id="experience-title">Escolha seu <span className="type-editorial">próximo olhar.</span></h2></div>
                    <button autoFocus onClick={() => closeRef.current()} aria-label="Voltar à janela" className="experience-close"><X size={21} /></button>
                </header>
                <div className="experience-looks" role="group" aria-label="Escolher um olhar">
                    {looks.map((item, index) => <button key={item.label} aria-pressed={lookIndex === index} onClick={() => { setLookIndex(index); chooseFrame(item.frames[0]); }}>{item.label}</button>)}
                </div>
                <p className="experience-description">{look.description}</p>
                <div className="experience-screen">
                    {showFilm ? <VideoPlayer key={selected.image} videoId={selected.videoId} title={selected.title} poster={selected.image} posterFit="contain" startSeconds={selected.startSeconds} autoPlay className="experience-player" /> : (
                        <button className="experience-image" onClick={() => setShowFilm(true)} aria-label={`Assistir à história — ${selected.title}`}>
                            <img key={selected.image} src={selected.image} alt={selected.alt} />
                            <span className="experience-play"><Play size={16} /> Dar play nesta história</span>
                        </button>
                    )}
                </div>
                <div className="experience-caption"><span>{selected.title}</span><span>{selected.timestamp} · Frame do filme</span></div>
                <div className="experience-frames" role="group" aria-label={`Cenas de ${look.label.toLowerCase()}`}>
                    {look.frames.map((frame, index) => <button key={frame.image} aria-pressed={frame.image === selected.image} aria-label={`Explorar cena ${index + 1} — ${frame.alt}`} onClick={() => chooseFrame(frame)}><img src={frame.preview} alt="" /><span>{String(index + 1).padStart(2, '0')}</span></button>)}
                </div>
                <footer className="experience-footer"><p>Um detalhe leva a outra história.</p><a href="/filmes/">Ver todos os filmes <ArrowUpRight size={16} /></a></footer>
            </div>
        </dialog>
    );
}
