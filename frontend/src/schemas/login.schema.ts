import {z} from "zod"

export const loginSchema = z.object({
    email: z.email("Email invalido"),
    senha: z.string().min(4, "Senhas deve ter pelo menos 4 caracteres")
});