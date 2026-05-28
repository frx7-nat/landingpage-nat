import { Star, ChevronLeft, ChevronRight, ShieldCheck, MapPin } from 'lucide-react';

const googleReviewUrl = 'https://www.google.com/search?sca_esv=f21e304c56ab1b64&authuser=6&sxsrf=ANbL-n6sZKzEen8Inls7yeWxuqWZo6nGzg%3A1779735996690&q=Natalier%20J%C3%BAnior%20-%20Fot%C3%B3grafo%20e%20Videomaker&stick=H4sIAAAAAAAAAONgU1I1qEg0tEw2NDQ1N0xJtDBITTK1MqhISkw2TjQxNE8yNjFKSzNOW8Sq5ZdYkpiTmVqk4HV4V15mfpGCroJbfsnhzelFiWn5CqkKYZkpqfm5idmpRQDZ-7TWVgAAAA&mat=Cc-Vrd6JGp4b&ved=2ahUKEwiOvYGfkdWUAxV5O7kGHS5oEO8QrMcEegQIDxAC#mpd=~1990057264793097679/customers/reviews';
const fornecedorPdfUrl = 'https://www.sobral.ce.gov.br/diario/public/files/diario/DOM2030_26-03-2025.pdf';
const googleMapsEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.365!2d-40.3486!3d-3.6895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x1b9e1a89dead95cf!2sNatalier+J%C3%BAnior!5e0!3m2!1spt-BR!2sbr!4v1700000000000';
import { useRef } from 'react';

const testimonials = [
    {
        quote: "Recomendo com segurança. Profissional extremamente competente, organizado e comprometido com prazos. Sensível ao que a marca deseja comunicar, entrega em fotos e vídeos exatamente a essência do momento, com qualidade impecável e alto nível de profissionalismo.",
        name: "Camila Mesquita",
        role: "Founder da Causei Moda Fitness"
    },
    {
        quote: "O fotógrafo que transforma as fotos em emoções. O melhor fotógrafo esportivo da região. 👏🏻👏🏻👏🏻.",
        name: "Valdir Júnior",
        role: "Coach Crossfit e Hyrox"
    },
    {
        quote: "Superou minhas expectativas em todos os aspectos. Atendimento profissional, organização impecável e muita atenção aos detalhes. O resultado final apresentou alta qualidade técnica e sensibilidade artística. Recomendo com confiança.",
        name: "Mariana Ximenes",
        role: "Engenheira Civil"
    },
    {
        quote: "Excelência na qualidade das fotos e rapidez na entrega! Somente elogios ao serviço como um todo 👏🏻.",
        name: "Luana da Silva Dias",
        role: "Advogada"
    },
    {
        quote: "Trabalho excelente, sempre que contrato me impressiono com a capacidade de entender e traduzir aquilo que eu peço como uma obra de arte, sempre que preciso de material recorro ao Natalier pela excelência e simpatia!",
        name: "Ana Luísa Tell",
        role: "Social Media em Sobral"
    }
];

export default function Testimonials() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = window.innerWidth > 640 ? 424 : window.innerWidth * 0.85; // card width + gap
            const currentScroll = scrollContainerRef.current.scrollLeft;

            scrollContainerRef.current.scrollTo({
                left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-24 bg-soft-linen-50 overflow-hidden relative" id="avaliacoes">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-barlow-condensed font-bold text-tomato-600 tracking-wider uppercase mb-3">Avaliações reais no Google</h2>
                    <h3 className="text-4xl md:text-5xl font-bebas font-normal tracking-wide uppercase text-gunmetal-900">A voz de quem confia</h3>

                    <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
                        <a
                            href={googleReviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gunmetal-200 rounded-full px-5 py-2.5 hover:bg-white transition-all duration-300 shadow-sm"
                        >
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="#f06542" className="text-tomato-400" />
                                ))}
                            </div>
                            <span className="text-gunmetal-900 font-barlow-condensed font-bold text-sm tracking-wider uppercase">5.0 no Google</span>
                        </a>
                        <a
                            href={fornecedorPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gunmetal-200 rounded-full px-5 py-2.5 hover:bg-white transition-all duration-300 shadow-sm"
                        >
                            <ShieldCheck size={16} className="text-fern-500" />
                            <span className="text-gunmetal-900 font-barlow-condensed font-bold text-sm tracking-wider uppercase">Fornecedor Municipal Sobral</span>
                        </a>
                    </div>
                </div>

                {/* Auto-scrolling carousel setup for reviews - simplified grid for now */}
                <div
                    ref={scrollContainerRef}
                    className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 hide-scrollbar scroll-smooth relative z-10"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {/* Google Maps */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-platinum-100 flex-none w-[85vw] sm:w-[400px] snap-center flex flex-col relative hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin size={18} className="text-tomato-500" />
                            <span className="font-barlow-condensed font-bold text-xs text-gunmetal-500 tracking-wider uppercase">Área de Atuação</span>
                        </div>
                        <div className="relative flex-grow rounded-2xl overflow-hidden min-h-[280px] sm:min-h-[320px]">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={googleMapsEmbedUrl}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Área de Atuação - Sobral e Fortaleza"
                            ></iframe>
                        </div>
                        <div className="border-t border-platinum-100 pt-4 mt-4">
                            <p className="font-barlow-condensed font-bold uppercase tracking-wider text-gunmetal-900">Sobral & Fortaleza, CE</p>
                            <p className="text-sm font-barlow font-normal text-gunmetal-500 mt-1">Atendimento em todo o Ceará</p>
                        </div>
                    </div>

                    {testimonials.map((test, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-platinum-100 flex-none w-[85vw] sm:w-[400px] snap-center flex flex-col relative hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} fill="#f06542" className="text-tomato-400" />
                                ))}
                            </div>
                            <p className="text-gunmetal-700 italic font-barlow font-normal mb-8 leading-relaxed flex-grow">
                                "{test.quote}"
                            </p>
                            <div className="border-t border-platinum-100 pt-6 mt-auto">
                                <p className="font-barlow-condensed font-bold uppercase tracking-wider text-gunmetal-900">{test.name}</p>
                                <p className="text-sm font-barlow font-normal text-gunmetal-500 mt-1">{test.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-center items-center mt-6 gap-6 relative z-20">
                    <button
                        onClick={() => scroll('left')}
                        className="w-14 h-14 rounded-full bg-gunmetal-900 text-white flex items-center justify-center hover:bg-gunmetal-800 hover:scale-105 active:scale-95 transition-all shadow-md group border border-gunmetal-900 cursor-pointer"
                        aria-label="Avaliação anterior"
                    >
                        <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
                    </button>

                    {/* Visual hint for scrolling on desktop */}
                    <div className="hidden md:flex w-24 h-1 bg-platinum-200 rounded-full overflow-hidden">
                        <div className="w-1/3 h-full bg-gunmetal-900 rounded-full animate-pulse"></div>
                    </div>

                    <button
                        onClick={() => scroll('right')}
                        className="w-14 h-14 rounded-full bg-gunmetal-900 text-white flex items-center justify-center hover:bg-gunmetal-800 hover:scale-105 active:scale-95 transition-all shadow-md group border border-gunmetal-900 cursor-pointer"
                        aria-label="Próxima avaliação"
                    >
                        <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </section>
    );
}
