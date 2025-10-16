import {Router } from "express";
import { chatController } from "../controllers/chatControllers";



export const chatRoutes = Router();

chatRoutes.post("/respond", chatController);

export default chatRoutes;