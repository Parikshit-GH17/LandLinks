import express from 'express';
import Land from '../models/Land.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();


router.get('/', async (req, res) => {
  try {
    const { category, city, minPrice, maxPrice, status, search } = req.query;
    let filter = {};

    // If not authenticated or buyer, only show approved lands
    if (!req.user || req.user.role === 'buyer') {
      filter.status = 'approved';
    } else if (req.user.role === 'seller') {
      // Sellers can see their own lands regardless of status
      filter.seller = req.user._id;
    }

    // Search filters
    // if (category) filter.category = category;
    // if (city) filter['location.city'] = { $regex: city, $options: 'i' };
    // if (minPrice || maxPrice) {
    //   filter.price = {};
    //   if (minPrice) filter.price.$gte = Number(minPrice);
    //   if (maxPrice) filter.price.$lte = Number(maxPrice);
    // }
    // if (status && (req.user?.role === 'admin' || req.user?.role === 'seller')) {
    //   filter.status = status;
    // }

    // // Text search
    // if (search) {
    //   filter.$or = [
    //     { title: { $regex: search, $options: 'i' } },
    //     { description: { $regex: search, $options: 'i' } },
    //     { 'location.address': { $regex: search, $options: 'i' } },
    //     { 'location.city': { $regex: search, $options: 'i' } },
    //   ];
    // }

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


router.get('/:id', async (req, res) => {
  try {
    const land = await Land.findById(req.params.id).populate('seller', 'name email phone address');

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    // Increment views
    land.views += 1;
    await land.save();

    res.json({
      success: true,
      data: land,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error fetching land',
    });
  }
});


router.post('/', protect, authorize('seller', 'admin'), upload.array('images', 10), async (req, res) => {
  try {
    const {
      title,
      description,
      address,
      city,
      state,
      pincode,
      latitude,
      longitude,
      price,
      areaValue,
      areaUnit,
      category,
      features,
    } = req.body;

    // Validation
    if (!title || !description || !address || !city || !state || !pincode || !price || !areaValue) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload at least one image',
      });
    }

    const images = req.files.map(file => `/uploads/${file.filename}`);

    const land = await Land.create({
      seller: req.user._id,
      title,
      description,
      location: {
        address,
        city,
        state,
        pincode,
        coordinates: latitude && longitude ? { latitude, longitude } : undefined,
      },
      price: Number(price),
      area: {
        value: Number(areaValue),
        unit: areaUnit || 'sqft',
      },
      images,
      category: category || 'residential',
      features: features ? (Array.isArray(features) ? features : [features]) : [],
    });

    const populatedLand = await Land.findById(land._id).populate('seller', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Land listing created successfully',
      data: populatedLand,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating land listing',
    });
  }
});


router.put('/:id', protect, upload.array('images', 10), async (req, res) => {
  try {
    let land = await Land.findById(req.params.id);

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    // Check if user is seller or admin
    if (land.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing',
      });
    }

    const updateData = { ...req.body };

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      updateData.images = [...(land.images || []), ...newImages];
    }

    // Handle location update
    if (updateData.address || updateData.city || updateData.state || updateData.pincode) {
      updateData.location = {
        ...land.location.toObject(),
        ...(updateData.address && { address: updateData.address }),
        ...(updateData.city && { city: updateData.city }),
        ...(updateData.state && { state: updateData.state }),
        ...(updateData.pincode && { pincode: updateData.pincode }),
      };
      delete updateData.address;
      delete updateData.city;
      delete updateData.state;
      delete updateData.pincode;
    }

    // Handle area update
    if (updateData.areaValue || updateData.areaUnit) {
      updateData.area = {
        ...land.area.toObject(),
        ...(updateData.areaValue && { value: Number(updateData.areaValue) }),
        ...(updateData.areaUnit && { unit: updateData.areaUnit }),
      };
      delete updateData.areaValue;
      delete updateData.areaUnit;
    }

    land = await Land.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate('seller', 'name email phone');

    res.json({
      success: true,
      message: 'Land listing updated successfully',
      data: land,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating land listing',
    });
  }
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const land = await Land.findById(req.params.id);

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    // Check if user is seller or admin
    if (land.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing',
      });
    }

    await Land.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Land listing deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting land listing',
    });
  }
});

router.post('/:id/interest', protect, authorize('buyer'), async (req, res) => {
  try {
    const land = await Land.findById(req.params.id);

    if (!land) {
      return res.status(404).json({
        success: false,
        message: 'Land not found',
      });
    }

    // Check if already expressed interest
    const existingInterest = land.interestedBuyers.find(
      item => item.buyer.toString() === req.user._id.toString()
    );

    if (existingInterest) {
      return res.status(400).json({
        success: false,
        message: 'You have already expressed interest in this land',
      });
    }

    land.interestedBuyers.push({
      buyer: req.user._id,
      contactedAt: new Date(),
    });

    await land.save();

    res.json({
      success: true,
      message: 'Interest expressed successfully',
      data: land,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error expressing interest',
    });
  }
});

export default router;

