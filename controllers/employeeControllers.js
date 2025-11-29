// controllers/employeeController.js
import Employee from "../models/employee.js";

/**
 * POST /api/employees
 * Create a new employee
 */
export const createEmployee = async (req, res) => {
  try {
    const { firstName, lastName, email, position, salary } = req.body;

    // Basic server-side validation
    if (!firstName || !lastName || !email || salary == null) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newEmployee = await Employee.create({
      firstName,
      lastName,
      email,
      position,
      salary
    });

    return res.status(201).json({
      message: "Employee created successfully",
      data: newEmployee
    });
  } catch (error) {
    // Duplicate key (e.g., email unique) handling
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    console.error("Create Employee Error:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * GET /api/employees
 * Get list of employees (for testing/demo)
 */
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    return res.json({ count: employees.length, data: employees });
  } catch (error) {
    console.error("Get Employees Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
