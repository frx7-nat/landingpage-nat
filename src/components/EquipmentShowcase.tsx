import { useCallback, useState } from 'react';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { ProjectDialog } from './ui/ProjectDialog';
import { frames } from '../data/frames';

export interface EquipmentShowcaseProps { className?: string }

interface Frame {
    image: string;
    preview: string;
    alt: string;
    width: number;
    height: number;
    previewWidth: number;
    title: string;
    videoId: string;
    startSeconds: number;
    timestamp: string;
}

export function EquipmentShowcase({ className = '' }: EquipmentShowcaseProps) {
    const [expanded, setExpanded] = useState(false);
    const [selection, setSelection] = useState<{ frame: Frame; originImage: HTMLImageElement | null } | null>(null);
    const closeFrame = useCallback(() => setSelection(null), []);
    const opening = frames[0];
    const gallery = frames.slice(1);
    const visibleFrames = expanded ? gallery : gallery.slice(0, 6);

    return (
        <section id="equipamentos" className={`bg-soft-linen-50 ${className}`} aria-labelledby="equipment-heading">
            <div className="bg-gunmetal-950 pb-16 text-soft-linen-50 md:pb-24">
                <div className="mx-auto grid max-w-7xl items-center gap-10 border-t border-white/15 px-6 pt-16 md:grid-cols-[.85fr_1.15fr] md:gap-16 md:px-8 md:pt-24">
                    <div>
                        <p className="section-label">Equipamentos & processo</p>
                        <h2 id="equipment-heading" className="type-heading">Entre a câmera<br />e o <span className="type-editorial">mundo.</span></h2>
                        <p className="mb-7 mt-7 max-w-sm text-lg leading-relaxed text-gunmetal-300">Câmeras, lentes e as escolhas que dão forma a uma imagem. Da Fujifilm em mãos aos lugares e às histórias que encontro pelo caminho.</p>
                        <button onClick={() => setSelection({ frame: opening, originImage: null })} className="inline-flex min-h-11 cursor-pointer items-center gap-3 border-b border-tomato-500 py-2 text-sm text-white">Ver a Fuji em cena <ArrowUpRight size={17} /></button>
                    </div>
                    <figure>
                        <button onClick={event => setSelection({ frame: opening, originImage: event.currentTarget.querySelector('img') })} aria-label="Assistir ao trecho com a Fujifilm" className="group relative block w-full cursor-pointer overflow-hidden bg-gunmetal-900">
                            <img src={opening.image} srcSet={`${opening.preview} ${opening.previewWidth}w, ${opening.image} ${opening.width}w`} sizes="(min-width:768px) 55vw, 100vw" width={opening.width} height={opening.height} alt={opening.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-black/30 text-white backdrop-blur-sm group-hover:bg-tomato-500"><Play size={18} fill="currentColor" /></span>
                        </button>
                        <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-gunmetal-300"><span>Fujifilm · Lentes Canon na Fuji</span><span>Frame do vídeo · {opening.timestamp}</span></figcaption>
                    </figure>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                    <div><p className="type-label mb-4 text-tomato-600">Jeri · JPC 25 · Talhado</p><h3 className="type-heading text-gunmetal-950">Um filme,<br /><span className="type-editorial">muitos olhares.</span></h3></div>
                    <p className="max-w-xs text-base leading-relaxed text-gunmetal-600">Uma seleção de frames dos meus filmes favoritos. Abra uma imagem para assistir ao trecho de onde ela veio.</p>
                </div>
                <div id="frame-gallery" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-12">
                    {visibleFrames.map((frame, index) => (
                        <figure key={`${frame.videoId}-${frame.startSeconds}`} className={`min-w-0 ${index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-8' : 'lg:col-span-4'}`}>
                            <button onClick={event => setSelection({ frame, originImage: event.currentTarget.querySelector('img') })} aria-label={`Assistir — ${frame.title} · ${frame.timestamp} · ${frame.alt}`} className="group relative block w-full cursor-pointer overflow-hidden bg-gunmetal-900">
                                <img src={frame.image} srcSet={`${frame.preview} ${frame.previewWidth}w, ${frame.image} ${frame.width}w`} sizes="(min-width:1024px) 66vw, (min-width:640px) 50vw, 100vw" alt={frame.alt} loading="lazy" width={frame.width} height={frame.height} className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:h-80 lg:aspect-auto" />
                                <span className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                                <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-sm group-hover:bg-tomato-500"><Play size={16} /></span>
                            </button>
                            <figcaption className="mt-3 flex items-center justify-between gap-3"><span className="font-barlow text-sm font-medium text-gunmetal-900">{frame.title}</span><span className="type-label shrink-0 text-gunmetal-600">{frame.timestamp}</span></figcaption>
                        </figure>
                    ))}
                </div>
                <div className="mt-12 text-center"><button onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-controls="frame-gallery" className="inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full border border-gunmetal-300 px-6 py-3 text-sm font-medium text-gunmetal-900 hover:border-tomato-500">{expanded ? 'Recolher seleção' : `Ver os ${gallery.length} frames`}<ChevronDown size={17} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} /></button></div>
            </div>
            {selection && <ProjectDialog title={selection.frame.title} category={`Frame do filme · ${selection.frame.timestamp}`} image={selection.frame.image} videoId={selection.frame.videoId} startSeconds={selection.frame.startSeconds} posterFit="contain" originImage={selection.originImage} gallery="reels" onClose={closeFrame} />}
        </section>
    );
}
