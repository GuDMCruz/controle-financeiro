import { connection } from "next/server";
import PaginaPrincipal from "@/src/componentes/PaginaPrincipal/PaginaPrincipal";


export default async function Home () {

    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    //Não esta logado ainda
    if(!token){
        redirect("/login");
    }

    
}