import {z} from "zod"

export const createSchema = z.object({
    email: z.email("Email invalido"),
    senha: z.string().min(4, "Senhas deve ter pelo menos 4 caracteres"),
    confSenha: z.string()
}).refine((d) => d.senha === d.confSenha, {
    message: "Senhas não coincidem", 
    path: [
        "confSenha"
    ],
});