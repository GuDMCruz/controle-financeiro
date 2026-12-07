export interface LoginDTO {
    username: string,
    email: string,
    senha: string
}

export interface Login {
    email: string,
    senha: string
}

export interface LoginResponse {
    token: string;
}

export interface Usuario {
    id: number,
    username: string,
    email: string,
}

