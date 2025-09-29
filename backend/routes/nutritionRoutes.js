import express from "express";
import multer from "multer";
import { recognizeFood, saveLog } from "../controllers/nutritionController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/recognize", upload.single("image"), recognizeFood);
router.post("/log", saveLog);
router.delete("/logs/:id", deleteLog);


export default router;
