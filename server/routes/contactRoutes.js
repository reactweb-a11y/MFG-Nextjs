import express from "express";

import {
  sendCreativeFormMail,
  sendITFormMail,
} from "../controllers/contactController.js";

const router = express.Router();

// Creative Solutions contact form
router.post("/sendCreativeFormMail", sendCreativeFormMail);

// IT Solutions contact form
router.post("/sendITFormMail", sendITFormMail);

export default router;