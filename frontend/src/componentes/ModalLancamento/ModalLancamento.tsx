"use client"

import React, { useState } from "react";
import { toast } from "sonner"
import { lancamentoSchema } from "@/src/schemas/lancamento.schema";
import { Lancamento, LancamentoDTO, TipoLancamento } from "@/src/tipos/lancamento";
import "./ModalLancamento.css";

const CATEGORIAS = ["Alimentação", "Moradia", "Transporte", "Lazer", "Saúde", "Estudos", "Trabalho", "Outros"];

interface ModalLancamentoProps {
    lancamento: Lancamento | null;
    tipoPadrao: TipoLancamento;
    onSalvar: (dados: LancamentoDTO) => void;
    onFechar: () => void;
}

export default function ModalLancamento({ lancamento, tipoPadrao, onSalvar, onFechar }: ModalLancamentoProps) {

    const [descricao, setDescricao] = useState(lancamento?.descricao ?? "");
    const [valor, setValor] = useState(lancamento ? (lancamento.valorCentavos / 100).toFixed(2).replace(".", ",") : "");
    const [tipo, setTipo] = useState<TipoLancamento>(lancamento?.tipo ?? tipoPadrao);
    const [categoria, setCategoria] = useState(lancamento?.categoria ?? "");
    const [data, setData] = useState(lancamento ? lancamento.data.slice(0, 10) : "");

    const handleSubmit = (e: React.SyntheticEvent) => {

        e.preventDefault();

        const result = lancamentoSchema.safeParse({
            descricao,
            valor,
            tipo,
            categoria,
            data,
        });

        if (!result.success) {
            toast.error(result.error.issues[0].message);
            return;
        }

        onSalvar({
            descricao: descricao.trim(),
            valorCentavos: Math.round(Number(valor.replace(",", ".")) * 100),
            tipo,
            categoria,
            data: `${data}T00:00:00.000Z`,
        });
    }

    return (
        <div className="modal-fundo">
            <section className="modal-caixa" role="dialog" aria-labelledby="modal-titulo">
                <h2 id="modal-titulo">{lancamento ? "Editar lançamento" : "Novo lançamento"}</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="modal-tipo">Tipo</label>
                    <select id="modal-tipo" value={tipo} onChange={(e) => setTipo(e.target.value as TipoLancamento)}>
                        <option value="RECEITA">Receita</option>
                        <option value="DESPESA">Despesa</option>
                    </select>

                    <label htmlFor="modal-descricao">Descrição</label>
                    <input
                        id="modal-descricao"
                        type="text"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        placeholder="Ex.: Mercado"
                    />

                    <div className="modal-linha">
                        <div className="modal-campo">
                            <label htmlFor="modal-valor">Valor (R$)</label>
                            <input
                                id="modal-valor"
                                type="text"
                                inputMode="decimal"
                                value={valor}
                                onChange={(e) => setValor(e.target.value)}
                                placeholder="0,00"
                            />
                        </div>
                        <div className="modal-campo">
                            <label htmlFor="modal-data">Data</label>
                            <input
                                id="modal-data"
                                type="date"
                                value={data}
                                onChange={(e) => setData(e.target.value)}
                            />
                        </div>
                    </div>

                    <label htmlFor="modal-categoria">Categoria</label>
                    <select id="modal-categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                        <option value="">Selecione</option>
                        {CATEGORIAS.map((nome) => (
                            <option key={nome} value={nome}>{nome}</option>
                        ))}
                    </select>

                    <div className="modal-botoes">
                        <button type="button" className="modal-cancelar" onClick={onFechar}>Cancelar</button>
                        <button type="submit" className="modal-salvar">Salvar</button>
                    </div>
                </form>
            </section>
        </div>
    )
}
