const ProductModel = require('../models/product');

module.exports = {
    // GET /products/all - Retrieve all products
    getAll: async (req, res) => {
        try {
            const result = await ProductModel.find({}).lean();
            return res.json(result);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    // GET /products/:id - Retrieve one product by id
    getOne: async (req, res) => {
        try {
            const item = await ProductModel.findById(req.params.id);
            if (!item) {
                return res.status(404).json({ message: 'product not found' });
            }
            res.json(item);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    // POST /products - Add a new product
    add: async (req, res) => {
        try {
            const savedItem = await new ProductModel(req.body).save();
            res.json(savedItem);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    // PUT /products/:id/specifications - Update product specifications
    updateSpecifications: async (req, res) => {
        try {
            const item = await ProductModel.findByIdAndUpdate(
                req.params.id,
                { $set: { specifications: req.body.specifications } },
                { new: true }
            );
            if (!item) {
                return res.status(404).json({ message: 'product not found' });
            }
            res.json(item);
        } catch (error) {
            res.status(500).json({ error });
        }
    },

    // GET /products/search?title=keyword&page=1&limit=10 - Search with pagination and title filter
    search: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const skip = (page - 1) * limit;

            const filter = {};
            if (req.query.title) {
                filter.title = { $regex: req.query.title, $options: 'i' };
            }

            const [results, total] = await Promise.all([
                ProductModel.find(filter).skip(skip).limit(limit).lean(),
                ProductModel.countDocuments(filter)
            ]);

            res.json({
                data: results,
                pagination: {
                    total,
                    page,
                    limit,
                    totalPages: Math.ceil(total / limit)
                }
            });
        } catch (error) {
            res.status(500).json({ error });
        }
    }
};
