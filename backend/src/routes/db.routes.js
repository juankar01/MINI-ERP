import { Router } from "express";
import { testDbConnection } from "../controllers/db.controller.js";

const router = Router();

router.get("/test", testDbConnection);

export default router;