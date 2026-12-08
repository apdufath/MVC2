const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: String,
  duration: Number,
  instructor: String,
});

module.exports = mongoose.model('Course', courseSchema);
