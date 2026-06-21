const UserModel = require('../models/user');
const OrderModel = require('../models/order');

module.exports = {
    getActiveUsers: async (req, res) => {
        try {
            const result = await UserModel.find(
                { status: 'active' },
                { name: 1, email: 1, _id: 0 }
            ).lean();
            res.json(result);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    countOrdersByStatus: async (req, res) => {
        try {
            const result = await OrderModel.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } }
            ]);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    topSpenders: async (req, res) => {
        try {
            const result = await OrderModel.aggregate([
                { $group: { _id: '$userId', totalSpent: { $sum: '$totalAmount' } } },
                { $sort: { totalSpent: -1 } },
                { $limit: 5 }
            ]);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error });
        }
    }
};
