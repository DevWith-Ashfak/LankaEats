const mongoose = require('mongoose');
const { convertToSriLankanTime } = require('../utils/timezoneConverter');

const cartItemSchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  },
});

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [cartItemSchema],
    totalAmount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Convert timestamps to Sri Lankan time
cartSchema.methods.toJSON = function () {
  const obj = this.toObject();
  obj.createdAt = convertToSriLankanTime(obj.createdAt);
  obj.updatedAt = convertToSriLankanTime(obj.updatedAt);
  return obj;
};

// Auto-calculate total before save
cartSchema.pre('save', function (next) {
  this.totalAmount = this.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  next();
});

module.exports = mongoose.model('Cart', cartSchema);
