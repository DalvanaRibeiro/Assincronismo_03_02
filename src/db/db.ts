// Define o "tipo" do usuário (modelo de dado)
export type Usuario = {
    id: number 
    nome: string
    email: string
    ativo: boolean
}
// Array que simula o banco de dados 
export const usuarios: Usuario[] =[
    {
        id: 1, nome: "Ana", email: "ana@email.com", ativo: true
    },
    {
        id: 2, nome: "BrunoQuenaoveio", email: "brunoqnv@email.com", ativo: true
    },
    {
        id: 3, nome: "RyanIrritado", email: "ryan@email.com", ativo: true
    }
]