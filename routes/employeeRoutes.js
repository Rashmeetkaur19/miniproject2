// routes/employeeRoutes.js
import express from "express";
import { createEmployee, getEmployees } from "../controllers/employeeControllers.js";

const router = express.Router();

// Create
router.post("/", createEmployee);

// List (for demo)
router.get("/", getEmployees);

export default router;
