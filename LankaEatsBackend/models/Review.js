const mongoose = require('mongoose');
const { convertToSriLankanTime } = require('../utils/timezoneConverter');

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    menuItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
      required: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
    userName: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Convert timestamps to Sri Lankan time
reviewSchema.methods.toJSON = function () {
  const obj = this.toObject();
  obj.createdAt = convertToSriLankanTime(obj.createdAt);
  obj.updatedAt = convertToSriLankanTime(obj.updatedAt);
  return obj;
};

// Prevent user from reviewing same item twice
reviewSchema.index({ userId: 1, menuItemId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);
