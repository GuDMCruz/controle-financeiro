import express from "express";
import cors from "cors"
import { authRoutes } from "./routes/auth.routes";
import cookieParser from "cookie-parser";
import { lancamentoRoutes } from "./routes/lancamento.routes";

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
})); 
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/lancamentos', lancamentoRoutes);

export { app };
