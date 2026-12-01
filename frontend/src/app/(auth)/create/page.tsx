import AuthShell from "@/src/componentes/AuthShell/auth.shell";
import CreateForm from "@/src/componentes/CreateForm/createform";
import "./page.style.css"

export default function CreateUser() {

    return (
        <main>
            <AuthShell /> 
            <CreateForm />
        </main>
    )
}