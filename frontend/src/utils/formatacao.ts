export function formatarValor(valorCentavos: number) {
    return (valorCentavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarData(data: string) {
    return new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}
