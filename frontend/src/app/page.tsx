import { cookies } from "next/headers";
import { redirect } from "next/navigation"
import { connection } from "next/server";
import PaginaPrincipal from "@/src/componentes/PaginaPrincipal/PaginaPrincipal";

export const instant = false;

export default async function Home () {

    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    //Não esta logado ainda
    if(!token){
        redirect("/login");
    }

    await connection();
    const hoje = new Date();

    return <PaginaPrincipal anoInicial={hoje.getFullYear()} mesInicial={hoje.getMonth()} />;
}