const mongoose = require('mongoose');
const { convertToSriLankanTime } = require('../utils/timezoneConverter');

const deliverySchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
      unique: true,
    },
    driverName: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    driverPhone: {
      type: String,
      required: [true, 'Driver phone is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Assigned', 'Picked Up', 'On the Way', 'Delivered'],
      default: 'Assigned',
    },
    estimatedTime: {
      type: Number,
      required: [true, 'Estimated time is required'],
      min: 1,
    },
    currentLocation: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

// Convert timestamps to Sri Lankan time
deliverySchema.methods.toJSON = function () {
  const obj = this.toObject();
  obj.createdAt = convertToSriLankanTime(obj.createdAt);
  obj.updatedAt = convertToSriLankanTime(obj.updatedAt);
  return obj;
};

module.exports = mongoose.model('Delivery', deliverySchema);
