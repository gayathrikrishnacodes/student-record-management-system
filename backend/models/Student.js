const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: 5,
    max: 100
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    enum: ['BCA', 'BBA', 'BSc', 'BTech', 'MCA', 'MBA', 'MSc', 'MTech', 'Other']
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: 1,
    max: 6
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other']
  },
  address: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Graduated'],
    default: 'Active'
  },
  marks: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  grade: {
    type: String,
    enum: ['A+', 'A', 'B+', 'B', 'C', 'D', 'F', 'N/A'],
    default: 'N/A'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto calculate grade based on marks
StudentSchema.pre('save', function(next) {
  if (this.marks >= 90) this.grade = 'A+';
  else if (this.marks >= 80) this.grade = 'A';
  else if (this.marks >= 70) this.grade = 'B+';
  else if (this.marks >= 60) this.grade = 'B';
  else if (this.marks >= 50) this.grade = 'C';
  else if (this.marks >= 40) this.grade = 'D';
  else if (this.marks > 0) this.grade = 'F';
  else this.grade = 'N/A';
  next();
});

module.exports = mongoose.model('Student', StudentSchema);
