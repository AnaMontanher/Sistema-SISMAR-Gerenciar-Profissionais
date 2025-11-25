import express from "express";
import ProfissionalController from "../controllers/ProfissionalController.js";

const router = express.Router();

//Rotas

router.get("/profissionais", ProfissionalController.listar);
router.get("/profissionais/:id", ProfissionalController.buscarPorId);
router.post("/profissionais", ProfissionalController.criar);
router.put("/profissionais/:id", ProfissionalController.atualizar);
router.delete("/profissionais/:id", ProfissionalController.excluir);

export default router;
