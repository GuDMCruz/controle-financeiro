import { z } from "zod"

export const lancamentoSchema = z.object({
    descricao: z.string().trim().min(1, "Campo de descrição vazio"),
    valor: z.string()
        .trim()
        .min(1, "Campo de valor vazio")
        .regex(/^\d+([.,]\d{1,2})?$/, "Valor inválido (use o formato 12,50)")
        .refine((valor) => Number(valor.replace(",", ".")) > 0, "O valor deve ser maior que zero"),
    tipo: z.enum(["RECEITA", "DESPESA"], "Tipo inválido"),
    categoria: z.string().min(1, "Selecione uma categoria"),
    data: z.string().min(1, "Campo de data vazio"),
});
