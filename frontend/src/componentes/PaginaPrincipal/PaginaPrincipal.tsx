"use client"

import { useEffect, useState } from "react";
import { toast } from "sonner"
import { Lancamento, LancamentoDTO, TipoLancamento } from "@/src/tipos/lancamento";
import { formatarValor } from "@/src/utils/formatacao";
import { Usuario } from "@/src/tipos/auth";
import { atualizarLancamento, criarLancamento, excluirLancamento, listarLancamentos } from "@/src/services/lancamento.services";
import Sidebar from "@/src/componentes/Sidebar/Sidebar";
import TabelaLancamentos from "@/src/componentes/TabelaLancamentos/TabelaLancamentos";
import GraficoCategorias from "@/src/componentes/GraficoCategorias/GraficoCategorias";
import ModalLancamento from "@/src/componentes/ModalLancamento/ModalLancamento";
import "./PaginaPrincipal.css";
import { userAgent } from "next/server";
import { buscarUsuarioLogado } from "@/src/services/auth.services";

interface PaginaPrincipalProps {
    anoInicial: number;
    mesInicial: number;
}

export default function PaginaPrincipal({ anoInicial, mesInicial }: PaginaPrincipalProps) {

    const [ano, setAno] = useState(anoInicial);
    const [mes, setMes] = useState(mesInicial);
    const [abaSelecionada, setAbaSelecionada] = useState<TipoLancamento>("DESPESA");
    const [lancamentosDoMes, setLancamentosDoMes] = useState<Lancamento[]>([]);
    const [modalAberto, setModalAberto] = useState(false);
    const [lancamentoEmEdicao, setLancamentoEmEdicao] = useState<Lancamento | null>(null);

    const anoMes = `${ano}-${String(mes + 1).padStart(2, "0")}`;

    const [versaoDados, setVersaoDados] = useState(0);

    useEffect(() => {
        let cancelado = false;

        listarLancamentos(anoMes)
            .then((lancamentos) => {
                if (!cancelado) {
                    setLancamentosDoMes(lancamentos);
                }
            })
            .catch(() => {
                toast.error("Erro ao carregar os lançamentos");
            });

        return () => {
            cancelado = true;
        };
    }, [anoMes, versaoDados]);

    const [usuario, setUsuario] = useState<Usuario | null>(null);

    useEffect(() => {
        buscarUsuarioLogado()
            .then(setUsuario)
            .catch(() => toast.error("Erro ao carregar o usuário"));
    }, []);

    const recarregarLancamentos = () => {
        setVersaoDados(versaoDados + 1);
    }

    const mesAnterior = () => {
        if (mes === 0) {
            setMes(11);
            setAno(ano - 1);
        } else {
            setMes(mes - 1);
        }
    }

    const proximoMes = () => {
        if (mes === 11) {
            setMes(0);
            setAno(ano + 1);
        } else {
            setMes(mes + 1);
        }
    }

    const abrirNovoLancamento = () => {
        setLancamentoEmEdicao(null);
        setModalAberto(true);
    }

    const abrirEdicao = (lancamento: Lancamento) => {
        setLancamentoEmEdicao(lancamento);
        setModalAberto(true);
    }

    const salvarLancamento = async (dados: LancamentoDTO) => {
        try {
            if (lancamentoEmEdicao) {
                await atualizarLancamento(lancamentoEmEdicao.id, dados);
                toast.success("Lançamento atualizado com sucesso");
            } else {
                await criarLancamento(dados);
                toast.success("Lançamento criado com sucesso");
            }

            setModalAberto(false);
            recarregarLancamentos();
        } catch {
            toast.error("Erro ao salvar o lançamento");
        }
    }

    const removerLancamento = async (lancamento: Lancamento) => {
        if (!window.confirm(`Deseja excluir "${lancamento.descricao}"?`)) {
            return;
        }

        try {
            await excluirLancamento(lancamento.id);
            toast.success("Lançamento excluído com sucesso");
            recarregarLancamentos();
        } catch {
            toast.error("Erro ao excluir o lançamento");
        }
    }

    const lancamentosDaAba = lancamentosDoMes.filter((lancamento) => lancamento.tipo === abaSelecionada);

    const totalReceitas = lancamentosDoMes
        .filter((lancamento) => lancamento.tipo === "RECEITA")
        .reduce((soma, lancamento) => soma + lancamento.valorCentavos, 0);

    const despesasDoMes = lancamentosDoMes.filter((lancamento) => lancamento.tipo === "DESPESA");
    const totalDespesas = despesasDoMes.reduce((soma, lancamento) => soma + lancamento.valorCentavos, 0);

    const saldo = totalReceitas - totalDespesas;

    const nomeMes = new Date(ano, mes).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    const nomeMesFormatado = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

    return (
        <div className="principal-layout">
            <Sidebar />

            <div className="principal-pagina">
                <header className="principal-cabecalho">
                    <div className="principal-saudacao">
                        {usuario && (
                            <p>Olá, {usuario.username}!</p>
                        )}
                        <h1>Lançamentos</h1>
                    </div>
                    <div className="principal-seletor-mes">
                        <button type="button" onClick={mesAnterior} aria-label="Mês anterior">‹</button>
                        <span>{nomeMesFormatado}</span>
                        <button type="button" onClick={proximoMes} aria-label="Próximo mês">›</button>
                    </div>
                </header>

                <section className="principal-cards">
                    <div className="principal-card">
                        <span>Receitas</span>
                        <strong className="principal-valor-receita">{formatarValor(totalReceitas)}</strong>
                    </div>
                    <div className="principal-card">
                        <span>Despesas</span>
                        <strong className="principal-valor-despesa">{formatarValor(totalDespesas)}</strong>
                    </div>
                    <div className="principal-card principal-card-saldo">
                        <span>Saldo do mês</span>
                        <strong>{formatarValor(saldo)}</strong>
                    </div>
                </section>

                <div className="principal-barra">
                    <div className="principal-abas">
                        <button
                            type="button"
                            className={abaSelecionada === "RECEITA" ? "principal-aba principal-aba-ativa" : "principal-aba"}
                            onClick={() => setAbaSelecionada("RECEITA")}
                        >
                            Receita
                        </button>
                        <button
                            type="button"
                            className={abaSelecionada === "DESPESA" ? "principal-aba principal-aba-ativa" : "principal-aba"}
                            onClick={() => setAbaSelecionada("DESPESA")}
                        >
                            Despesa
                        </button>
                    </div>

                    <button type="button" className="principal-adicionar" onClick={abrirNovoLancamento}>
                        + Adicionar
                    </button>
                </div>

                <div className="principal-conteudo">
                    <section className="principal-painel">
                        <TabelaLancamentos
                            lancamentos={lancamentosDaAba}
                            onEditar={abrirEdicao}
                            onExcluir={removerLancamento}
                        />
                    </section>

                    <GraficoCategorias despesas={despesasDoMes} />
                </div>
            </div>

            {modalAberto && (
                <ModalLancamento
                    key={lancamentoEmEdicao?.id ?? "novo"}
                    lancamento={lancamentoEmEdicao}
                    tipoPadrao={abaSelecionada}
                    onSalvar={salvarLancamento}
                    onFechar={() => setModalAberto(false)}
                />
            )}
        </div>
    )
}
