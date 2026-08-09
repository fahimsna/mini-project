let Student = require("../models/Student");

// Get all students
let getAll = async (req, res) => {
  try {
    let students = await Student.find();

    res.send(students);
  } catch (error) {
    res.status(500).json({
      status: 0,
      message: "Failed to get students",
      error: error.message,
    });
  }
};
// Get student by ID
let getById = async (req, res) => {
  try {
    let id = req.params.id;

    let student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        status: 0,
        message: "Student not found",
      });
    }

    res.json({
      status: 1,
      student,
    });
  } catch (error) {
    res.status(500).json({
      status: 0,
      message: "Failed to get students",
      error: error.message,
    });
  }
};
// Insert student
let insertStudent = async (req, res) => {
  try {
    let data = req.body;

    let student = new Student(data);

    let result = await student.save();

    res.send({
      status: 1,
      message: "Data Inserted",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      status: 0,
      message: "Failed to insert students",
      error: error.message,
    });
  }
};
//update API
let updateStudent = async (req, res) => {
  try {
    let id = req.params.id;
    let data = req.body;

    let student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        status: 0,
        message: "Student not found",
      });
    }

    if (data.name) {
      student.name = data.name;
    }

    if (data.department) {
      student.department = data.department;
    }

    let result = await student.save();

    res.send({
      status: 1,
      message: "Data Updated Successfully",
      result,
    });
  } catch (error) {
    res.status(400).json({
      status: 0,
      message: "Failed to update students",
      error: error.message,
    });
  }
};
// DELETE API
let deleteStudent = async (req, res) => {
  try {
    let id = req.params.id;

    let result = await Student.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({
        status: 0,
        message: "Student not found",
      });
    }

    res.send({
      status: 1,
      message: "Data Deleted Successfully",
      result,
    });
  } catch (error) {
    res.status(400).json({
      status: 0,
      message: "Failed to delete students",
      error: error.message,
    });
  }
};

module.exports = {
  getAll,
  getById,
  insertStudent,
  updateStudent,
  deleteStudent,
};
