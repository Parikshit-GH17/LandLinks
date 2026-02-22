import express from 'express';
import User from '../models/User.js';
import Land from '../models/Land.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();


router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        profileImage: user.profileImage,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching profile',
    });
  }
});


router.put('/profile', protect, upload.single('profileImage'), async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (address) updateData.address = address;

    if (req.file) {
      updateData.profileImage = `/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        profileImage: user.profileImage,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating profile',
    });
  }
});


router.get('/my-listings', protect, async (req, res) => {
  try {
    if (req.user.role !== 'seller' && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Only sellers can access their listings',
      });
    }

    const lands = await Land.find({ seller: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: lands.length,
      data: lands,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching listings',
    });
  }
});


router.get('/my-interests', protect, async (req, res) => {
  try {
    if (req.user.role !== 'buyer') {
      return res.status(403).json({
        success: false,
        message: 'Only buyers can access their interests',
      });
    }

    const lands = await Land.find({
      'interestedBuyers.buyer': req.user._id,
    })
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
      message: error.message || 'Error fetching interests',
    });
  }
});

export default router;

