import {Router} from "express";
import {crearLibro} from "../controllers/libro.controller.js";

export const router =Router();

router.post('/libros', crearLibro);

export default router;