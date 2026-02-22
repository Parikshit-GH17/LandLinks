import express from 'express';
import User from '../models/User.js';
import Land from '../models/Land.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));


router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSellers = await User.countDocuments({ role: 'seller' });
    const totalBuyers = await User.countDocuments({ role: 'buyer' });
    const totalLands = await Land.countDocuments();
    const pendingLands = await Land.countDocuments({ status: 'pending' });
    const approvedLands = await Land.countDocuments({ status: 'approved' });
    const soldLands = await Land.countDocuments({ status: 'sold' });

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          sellers: totalSellers,
          buyers: totalBuyers,
        },
        lands: {
          total: totalLands,
          pending: pendingLands,
          approved: approvedLands,
          sold: soldLands,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching dashboard data',
    });
  }
});


router.get('/users', async (req, res) => {
  try {
    const { role, search } = req.query;
    let filter = {};

    if (role) filter.role = role;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(filter).select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching users',
    });
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const { isVerified, role } = req.body;
    const updateData = {};

    if (isVerified !== undefined) updateData.isVerified = isVerified;
    if (role) updateData.role = role;

    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'User updated successfully',
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating user',
    });
  }
});


router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (user.role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete admin user',
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting user',
    });
  }
});

router.get('/lands', async (req, res) => {
  try {
    const { status, seller, category } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (seller) filter.seller = seller;
    if (category) filter.category = category;

    const lands = await Land.find(filter)
      .populate('seller', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: lands.length,
      data: lands,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching lands',
    });
  }
});

router.put('/lands/:id/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'approved', 'rejected', 'sold'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const land = await Land.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('seller', 'name email phone');

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    res.json({
      success: true,
      message: `Land ${status} successfully`,
      data: land,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating land status',
    });
  }
});


router.delete('/lands/:id', async (req, res) => {
  try {
    const land = await Land.findById(req.params.id);

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    await Land.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Land deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting land',
    });
  }
});

export default router;

