const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

router.use(protect);

// @route   GET /api/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get('/', async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const activeStudents = await Student.countDocuments({ status: 'Active' });
    const inactiveStudents = await Student.countDocuments({ status: 'Inactive' });
    const graduatedStudents = await Student.countDocuments({ status: 'Graduated' });

    // Students by course
    const studentsByCourse = await Student.aggregate([
      { $group: { _id: '$course', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Students by grade
    const studentsByGrade = await Student.aggregate([
      { $group: { _id: '$grade', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    // Students by gender
    const studentsByGender = await Student.aggregate([
      { $group: { _id: '$gender', count: { $sum: 1 } } }
    ]);

    // Average marks
    const marksData = await Student.aggregate([
      { $group: { _id: null, avgMarks: { $avg: '$marks' }, maxMarks: { $max: '$marks' }, minMarks: { $min: '$marks' } } }
    ]);

    // Recent students (last 5)
    const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);

    // Monthly enrollment (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyEnrollment = await Student.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      success: true,
      data: {
        totalStudents,
        activeStudents,
        inactiveStudents,
        graduatedStudents,
        studentsByCourse,
        studentsByGrade,
        studentsByGender,
        averageMarks: marksData[0]?.avgMarks?.toFixed(1) || 0,
        maxMarks: marksData[0]?.maxMarks || 0,
        minMarks: marksData[0]?.minMarks || 0,
        recentStudents,
        monthlyEnrollment
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
