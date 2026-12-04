"use client"

import { useState } from "react";
import { Lancamento } from "@/src/tipos/lancamento";
import { formatarValor } from "@/src/utils/formatacao";
import "./GraficoCategorias.css";

const CORES = ["#093B2B", "#8CC63F", "#E0B400", "#B5473A", "#4FB8D6", "#7B5EA7"];
const CENTRO = 80;
const RAIO = 60;

function pontoNoCirculo(angulo: number) {
    const radianos = ((angulo - 90) * Math.PI) / 180;
    return {
        x: CENTRO + RAIO * Math.cos(radianos),
        y: CENTRO + RAIO * Math.sin(radianos),
    };
}

function desenharArco(anguloInicio: number, anguloFim: number) {
    const inicio = pontoNoCirculo(anguloInicio);
    const fim = pontoNoCirculo(anguloFim);
    const arcoGrande = anguloFim - anguloInicio > 180 ? 1 : 0;
    return `M ${inicio.x} ${inicio.y} A ${RAIO} ${RAIO} 0 ${arcoGrande} 1 ${fim.x} ${fim.y}`;
}

interface GraficoCategoriasProps {
    despesas: Lancamento[];
}

export default function GraficoCategorias({ despesas }: GraficoCategoriasProps) {

    const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>(null);

    const total = despesas.reduce((soma, despesa) => soma + despesa.valorCentavos, 0);

    const totalPorCategoria: Record<string, number> = {};
    for (const despesa of despesas) {
        totalPorCategoria[despesa.categoria] = (totalPorCategoria[despesa.categoria] ?? 0) + despesa.valorCentavos;
    }

    const categoriasOrdenadas = Object.entries(totalPorCategoria).sort((a, b) => b[1] - a[1]);

    const fatias = categoriasOrdenadas.map(([categoria, valor], indice) => {
        const valorAntes = categoriasOrdenadas
            .slice(0, indice)
            .reduce((soma, [, valorCategoria]) => soma + valorCategoria, 0);

        return {
            categoria,
            valor,
            porcentagem: Math.round((valor / total) * 100),
            cor: CORES[indice % CORES.length],
            anguloInicio: (valorAntes / total) * 360,
            anguloFim: ((valorAntes + valor) / total) * 360,
        };
    });

    const fatiaAtiva = fatias.find((fatia) => fatia.categoria === categoriaAtiva);

    const classeDaFatia = (categoria: string) => {
        if (categoriaAtiva === null) return "grafico-fatia";
        return categoria === categoriaAtiva ? "grafico-fatia" : "grafico-fatia grafico-fatia-apagada";
    }

    return (
        <section className="grafico-painel">
            <h2>Despesas por categoria</h2>

            {total === 0 ? (
                <p className="grafico-vazio">Nenhuma despesa neste mês.</p>
            ) : (
                <>
                    <div className="grafico-rosca">
                        <svg width="190" height="190" viewBox="0 0 160 160" role="img" aria-label="Gráfico de despesas por categoria">
                            {fatias.map((fatia) =>
                                fatias.length === 1 ? (
                                    <circle
                                        key={fatia.categoria}
                                        className={classeDaFatia(fatia.categoria)}
                                        cx={CENTRO}
                                        cy={CENTRO}
                                        r={RAIO}
                                        fill="none"
                                        stroke={fatia.cor}
                                        strokeWidth="22"
                                        onMouseEnter={() => setCategoriaAtiva(fatia.categoria)}
                                        onMouseLeave={() => setCategoriaAtiva(null)}
                                    />
                                ) : (
                                    <path
                                        key={fatia.categoria}
                                        className={classeDaFatia(fatia.categoria)}
                                        d={desenharArco(fatia.anguloInicio, fatia.anguloFim)}
                                        fill="none"
                                        stroke={fatia.cor}
                                        strokeWidth="22"
                                        onMouseEnter={() => setCategoriaAtiva(fatia.categoria)}
                                        onMouseLeave={() => setCategoriaAtiva(null)}
                                    />
                                )
                            )}
                        </svg>

                        <div className="grafico-centro">
                            {fatiaAtiva ? (
                                <>
                                    <span>{fatiaAtiva.categoria}</span>
                                    <strong>{formatarValor(fatiaAtiva.valor)}</strong>
                                    <span>{fatiaAtiva.porcentagem}%</span>
                                </>
                            ) : (
                                <>
                                    <span>Total</span>
                                    <strong>{formatarValor(total)}</strong>
                                </>
                            )}
                        </div>
                    </div>

                    <ul className="grafico-legenda">
                        {fatias.map((fatia) => (
                            <li
                                key={fatia.categoria}
                                className={categoriaAtiva !== null && fatia.categoria !== categoriaAtiva ? "grafico-legenda-apagada" : ""}
                                onMouseEnter={() => setCategoriaAtiva(fatia.categoria)}
                                onMouseLeave={() => setCategoriaAtiva(null)}
                            >
                                <span className="grafico-cor" style={{ backgroundColor: fatia.cor }} />
                                <span className="grafico-nome">{fatia.categoria}</span>
                                <strong>{fatia.porcentagem}%</strong>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    )
}
