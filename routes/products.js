var express = require('express');
var router = express.Router();
const ProductService = require('../services/product.service');
const ApiSecurity = require('../middleware/apiSecurity');

router.get('/all', ApiSecurity.requireLogin, ProductService.getAll);
router.get('/search', ApiSecurity.requireLogin, ProductService.search);
router.get('/:id', ApiSecurity.requireLogin, ProductService.getOne);
router.post('/', ApiSecurity.requirePermits('product.add'), ProductService.add);
router.put('/:id/specifications', ApiSecurity.requirePermits('product.add'), ProductService.updateSpecifications);

module.exports = router;
