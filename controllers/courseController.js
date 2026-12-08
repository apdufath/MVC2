const Course = require('../models/Course');

async function createCourse(req, res) {
  const course = await Course.create(req.body);
  res.status(201).json(course);
}

async function getAllCourses(req, res) {
  const courses = await Course.find();
  res.json(courses);
}

module.exports = { createCourse, getAllCourses };
