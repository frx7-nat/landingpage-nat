import { useLayoutEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, ZoomIn, ZoomOut } from 'lucide-react';
import { VideoPlayer } from './VideoPlayer';
import { quoteLink } from '../../data/contact';

export interface ProjectDialogProps {
    title: string;
    category: string;
    service?: string;
    credit?: string;
    image: string;
    videoId?: string;
    posterFit?: 'cover' | 'contain';
    vertical?: boolean;
    startSeconds?: number;
    gallery?: string;
    playVideo?: boolean;
    originImage?: HTMLImageElement | null;
    onClose: () => void;
    className?: string;
}

export function ProjectDialog({ title, category, service = 'um vídeo', credit, image, videoId, posterFit, vertical, startSeconds, gallery, playVideo = false, originImage, onClose, className = '' }: ProjectDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const mediaRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<() => void>(() => {});
    const [zoomed, setZoomed] = useState(false);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const media = mediaRef.current;
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let closing = false;
        let animation: Animation | undefined;

        document.body.style.overflow = 'hidden';
        dialog?.showModal();

        function sourceTransform() {
            if (!originImage || !media || !originImage.isConnected) return;
            const source = originImage.getBoundingClientRect();
            const target = media.getBoundingClientRect();
            if (!source.width || !target.width || source.bottom < 0 || source.top > window.innerHeight) return;
            return `translate(${source.left - target.left}px, ${source.top - target.top}px) scale(${source.width / target.width}, ${source.height / target.height})`;
        }

        const openingTransform = sourceTransform();
        if (media && !reduceMotion) {
            animation = media.animate([
                { transform: openingTransform ?? 'translateY(16px)', opacity: 0.35 },
                { transform: 'none', opacity: 1 },
            ], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
        }

        closeRef.current = () => {
            if (closing) return;
            closing = true;
            animation?.cancel();
            if (dialog) dialog.style.overflow = 'hidden';
            const closingTransform = sourceTransform();
            if (media && !reduceMotion) {
                animation = media.animate([
                    { transform: 'none', opacity: 1 },
                    { transform: closingTransform ?? 'translateY(16px)', opacity: 0 },
                ], { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
                animation.finished.then(onClose).catch(() => {});
            } else {
                onClose();
            }
        };

        return () => {
            animation?.cancel();
            dialog?.close();
            document.body.style.overflow = previousOverflow;
            previousFocus?.focus({ preventScroll: true });
        };
    }, [originImage, onClose]);

    return (
        <dialog
            ref={dialogRef}
            onCancel={event => { event.preventDefault(); closeRef.current(); }}
            onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }}
            aria-labelledby="project-title"
            className={`project-dialog m-auto max-h-[94svh] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto border border-white/15 bg-gunmetal-950 p-0 text-soft-linen-50 backdrop:bg-black/85 ${className}`}
        >
            <header className="flex items-start justify-between gap-5 p-5 md:p-8">
                <div>
                    <p className="mb-2 text-xs uppercase tracking-[0.2em] text-tomato-400">{category}</p>
                    <h2 id="project-title" className="font-barlow text-2xl font-semibold tracking-tight md:text-4xl">{title}</h2>
                    {credit && <p className="mt-2 text-sm leading-relaxed text-gunmetal-200">{credit}</p>}
                </div>
                <button autoFocus onClick={() => closeRef.current()} aria-label="Fechar projeto" className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 hover:bg-white/10"><X size={20} /></button>
            </header>
            <div ref={mediaRef} style={vertical ? { width: 'min(100%, calc(68svh * 9 / 16))', marginInline: 'auto' } : undefined} className="relative origin-top-left overflow-hidden bg-gunmetal-900">
                {videoId ? (
                    <VideoPlayer videoId={videoId} title={title} poster={image} posterFit={posterFit} vertical={vertical} startSeconds={startSeconds} autoPlay={playVideo} className="w-full" />
                ) : (
                    <button onClick={() => setZoomed(value => !value)} aria-pressed={zoomed} aria-label={zoomed ? 'Ver enquadramento completo' : 'Ampliar fotografia'} className={`relative block w-full overflow-hidden ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}>
                        <img src={image} alt={title} className={`max-h-[67svh] w-full object-contain transition-transform duration-500 ${zoomed ? 'scale-[1.8]' : 'scale-100'}`} />
                        <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/30 bg-black/65 px-4 py-3 text-xs backdrop-blur-sm">
                            {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                            {zoomed ? 'Ver imagem inteira' : 'Explorar detalhe'}
                        </span>
                    </button>
                )}
            </div>
            <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 p-5 md:p-8">
                {gallery && <a href={gallery === 'reels' ? '/filmes/' : `/galeria/#${gallery}`} className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm">Explorar a galeria <ArrowUpRight size={16} /></a>}
                {videoId && playVideo && <a href={`https://www.youtube.com/watch?v=${videoId}${startSeconds ? `&t=${startSeconds}s` : ''}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm">Ver no YouTube <ArrowUpRight size={16} aria-hidden="true" /></a>}
                <a href={quoteLink(service, title)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-tomato-300">Pedir orçamento para {service} <ArrowUpRight size={16} aria-hidden="true" /></a>
            </footer>
        </dialog>
    );
}
