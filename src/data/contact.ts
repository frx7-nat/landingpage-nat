export function quoteLink(service = 'um vídeo', project?: string) {
    const reference = project ? ` Vi “${project}” no seu portfólio.` : '';
    const message = `Oi, Natalier! Quero um orçamento para ${service}.${reference}\nMeu projeto: ___\nCidade: ___\nData ou prazo: ___`;
    return `https://wa.me/5588992249229?text=${encodeURIComponent(message)}`;
}
