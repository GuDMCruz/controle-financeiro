"use client"


import { loginSchema } from "@/src/schemas/login.schema";
import { login } from "@/src/services/auth.services";
import { useRouter } from "next/navigation";
import React, { useReducer, useState } from "react";
import { toast } from "sonner"
import "./LoginForm.css"

export default function LoginForm() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const handleSubmit = async (e: React.SyntheticEvent) => {

        const router = useRouter();
        e.preventDefault();

        //Validar os campos (ZOD)
        const result = loginSchema.safeParse({
            email, 
            senha, 
        });

        //Se der ruim
        if(!result.success){
            toast.error(result.error.issues[0].message);  
            return;
        }

        //Mandar para o servidor do megabrain
        try {
            await login({email, senha});
            toast.success("Login feito com sucesso");
            router.push("/");

            router.refresh()

        } catch(error){
            toast.error("Usuário ou senha inválidos");
        }
        
    }

    return (

        <section className="login-painel">
            <div className="login-header">
                <h1>Entrar</h1>
                <p>Acesse sua conta para ver seus lançamentos</p>
            </div>

            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@email.com"
                    aria-label="Email"
                />
                <label>Senha</label>
                <input
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Crie uma senha"
                    aria-label="Crie uma senha"
                />
                <button>
                    Entrar
                </button>
            </form>
            <p>Não tem Conta?<a href="/create">Criar Conta</a></p>

        </section>

    )
}