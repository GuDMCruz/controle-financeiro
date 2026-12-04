import { Lancamento } from "@/src/tipos/lancamento";
import { formatarData, formatarValor } from "@/src/utils/formatacao";
import "./TabelaLancamentos.css";

interface TabelaLancamentosProps {
    lancamentos: Lancamento[];
    onEditar: (lancamento: Lancamento) => void;
    onExcluir: (lancamento: Lancamento) => void;
}

export default function TabelaLancamentos({ lancamentos, onEditar, onExcluir }: TabelaLancamentosProps) {

    if (lancamentos.length === 0) {
        return <p className="tabela-vazio">Nenhum lançamento neste mês.</p>;
    }

    return (
        <table className="tabela-lancamentos">
            <thead>
                <tr>
                    <th>Data</th>
                    <th>Descrição</th>
                    <th>Categoria</th>
                    <th className="tabela-coluna-valor">Valor</th>
                    <th className="tabela-coluna-acoes">Ações</th>
                </tr>
            </thead>
            <tbody>
                {lancamentos.map((lancamento) => (
                    <tr key={lancamento.id}>
                        <td>{formatarData(lancamento.data)}</td>
                        <td>{lancamento.descricao}</td>
                        <td>{lancamento.categoria}</td>
                        <td className="tabela-coluna-valor">{formatarValor(lancamento.valorCentavos)}</td>
                        <td className="tabela-coluna-acoes">
                            <button
                                type="button"
                                className="tabela-botao"
                                onClick={() => onEditar(lancamento)}
                                aria-label={`Editar ${lancamento.descricao}`}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B5B51" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 20h4L19 9l-4-4L4 16z" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                className="tabela-botao"
                                onClick={() => onExcluir(lancamento)}
                                aria-label={`Excluir ${lancamento.descricao}`}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                                </svg>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
