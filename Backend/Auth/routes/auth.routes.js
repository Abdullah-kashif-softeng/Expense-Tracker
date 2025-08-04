import express from 'express';
import {getUser, signup} from '../controllers/auth.controller.js';
import { login } from '../controllers/auth.controller.js';
import Auth from "../middleware/auth.middleware.js"
const router = express.Router();

router.post("/signup",signup);
router.post("/login",login);
router.get("/me",Auth,getUser);
export default router;