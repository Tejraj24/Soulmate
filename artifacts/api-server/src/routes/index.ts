import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profilesRouter from "./profiles";
import discoverRouter from "./discover";
import likesRouter from "./likes";
import matchesRouter from "./matches";
import aiRouter from "./ai";
import statsRouter from "./stats";

import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profilesRouter);
router.use(discoverRouter);
router.use(likesRouter);
router.use(matchesRouter);
router.use(aiRouter);
router.use(statsRouter);
router.use(adminRouter);

export default router;
