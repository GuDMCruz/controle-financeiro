import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { error } from "node:console";

const authService = new AuthService();

export class AuthController {
  async create(req: Request, res: Response) {
    try {
      const { username, email, senha } = req.body;

      const user = await authService.create(email, senha, username);

      res.status(201).json(user);
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;

      const resposta = await authService.login(email, senha);

      res.cookie("token", resposta.token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      res.json({
        success: true,
      });
    } catch (erro) {
      res.status(400).json({
        message: erro instanceof Error ? erro.message : "Error",
      });
    }
  }

  async logout(req: Request, res: Response) {
    res.clearCookie("token");
    res.json({
        success: true,
    });
  }

  async me(req: Request, res: Response) {
    try{
        const user = await authService.me(res.locals.user.id);  
        res.json(user);
    }
    catch (erro) {
      res.status(404).json({
        message: erro instanceof Error ? erro.message: "Erro",
      });
    }
  }
}
