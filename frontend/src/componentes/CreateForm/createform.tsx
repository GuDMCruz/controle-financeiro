"use client"

import { createSchema } from "@/src/schemas/create.schema";
import { create } from "@/src/services/auth.services";
import { useRouter } from "next/navigation";
import React, { useReducer, useState } from "react";
import { toast } from "sonner"
import "./createform.css"

export default function CreateForm() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confSenha, setConfSenha] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.SyntheticEvent) => {

        e.preventDefault();

        //Validar os campos (ZOD)
        const result = createSchema.safeParse({
            username,
            email, 
            senha, 
            confSenha
        });

        //Se der ruim
        if(!result.success){
            toast.error(result.error.issues[0].message);  
            return;
        }

        //Mandar para o servidor do megabrain
        try {
            await create({username, email, senha});
            toast.success("Usuário(a) criado(a) com sucesso!");
            router.push("/");

        } catch(error){
            toast.error("Usuário ou senha inválidos");
        }
        
    }

    return (

        <section className="create-painel">
            <div className="create-header">
                    <h1>Crie sua conta</h1>
                    <p>Seu futuro financeiro começa por aqui</p>
            </div>
            <form onSubmit={handleSubmit}>
                <label>Nome do Usuário</label>
                <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Digite seu nome de usuário"
                    aria-label="Nome de Usuário"
                />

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
                <p>Use pelo menos 4 caracteres.</p>
                <label>Confirmar Senha</label>
                <input
                    type="password"
                    value={confSenha}
                    onChange={(e) => setConfSenha(e.target.value)}
                    placeholder="Digite sua senha novamente"
                    aria-label="Digite sua senha novamente"
                />
                <button>
                    Criar minha conta
                </button>
            </form>
            <p>Já tem conta? <a href="/login">Entrar</a></p>
        </section>

    )
}