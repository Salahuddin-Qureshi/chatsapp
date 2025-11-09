import { Router } from "express";
import {
  createConversationHandler,
  getMessagesHandler,
  listConversationsHandler,
  postMessageHandler,
} from "../controllers/conversation.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", listConversationsHandler);
router.post("/", createConversationHandler);
router.get("/:conversationId/messages", getMessagesHandler);
router.post("/:conversationId/messages", postMessageHandler);

export default router;

