import {z} from "zod"

export const createSchema = z.object({
    username: z.string().trim().min(1, "Campo de usuário vazio"),
    email: z.email("Email invalido").trim(),
    senha: z.string().min(4, "Senhas deve ter pelo menos 4 caracteres"),
    confSenha: z.string()
}).refine((d) => d.senha === d.confSenha, {
    message: "Senhas não coincidem", 
    path: [
        "confSenha"
    ],
})