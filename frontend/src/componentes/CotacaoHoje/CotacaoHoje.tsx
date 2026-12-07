"use client";
import { useEffect, useState } from "react";
import "./CotacaoHoje.css";

function formatarMoeda(valor: string) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(valor));
}

export default function CotacaoHoje() {
  const [dolar, setDolar] = useState("");
  const [euro, setEuro] = useState("");

  useEffect(() => {
    async function buscarCotacoes() {
      try {
        const resposta = await fetch(
          "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL",
        );

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar as cotações");
        }

        const dados = await resposta.json();

        setDolar(dados.USDBRL.bid);
        setEuro(dados.EURBRL.bid);
      } catch (erro) {
        console.error("Erro ao buscar cotações:", erro);
      }
    }

    buscarCotacoes();
  }, []);

  return (
    <section className="cotacao">
      <h2>Cotação de hoje</h2>

      <div className="cotacao-linha">
        <span>US$ 1</span>
        <strong>{dolar ? formatarMoeda(dolar) : "R$ --,--"}</strong>
      </div>

      <div className="cotacao-linha">
        <span>€ 1</span>
        <strong>{euro ? formatarMoeda(euro) : "R$: --,--"}</strong>
      </div>

      <p>Via AwesomeAPI</p>
    </section>
  );
}
