import { Router } from "express";
import { LancamentoController } from "../controller/lancamento.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const lancamentoController = new LancamentoController();

const router = Router();

router.use(authMiddleware);

router.get("/", lancamentoController.listar);
router.post("/", lancamentoController.criar);
router.put("/:id", lancamentoController.atualizar);
router.delete("/:id", lancamentoController.excluir);

export { router as lancamentoRoutes };
