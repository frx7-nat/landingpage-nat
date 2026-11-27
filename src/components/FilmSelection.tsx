import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { quoteLink } from '../data/contact';
import { ProjectDialog } from './ui/ProjectDialog';

const groups = [
    { id: 'documentarios', service: 'um documentário', title: 'Documentários', description: 'Histórias reais em produções institucionais e de impacto.' },
    { id: 'institucionais', service: 'um filme institucional', title: 'Filmes institucionais', description: 'Apresentações de arquitetura, tecnologia e projetos públicos.' },
    { id: 'marcas', service: 'um vídeo para minha marca', title: 'Vídeos para marcas', description: 'Campanhas, reels e conteúdo para redes sociais.' },
    { id: 'eventos', service: 'uma cobertura de evento', title: 'Cerimônias e eventos', description: 'Registros de formaturas e encontros.' },
    { id: 'esportes', service: 'uma cobertura esportiva', title: 'Coberturas esportivas', description: 'Treinos e competições em movimento.' },
    { id: 'autorais', service: 'um filme autoral', title: 'Filmes autorais', description: 'Histórias e paisagens do Ceará.' },
    { id: 'canal', service: 'um vídeo', title: 'Do canal', description: 'Câmeras, lentes e tecnologia.' },
] as const;

const climateSeries = 'jovens-pelo-clima';
const climateCredit = 'Captação, edição e montagem de Natalier Júnior';

interface Film {
    title: string;
    shortTitle?: string;
    category: string;
    image: string;
    videoId: string;
    vertical: boolean;
    group: (typeof groups)[number]['id'];
    startSeconds?: number;
    series?: string;
    highlight?: boolean;
    duration?: string;
}

interface FilmCardProps {
    film: Film;
    layout?: 'standard' | 'portrait' | 'showcase' | 'feature';
    onSelect: (film: Film, image: HTMLImageElement | null) => void;
}

function FilmCard({ film, layout = 'standard', onSelect }: FilmCardProps) {
    const feature = layout === 'feature';
    const showcase = layout === 'showcase';
    const portrait = layout === 'portrait' || (showcase && film.vertical);
    const overlay = showcase || feature;
    const title = film.shortTitle ?? film.title;

    return (
        <button
            onClick={event => onSelect(film, event.currentTarget.querySelector('img'))}
            aria-label={`Assistir a ${title}`}
            aria-haspopup="dialog"
            className="group relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-md border border-white/15 bg-gunmetal-900 text-left transition-colors hover:border-tomato-300/65 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tomato-300"
        >
            <span className={`relative block w-full overflow-hidden bg-black ${portrait ? 'aspect-[4/5]' : 'aspect-video'} ${showcase ? 'lg:aspect-[4/3]' : ''}`}>
                <img src={film.image} alt="" loading={feature ? 'eager' : 'lazy'} className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04] ${film.vertical ? 'object-[center_45%]' : ''}`} />
                <span className={`absolute inset-0 ${overlay ? 'film-cover-shade' : 'bg-linear-to-t from-black/35 via-transparent to-transparent'}`} />
                {film.duration && <span className="absolute right-3 top-3 rounded-sm border border-white/25 bg-black/70 px-2 py-1 text-xs tabular-nums text-white">{film.duration}</span>}
                {!overlay && <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full border border-white/45 bg-black/55 text-white transition-colors group-hover:bg-tomato-600 group-focus-visible:bg-tomato-600 sm:size-10" aria-hidden="true">
                    <Play size={14} fill="currentColor" />
                </span>}
            </span>
            <span className={overlay ? 'absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 lg:gap-3 lg:p-5' : 'flex flex-col p-3.5 sm:p-4'}>
                <span className="min-w-0">
                    <span className="type-label block text-tomato-300">{film.category}</span>
                    <span className={`mt-1.5 block font-semibold leading-[1.1] tracking-tight text-pretty ${feature ? 'text-3xl lg:text-4xl' : showcase ? 'text-xl lg:text-2xl' : 'text-lg'}`}>{title}</span>
                </span>
                {overlay && <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/50 bg-black/45 text-white transition-colors group-hover:bg-tomato-600 group-focus-visible:bg-tomato-600 lg:size-11" aria-hidden="true">
                    <Play size={16} fill="currentColor" />
                </span>}
            </span>
        </button>
    );
}

export interface FilmSelectionProps { full?: boolean }

export function FilmSelection({ full = false }: FilmSelectionProps) {
    const [films, setFilms] = useState<Film[]>([]);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    const [selection, setSelection] = useState<{ film: Film; originImage: HTMLImageElement | null } | null>(null);
    const closeFilm = useCallback(() => setSelection(null), []);
    const selectFilm = (film: Film, originImage: HTMLImageElement | null) => setSelection({ film, originImage });

    useEffect(() => {
        const controller = new AbortController();
        async function loadFilms() {
            try {
                const response = await fetch('/films.json', { signal: controller.signal });
                if (!response.ok) throw new Error('Film catalog unavailable');
                const catalog: Film[] = await response.json();
                setFilms(catalog);
            } catch {
                if (!controller.signal.aborted) setFailed(true);
            }
        }
        void loadFilms();
        return () => controller.abort();
    }, [attempt]);

    const climateFilms = films.filter(film => film.series === climateSeries);
    const highlights = films.filter(film => film.highlight);
    const selectedService = groups.find(group => group.id === selection?.film.group)?.service;
    const Heading = full ? 'h1' : 'h2';
    const visibleGroups = full ? groups : groups.filter(group => group.id !== 'autorais' && group.id !== 'canal');

    return (
        <section id="galeria" aria-labelledby="film-gallery-title" className={`bg-gunmetal-950 text-soft-linen-50 ${full ? 'pb-16 pt-12 md:pt-20' : 'border-t border-white/10 py-14 md:py-20'}`}>
            <div id="filmes" className="mx-auto max-w-7xl px-5 sm:px-8">
                <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-white/15 pt-5 md:mb-10">
                    <div>
                        {!full && <p className="type-label mb-3 text-tomato-300">Produção audiovisual</p>}
                        <Heading id="film-gallery-title" className="type-heading">Filmes <span className="type-editorial">e vídeos.</span></Heading>
                        <p className="mt-3 max-w-lg text-base leading-relaxed text-gunmetal-300">Filmes institucionais, campanhas e coberturas produzidos no Ceará.</p>
                    </div>
                    {!full && <a href="/filmes/" className="inline-flex min-h-11 items-center gap-2 border-b border-white/30 text-sm font-semibold hover:border-tomato-400">Ver todos os vídeos <ArrowUpRight size={17} aria-hidden="true" /></a>}
                </header>

                {failed ? (
                    <p role="alert" className="py-8 text-soft-linen-200">Não foi possível carregar os vídeos. <button className="cursor-pointer underline" onClick={() => { setFailed(false); setAttempt(value => value + 1); }}>Tentar novamente</button></p>
                ) : (
                    <div aria-busy={films.length === 0}>
                        {films.length === 0 && <p role="status" className="py-10 text-gunmetal-300">Carregando vídeos…</p>}
                        {climateFilms.length > 0 && (
                            <section id={climateSeries} aria-labelledby="climate-films-title" className="mb-8 rounded-lg border border-white/15 bg-linear-to-br from-[#202923] via-[#171d19] to-[#111415] p-4 sm:p-6 lg:mb-10 lg:p-8">
                                <header className="mb-5 grid gap-4 sm:mb-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-8">
                                    <div>
                                        <p className="type-label mb-2 text-tomato-300">Documentários para a Prefeitura de Sobral</p>
                                        <h3 id="climate-films-title" className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">Jovens pelo <span className="type-editorial">Clima</span></h3>
                                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-gunmetal-200 sm:text-base">Duas edições que acompanham jovens criando soluções climáticas em bairros e distritos de Sobral.</p>
                                    </div>
                                    <p className="border-l-2 border-tomato-400 pl-3.5 text-sm font-medium leading-relaxed text-soft-linen-50 lg:my-1">{climateCredit}, nas duas edições.</p>
                                </header>
                                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                                    {climateFilms.map(film => (
                                        <li key={film.videoId} className="min-w-0">
                                            <FilmCard film={film} layout="feature" onSelect={selectFilm} />
                                        </li>
                                    ))}
                                </ul>
                                <footer className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-4">
                                    <p className="max-w-3xl text-sm leading-relaxed text-gunmetal-200">O programa recebeu financiamento do <strong className="font-semibold text-soft-linen-50">Fundo de Ação Climática Juvenil</strong> (Youth Climate Action Fund), promovido por Bloomberg Philanthropies, Cidades Unidas e Governos Locais (UCLG) e pelo Centro Bloomberg para Inovação Pública da Universidade Johns Hopkins.</p>
                                    <a href={quoteLink('um documentário', 'Jovens pelo Clima')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-tomato-300">Pedir orçamento para um documentário <ArrowUpRight size={16} aria-hidden="true" /></a>
                                    <a href="https://seuma.sobral.ce.gov.br/noticias/principais/programa-jovens-pelo-clima-de-sobral" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-soft-linen-50 underline decoration-white/40 underline-offset-4 hover:decoration-tomato-300">Sobre o programa <ArrowUpRight size={16} aria-hidden="true" /></a>
                                </footer>
                            </section>
                        )}
                        {!full && highlights.length > 0 && (
                            <div className="mb-8 md:mb-10">
                                <h3 className="mb-3 text-lg font-semibold tracking-tight sm:mb-4 sm:text-xl">Novos no portfólio</h3>
                                <ul className="-mx-5 grid snap-x snap-mandatory auto-cols-[min(74%,17rem)] grid-flow-col gap-3 overflow-x-auto scroll-px-5 px-5 pb-3 sm:mx-0 sm:grid-flow-row sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
                                    {highlights.map(film => (
                                        <li key={film.videoId} className="min-w-0 snap-start">
                                            <FilmCard film={film} layout="showcase" onSelect={selectFilm} />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <div className="mt-7 divide-y divide-white/15 border-y border-white/15 md:mt-10">
                            {visibleGroups.map(group => {
                                const entries = films.filter(film => film.group === group.id && film.series !== climateSeries);
                                if (entries.length === 0) return null;
                                const portrait = entries.every(film => film.vertical);

                                return (
                                    <details key={group.id} name="film-categories" className="group/collection">
                                        <summary className="flex min-h-23 cursor-pointer list-none items-center gap-3 py-3 focus-visible:-outline-offset-4 sm:gap-5 [&::-webkit-details-marker]:hidden">
                                            <img src={entries[0].image} alt="" loading="lazy" className="aspect-[4/3] w-18 shrink-0 rounded-sm object-cover object-[center_45%] sm:w-28" />
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-lg font-semibold leading-tight tracking-tight sm:text-2xl">{group.title}</span>
                                                <span className="mt-1 hidden text-sm text-gunmetal-300 sm:block">{group.description}</span>
                                                <span className="mt-1 block text-xs text-gunmetal-300 sm:hidden">{entries.length} {entries.length === 1 ? 'vídeo' : 'vídeos'}</span>
                                            </span>
                                            <span className="hidden text-sm text-gunmetal-300 sm:inline">{entries.length} {entries.length === 1 ? 'vídeo' : 'vídeos'}</span>
                                            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors group-open/collection:border-tomato-400">
                                                <ChevronDown size={18} aria-hidden="true" className="transition-transform group-open/collection:rotate-180" />
                                            </span>
                                        </summary>
                                        <ul className={`grid gap-3 pb-6 sm:gap-4 ${portrait ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                                            {entries.map(film => <li key={film.videoId}><FilmCard film={film} layout={portrait ? 'portrait' : 'standard'} onSelect={selectFilm} /></li>)}
                                        </ul>
                                    </details>
                                );
                            })}
                        </div>
                    </div>
                )}
                {!full && <div className="mt-7"><a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="action-button">Consultar disponibilidade <ArrowUpRight size={16} aria-hidden="true" /></a></div>}
            </div>
            {selection && <ProjectDialog {...selection.film} service={selectedService} credit={selection.film.series === climateSeries ? climateCredit : undefined} playVideo gallery={full ? undefined : 'reels'} originImage={selection.originImage} onClose={closeFilm} />}
        </section>
    );
}
