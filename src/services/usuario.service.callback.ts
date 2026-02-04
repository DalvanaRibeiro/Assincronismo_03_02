// Importa o array e o tipo Usuario do "banco"
import {usuarios, Usuario} from "../db/db"

// Cria um tipo genérico de callback no padrão Node (erro, resultado)
type Callback<T> = (erro: Error | null, resultado?: T) => void

export const UsuarioServiceCallback = {
    // LISTAR: retorna todos os usuários do array
    listar(cb: Callback<Usuario[]>){
        // Simula tempo de banco (demora)
        setTimeout(() => {
            // Retorna: erro = null, resultado = usuarios
            cb(null, usuarios)
        }, 400)
    },
    // BUSCAR POR ID:  procura no array e devolve 1 usuário
    buscarPorId(id: number, cb: Callback<Usuario>){
        setTimeout(() => {
            // Procura usuário pelo id
            const user = usuarios.find((u) => u.id === id)
            // Se não achou, devolve erro
            if(!user) return cb(new Error("Usuário não encontrado"))
            // Se achou, devolve resultado
        return cb (null, user)
        }, 400)
    },
    // CRIAR: valida e adiciona no array
    criar(nome: string, email: string, cb: Callback<Usuario>){
        // Validação do nome
        if(!nome || nome.trim().length < 2){
            return cb(new Error("Nome inválido"))
        }
        // Validação do email
        if (!email || !email.includes("@")){
            return cb(new Error("Email inválido"))

        }
        // Gera id novo (último id + 1)
        const novoId = usuarios.length ? usuarios[usuarios.length -1].id + 1 : 1
        // Monta o novo usuário
        const novo: Usuario = {
            id: novoId,
            nome,
            email,
            ativo: true,
        }
        // INSERT no array
        usuarios.push(novo)
        // Devolve o usuário criado 
        return cb(null, novo)
    }
}