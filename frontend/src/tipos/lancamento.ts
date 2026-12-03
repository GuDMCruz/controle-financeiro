export type TipoLancamento = "RECEITA" | "DESPESA";

export interface Lancamento {
    id: number;
    descricao: string;
    valorCentavos: number;
    tipo: TipoLancamento;
    categoria: string;
    data: string;
    createdAt: string;
    userId: number;
}

export type LancamentoDTO = Omit<Lancamento, "id" | "userId" | "createdAt">;
