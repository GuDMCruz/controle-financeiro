import { prisma } from "../prisma/client";

interface DadosLancamento {
  descricao: string;
  valorCentavos: number;
  tipo: string;
  categoria: string;
  data: string;
}

function validar(dados: DadosLancamento) {
  if (!dados.descricao || dados.descricao.trim() === "") {
    throw new Error("Descrição obrigatória!");
  }

  if (!Number.isInteger(dados.valorCentavos) || dados.valorCentavos <= 0) {
    throw new Error("Valor inválido!");
  }

  if (dados.tipo !== "RECEITA" && dados.tipo !== "DESPESA") {
    throw new Error("Tipo inválido!");
  }

  if (!dados.categoria) {
    throw new Error("Categoria obrigatória!");
  }

  if (!dados.data || isNaN(new Date(dados.data).getTime())) {
    throw new Error("Data inválida!");
  }
}

export class LancamentoService {
  async listar(userId: number, mes?: string) {
    const filtro: { userId: number; data?: { gte: Date; lt: Date } } = { userId };

    if (mes) {
      const [ano, numeroMes] = mes.split("-").map(Number);

      filtro.data = {
        gte: new Date(Date.UTC(ano, numeroMes - 1, 1)),
        lt: new Date(Date.UTC(ano, numeroMes, 1)),
      };
    }

    return prisma.lancamento.findMany({
      where: filtro,
      orderBy: { data: "asc" },
    });
  }

  async criar(userId: number, dados: DadosLancamento) {
    validar(dados);

    return prisma.lancamento.create({
      data: {
        descricao: dados.descricao.trim(),
        valorCentavos: dados.valorCentavos,
        tipo: dados.tipo,
        categoria: dados.categoria,
        data: new Date(dados.data),
        userId,
      },
    });
  }

  async atualizar(userId: number, id: number, dados: DadosLancamento) {
    validar(dados);

    const lancamento = await prisma.lancamento.findFirst({
      where: { id, userId },
    });

    if (!lancamento) {
      throw new Error("Lançamento não encontrado!");
    }

    return prisma.lancamento.update({
      where: { id },
      data: {
        descricao: dados.descricao.trim(),
        valorCentavos: dados.valorCentavos,
        tipo: dados.tipo,
        categoria: dados.categoria,
        data: new Date(dados.data),
      },
    });
  }

  async excluir(userId: number, id: number) {
    const lancamento = await prisma.lancamento.findFirst({
      where: { id, userId },
    });

    if (!lancamento) {
      throw new Error("Lançamento não encontrado!");
    }

    await prisma.lancamento.delete({
      where: { id },
    });
  }
}
