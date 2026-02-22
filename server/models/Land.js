import mongoose from 'mongoose';

const landSchema = new mongoose.Schema({
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true,
  },
  location: {
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
    },
    coordinates: {
      latitude: Number,
      longitude: Number,
    },
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price must be positive'],
  },
  area: {
    value: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      enum: ['sqft', 'sqm', 'acre', 'hectare'],
      default: 'sqft',
    },
  },
  images: [{
    type: String,
    required: true,
  }],
  category: {
    type: String,
    enum: ['residential', 'commercial', 'agricultural', 'industrial', 'other'],
    default: 'residential',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'sold'],
    default: 'pending',
  },
  features: [{
    type: String,
  }],
  documents: [{
    name: String,
    url: String,
  }],
  views: {
    type: Number,
    default: 0,
  },
  interestedBuyers: [{
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    contactedAt: {
      type: Date,
      default: Date.now,
    },
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

landSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const Land = mongoose.model('Land', landSchema);

export default Land;

