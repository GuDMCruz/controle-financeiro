import { prisma } from "../prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class AuthService {
  async create(email: string, senha: string, username: string) {
    const isUserCreated = await prisma.user.findUnique({
      where: { email },
    });

    if (isUserCreated) {
      throw new Error("Erro ao criar usuário!");
    }

    const senhaHashed = await bcrypt.hash(senha, 10);

    const dados = {
      usuario: username,
      email,
      senha: senhaHashed,
    };

    const user = await prisma.user.create({
      data: dados,
    });

    return {
      id: user.id,
      username: user.usuario,
      email: user.email,
    };
  }

  async login(email: string, senha: string) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("Erro ao fazer login!");
    }

    const senhaMatch = await bcrypt.compare(senha, user.senha);

    if (!senhaMatch) {
      throw new Error("Erro ao fazer login!");
    }

    const token = jwt.sign(
      {
        id: user.id,
      },
      process.env.JWT_SECRET!, 
      {
        expiresIn: "1d",
      },
    );

    return{
        token
    }
  }

  async me(id: number) {
    const user = await prisma.user.findUnique({
      where: {
        id: id
      },
      select:{
        id: true,
        usuario: true,
        email: true
      }
    });

    if(!user){
      throw new Error("Usuário não encontrado");
    }

    return { id:user.id, username: user.usuario, email: user.email};
  }
}
