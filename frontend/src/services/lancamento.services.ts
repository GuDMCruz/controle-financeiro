import { Lancamento, LancamentoDTO } from "../tipos/lancamento";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL;

export async function listarLancamentos(mes: string): Promise<Lancamento[]> {

    const response = await fetch(`${API_URL}/lancamentos?mes=${mes}`, {
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Erro ao buscar lançamentos");
    }

    return response.json();
}

export async function criarLancamento(dados: LancamentoDTO): Promise<Lancamento> {

    const response = await fetch(`${API_URL}/lancamentos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(dados),
    });

    if (!response.ok) {
        throw new Error("Erro ao criar lançamento");
    }

    return response.json();
}

export async function atualizarLancamento(id: number, dados: LancamentoDTO): Promise<Lancamento> {

    const response = await fetch(`${API_URL}/lancamentos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(dados),
    });

    if (!response.ok) {
        throw new Error("Erro ao atualizar lançamento");
    }

    return response.json();
}

export async function excluirLancamento(id: number): Promise<void> {

    const response = await fetch(`${API_URL}/lancamentos/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Erro ao excluir lançamento");
    }
}
