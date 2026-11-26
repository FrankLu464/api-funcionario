const express = require("express")

const router = express.Router()

const controller = require("../controllers/funcionarioController")

router.get("/funcionario", controller.listar)
router.post("/funcionario", controller.cadastrar)
router.get("/funcionarios", controller.listar)
router.post("/funcionarios", controller.cadastrar)

module.exports = router