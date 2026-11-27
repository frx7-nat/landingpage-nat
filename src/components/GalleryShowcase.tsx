import { ArrowUpRight, ChevronDown } from 'lucide-react';

const categorias = [
    { id: 'eventos', nome: 'Eventos' },
    { id: 'marketing', nome: 'Marketing' },
    { id: 'cerimonias', nome: 'Cerimônias' },
    { id: 'esportes', nome: 'Esportes' },
];

export function GalleryShowcase() {
    return (
        <section aria-labelledby="gallery-showcase-title" className="border-t border-white/15 pb-9 pt-6">
            <header className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
                <h4 id="gallery-showcase-title" className="text-xl font-semibold tracking-tight">Coberturas fotográficas</h4>
                <a href="/galeria/" className="inline-flex min-h-11 items-center gap-2 text-sm">Ver galeria de fotos <ArrowUpRight size={16} aria-hidden="true" /></a>
            </header>

            <div className="grid gap-2 lg:hidden">
                {categorias.map(cat => (
                    <details key={cat.id} name="home-gallery" className="group overflow-hidden rounded-sm border border-white/15 bg-gunmetal-950">
                        <summary data-cover={cat.id} className="relative flex min-h-19 cursor-pointer list-none items-center justify-between overflow-hidden px-4 focus-visible:-outline-offset-4 [&::-webkit-details-marker]:hidden">
                            <img src={`/galeria/fotos/${cat.id}/${cat.id}-01.jpg`} alt="" loading="lazy" className="gallery-cover absolute inset-0 h-full w-full object-cover opacity-60" />
                            <span className="absolute inset-0 bg-linear-to-r from-black/90 via-black/40 to-black/30" />
                            <span className="relative text-lg font-semibold tracking-tight">{cat.nome}</span>
                            <span className="relative grid size-10 place-items-center rounded-full border border-white/45 bg-black/35">
                                <ChevronDown size={17} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                            </span>
                        </summary>
                        <div className="border-t border-white/15 p-3">
                            <div className="grid h-[clamp(106px,36vw,235px)] grid-cols-[1.5fr_1fr_1fr] gap-1.5">
                                {['01', '02', '03'].map(numero => (
                                    <img key={numero} src={`/galeria/fotos/${cat.id}/${cat.id}-${numero}.jpg`} alt="" loading="lazy" className="h-full min-h-0 w-full min-w-0 rounded-xs object-cover" />
                                ))}
                            </div>
                            <a href={`/galeria/#${cat.id}`} className="mt-2 flex min-h-11 items-center justify-between gap-3 px-1 font-medium">
                                Ver fotos de {cat.nome.toLowerCase()} <ArrowUpRight size={17} aria-hidden="true" />
                            </a>
                        </div>
                    </details>
                ))}
            </div>

            <div className="hidden grid-cols-4 gap-3 lg:grid">
                {categorias.map(cat => (
                    <a key={cat.id} href={`/galeria/#${cat.id}`} data-cover={cat.id} className="group relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-sm bg-gunmetal-950 p-4 focus-visible:-outline-offset-4">
                        <img src={`/galeria/fotos/${cat.id}/${cat.id}-01.jpg`} alt="" loading="lazy" className="gallery-cover absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                        <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/15 to-transparent" />
                        <span className="flex w-full items-center justify-between gap-2 text-lg font-semibold tracking-tight xl:text-xl">
                            {cat.nome} <ArrowUpRight size={17} aria-hidden="true" />
                        </span>
                    </a>
                ))}
            </div>
        </section>
    );
}
