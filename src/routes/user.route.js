import { Router } from "express";
import {
  registerUser,
  loginUser,
  protectedData,
} from "../controllers/user.controller.js";
import authenticateUser from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.get("/protected/data", authenticateUser, protectedData);


export default router;