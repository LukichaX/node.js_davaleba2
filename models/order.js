const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, required: true },
    total: { type: Number },
    items: [{ type: mongoose.Schema.Types.Mixed }],
    totalAmount: { type: Number, required: true },
    date: { type: Date, default: Date.now }
}, {
    collection: 'orders',
    timestamps: true,
    read: 'nearest',
    writeConcern: {
        w: 'majority',
        j: true,
        wtimeoutMS: 30000
    }
});

const OrderModel = mongoose.model('Order', orderSchema);
module.exports = OrderModel;
