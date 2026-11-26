const request = require("supertest")

jest.mock("../src/models/funcionario", () => ({
    create: jest.fn()
}))

jest.mock("axios", () => ({
    default: {
        post: jest.fn()
    }
}))

const app = require("../src/app")
const Funcionario = require("../src/models/funcionario")
const axios = require("axios").default

describe("API de funcionarios", () => {
    it("Deve cadastrar um funcionario", async () => {
        Funcionario.create.mockResolvedValue({
            id: 1,
            nome: "Maria",
            cargo: "Analista",
            salario: "5000.00"
        })
        axios.post.mockResolvedValue({})

        const resposta = await request(app).post("/funcionarios").send({
            nome: "Maria",
            cargo: "Analista",
            salario: 5000
        })

        expect([200, 201]).toContain(resposta.statusCode)
    })
})
