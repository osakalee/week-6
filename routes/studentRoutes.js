const express = require('express')
const Student = require('../models/Student')
const auth = require('../middleware/auth')

const router = express.Router();

// GET all student
router.get("/", auth, async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// CREATE a student
router.post("/", auth, async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: "Student created successfully", student });
});

// UPDATE a student
router.put("/:id", auth, async (req, res) => {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Student updated successfully", student });
});

// Delete student
router.delete("/:id", auth, async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
});

module.exports = router;