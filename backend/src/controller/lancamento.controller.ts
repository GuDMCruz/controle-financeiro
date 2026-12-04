import { Request, Response } from "express";
import { LancamentoService } from "../services/lancamento.service";

const lancamentoService = new LancamentoService();

export class LancamentoController {
  async listar(req: Request, res: Response) {
    try {
      const userId = res.locals.user.id;
      const mes = typeof req.query.mes === "string" ? req.query.mes : undefined;

      const lancamentos = await lancamentoService.listar(userId, mes);

      res.json(lancamentos);
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }

  async criar(req: Request, res: Response) {
    try {
      const userId = res.locals.user.id;

      const lancamento = await lancamentoService.criar(userId, req.body);

      res.status(201).json(lancamento);
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      const userId = res.locals.user.id;
      const id = Number(req.params.id);

      const lancamento = await lancamentoService.atualizar(userId, id, req.body);

      res.json(lancamento);
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const userId = res.locals.user.id;
      const id = Number(req.params.id);

      await lancamentoService.excluir(userId, id);

      res.json({
        success: true,
      });
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }
}
