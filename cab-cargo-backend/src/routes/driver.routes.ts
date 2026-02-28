import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { applyAsDriver, approveDriver, getAllDrivers } from "../controllers/driver.controller";

const router = Router();

router.get("/", getAllDrivers);
router.patch("/:id/approve", approveDriver);



export default router;