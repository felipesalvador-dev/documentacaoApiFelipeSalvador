import express from "express"


const router = express.Router();

let usuariosSesi = [
    {id: 1, nome: "vitor", email: "vitor@email.com"},
    {id: 2, nome: "davi", email: "davi@email.com"},
    {id: 3, nome: "luiz", email: "luiz@email.com"},
]

/**
 * @swagger
 * /usuarios:
 *  get:
 *      summary: Lista todos os usuários
 *      tags: [Usuários]
 *      responses:
 *          200:
 *              description: Lista de usuários retornada com sucesso
 */

router.get("/", (req,res)=>{
    res.status(200).json(usuariosSesi)
})

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cria um novo usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *             properties:
 *               nome:
 *                 type: string
 *                 example: João Silva
 *               email:
 *                 type: string
 *                 example: joao@email.com
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */

router.post("/", (req, res) => {
    const { nome, email } = req.body;

    const novoUsuario = {
        id: usuariosSesi.length + 1,
        nome,
        email
    };

    usuariosSesi.push(novoUsuario);
    res.status(201).json(novoUsuario);
});

export default router;