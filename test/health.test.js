const request = require("supertest")
const app = require("../src/app")

describe("Health check", () => {
    it("deve indicar que a API está respondendo", async () => {
        const resposta = await request(app).get("/health")

        expect(resposta.statusCode).toBe(200)
        expect(resposta.body).toEqual({ status: "ok" })
    })
})
