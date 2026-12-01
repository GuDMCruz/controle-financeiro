import LoginForm from "@/src/componentes/LoginForm/LoginForm";
import AuthShell from "@/src/componentes/AuthShell/auth.shell";
import "./page.style.css"

export default function LoginPage (){

    return(
        <main>
            <AuthShell />
            <LoginForm />
        </main>
    )
}