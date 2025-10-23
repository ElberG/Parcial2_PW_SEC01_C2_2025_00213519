const express = require('express');
const router = express.Router();
const controller = require('../controllers/cuentasController');
router.get('/', (req, res) => {
    if (req.query && req.query.queryParam) {
        return controller.buscarCuentas(req, res);
    }
    return controller.listarCuentas(req, res);
});

router.get('/cuenta/:id', controller.obtenerCuentaPorId);

router.get('/cuentasBalance', controller.obtenerBalanceTotal);

module.exports = router;