const express = require('express');
const { body, validationResult } = require('express-validator');
const Ticket = require('../models/Ticket');
const User = require('../models/User');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const router = express.Router();

// Update ticket status (Admin only)
router.patch('/tickets/:id/status', auth, adminAuth, [
  body('status').isIn(['open', 'in_progress', 'resolved', 'closed']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, comment, assignedTo } = req.body;
    
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    // Update status
    ticket.status = status;
    
    // Add to status history
    ticket.statusHistory.push({
      status,
      changedBy: req.user.userId,
      comment: comment || `Status changed to ${status}`,
      timestamp: new Date()
    });

    // Assign ticket if provided
    if (assignedTo) {
      ticket.assignedTo = assignedTo;
    }

    // If resolved, add resolution info
    if (status === 'resolved') {
      ticket.resolution = {
        message: comment || 'Issue has been resolved',
        resolvedBy: req.user.userId,
        resolvedAt: new Date()
      };
    }

    await ticket.save();
    await ticket.populate('createdBy', 'name registerNumber email');
    await ticket.populate('assignedTo', 'name email');

    res.json({
      success: true,
      message: 'Ticket status updated successfully',
      ticket
    });

  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update ticket status'
    });
  }
});

// Get all users (Admin only)
router.get('/users', auth, adminAuth, async (req, res) => {
  try {
    const { role, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (role) query.role = role;

    const skip = (page - 1) * limit;

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
});

// Assign ticket to admin (Super Admin only)
router.patch('/tickets/:id/assign', auth, async (req, res) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Super admin only.'
      });
    }

    const { assignedTo } = req.body;
    
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    const admin = await User.findById(assignedTo);
    if (!admin || !['admin', 'super_admin'].includes(admin.role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid admin user'
      });
    }

    ticket.assignedTo = assignedTo;
    ticket.statusHistory.push({
      status: ticket.status,
      changedBy: req.user.userId,
      comment: `Ticket assigned to ${admin.name}`,
      timestamp: new Date()
    });

    await ticket.save();
    await ticket.populate('assignedTo', 'name email');

    res.json({
      success: true,
      message: 'Ticket assigned successfully',
      ticket
    });

  } catch (error) {
    console.error('Assign ticket error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to assign ticket'
    });
  }
});

// Get admin dashboard stats
router.get('/dashboard/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalTickets = await Ticket.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'student' });
    
    const statusStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const categoryStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const priorityStats = await Ticket.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent activity
    const recentTickets = await Ticket.find()
      .populate('createdBy', 'name registerNumber')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalTickets,
        totalUsers,
        statusStats: statusStats.reduce((acc, item) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        categoryStats,
        priorityStats,
        recentTickets
      }
    });

  } catch (error) {
    console.error('Admin dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admin statistics'
    });
  }
});

module.exports = router;
