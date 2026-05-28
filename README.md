# Natalier Júnior | Landing Page

Landing page moderna e responsiva desenvolvida para apresentar o portfólio de serviços do fotógrafo e produtor audiovisual Natalier Júnior. Site disponível em **[natalierjunior.com.br](https://www.natalierjunior.com.br/)**.

## 🚀 Tecnologias Utilizadas

*   **[React 19](https://react.dev/)** — Biblioteca JavaScript para construção da interface de usuário.
*   **[TypeScript](https://www.typescriptlang.org/)** — Superset tipado do JavaScript para maior segurança no código.
*   **[Vite](https://vitejs.dev/)** — Ferramenta de build extremamente rápida.
*   **[Tailwind CSS v4](https://tailwindcss.com/)** — Framework CSS utilitário para estilização rápida e responsiva.
*   **[GSAP](https://gsap.com/)** — Biblioteca de animações de alta performance para a web.
*   **[Lucide React](https://lucide.dev/)** — Biblioteca de ícones consistentes em SVG.

## 🎨 Design e UI/UX

*   **Estética dark premium** — Combinação de backgrounds escuros (`#0b0b0b`) com accent laranja (`#FF5722`) e esquema de cores personalizado (gunmetal, platinum, soft-linen, tomato, fern).
*   **Tipografia** — Sistema tipográfico com múltiplas famílias: *Barlow* (corpo), *Bebas Neue* (títulos), *Barlow Condensed* (labels), *Inter* e *Plus Jakarta Sans*.
*   **Responsividade** — Totalmente funcional em dispositivos móveis, tablets e monitores widescreen.
*   **Navegação** — Navbar fixa com menu hamburger mobile, scroll suave entre seções e links para as principais áreas do site.
*   **Animações** — Carrossel automático com controles, marquee infinito de parceiros, micro-interações em hover e animações CSS customizadas (char-fade-in, glow-pulse, orb-drift).
*   **SEO** — Schema.org estruturado (JSON-LD), Open Graph, Twitter Cards, sitemap.xml, robots.txt, Google Analytics e meta tags geo-localizadas.

## 🛠️ Como rodar o projeto localmente

### Pré-requisitos
*   [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
*   [npm](https://www.npmjs.com/)

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/rlsgabriella/landingpage-nat.git
    ```
2.  Acesse o diretório do projeto:
    ```bash
    cd landingpage-nat
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```
4.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```
5.  Acesse no navegador em `http://localhost:5173/`.

### Build de produção

```bash
npm run build
npm run preview
```

## 📁 Estrutura de Arquivos

```
src/
├── components/
│   ├── Navbar.tsx         # Navbar fixa com menu mobile e scroll suave
│   ├── Hero.tsx           # Primeira dobra com vídeo de fundo
│   ├── ValueProp.tsx      # Proposta de valor
│   ├── Categories.tsx     # Categorias de serviço (Fotografia, Vídeo, Consultoria, Esportiva)
│   ├── Portfolio.tsx      # Grid de projetos e documentários
│   ├── SportsProject.tsx  # Seção FRX — fotografia esportiva com carrossel de 10 imagens
│   ├── BrandsMarquee.tsx  # Marquee infinito com logos de parceiros e clientes
│   ├── Testimonials.tsx   # Carrossel de avaliações
│   ├── About.tsx          # Seção Sobre com biografia
│   └── Offer.tsx          # CTA final (contato WhatsApp)
├── App.tsx                # Componente principal com footer
├── App.css                # Estilos do App
├── index.css              # Tailwind CSS v4, tema customizado e animações
├── fonts.css              # Importações de fontes (@fontsource)
└── main.tsx               # Ponto de entrada do React

public/
├── about-natalier.jpg
├── background-frx.jpeg    # Background da seção FRX
├── IMG-1.jpeg … IMG-10.jpeg  # Galeria de fotografia esportiva
├── logo-*.png             # Logos de parceiros (Alan Wells, Café Jeri, Bloomberg, etc.)
├── icone-site.ico         # Favicon do site
├── robots.txt             # Configuração de indexação
└── sitemap.xml            # Sitemap para Google
```

## 🔍 SEO e Indexação

O projeto conta com uma estratégia completa de SEO:

*   **Schema.org JSON-LD** — Dados estruturados para Organization (ProfessionalService), FAQ, VideoObject, ItemList (portfólio) e BreadcrumbList.
*   **Meta tags** — Open Graph e Twitter Cards com título, descrição e imagem otimizados.
*   **Geo-tags** — `geo.placename`, `geo.position`, `geo.region` e `ICBM` para busca local (Sobral, Fortaleza, Ceará).
*   **Sitemap e Robots** — `sitemap.xml` e `robots.txt` configurados para indexação completa.
*   **Google Analytics** — Script de tracking integrado ao `<head>`.

Desenvolvido com 🤍 para o portfólio visual do Natalier Júnior.
