import { useState } from 'react';
import { Play } from 'lucide-react';

export interface VideoPlayerProps {
    videoId: string;
    title: string;
    poster: string;
    posterFit?: 'cover' | 'contain';
    vertical?: boolean;
    startSeconds?: number;
    autoPlay?: boolean;
    className?: string;
}

export function VideoPlayer({ videoId, title, poster, posterFit = 'cover', vertical = false, startSeconds = 0, autoPlay = false, className = '' }: VideoPlayerProps) {
    const [playing, setPlaying] = useState(autoPlay);

    return (
        <div style={vertical ? { width: 'min(100%, calc(68svh * 9 / 16))' } : undefined} className={`relative overflow-hidden bg-gunmetal-900 ${vertical ? 'aspect-[9/16] max-h-[68svh] mx-auto' : 'aspect-video'} ${className}`}>
            {playing ? (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&start=${startSeconds}`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            ) : (
                <button onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full cursor-pointer text-white" aria-label={`Assistir — ${title}`}>
                    <img src={poster} alt="" className={`h-full w-full ${posterFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-700 group-hover:scale-105`} loading="lazy" />
                    <span className="absolute inset-0 bg-black/25" />
                    <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm transition-colors group-hover:bg-tomato-500"><Play size={22} fill="currentColor" /></span>
                    </span>
                    <span className="absolute bottom-5 left-5 font-barlow-condensed text-sm font-bold uppercase tracking-widest">Assistir ao filme</span>
                </button>
            )}
        </div>
    );
}
