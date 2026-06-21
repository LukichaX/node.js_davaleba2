var express = require('express');
var router = express.Router();
const QueryService = require('../services/query.service');
const ApiSecurity = require('../middleware/apiSecurity');

router.get('/active-users', ApiSecurity.requireLogin, QueryService.getActiveUsers);
router.get('/orders-by-status', ApiSecurity.requireLogin, QueryService.countOrdersByStatus);
router.get('/top-spenders', ApiSecurity.requireLogin, QueryService.topSpenders);

module.exports = router;
