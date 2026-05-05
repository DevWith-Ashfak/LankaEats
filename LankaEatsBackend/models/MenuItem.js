const mongoose = require('mongoose');
const { convertToSriLankanTime } = require('../utils/timezoneConverter');

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Rice', 'Curry', 'Seafood', 'Dessert', 'Drinks', 'Kottu', 'Hoppers'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    preparationTime: {
      type: Number,
      required: [true, 'Preparation time is required'],
      min: [1, 'Preparation time must be at least 1 minute'],
    },
    restaurant: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

// Convert timestamps to Sri Lankan time
menuItemSchema.methods.toJSON = function () {
  const obj = this.toObject();
  obj.createdAt = convertToSriLankanTime(obj.createdAt);
  obj.updatedAt = convertToSriLankanTime(obj.updatedAt);
  return obj;
};

module.exports = mongoose.model('MenuItem', menuItemSchema);
