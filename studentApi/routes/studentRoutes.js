let express = require("express");

let {
  getAll,
  getById,
  insertStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

let router = express.Router();

// GET all students
router.get("/", getAll);

// GET student by ID
router.get("/:id", getById);

// INSERT student
router.post("/insert", insertStudent);

// UPDATE student
router.put("/:id", updateStudent);
router.patch("/:id", updateStudent);
// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;
