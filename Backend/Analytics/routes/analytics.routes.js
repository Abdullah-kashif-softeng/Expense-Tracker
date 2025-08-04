import express from "express"
import Auth from "../../../Backend/Auth/middleware/auth.middleware.js";
import { dashboard, recalculate } from "../controllers/analytics.controllers.js";

const router=express.Router();

router.post('/analytics/recalculate',Auth,recalculate);
router.get("/analytics/dashboard",Auth,dashboard);

export default router;