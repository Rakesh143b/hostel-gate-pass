const express = require('express');
const router = express.Router();
const {
    applyGatepass,
    getMyGatepasses,
    getPendingGatepasses,
    updateGatepassStatus,
    markEntryExit,
    getApprovedGatepasses
} = require('../controllers/gatepassController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Student routes
router.post('/apply', protect, authorize('student'), applyGatepass);
router.get('/my-history', protect, authorize('student'), getMyGatepasses);

// Warden routes
router.get('/pending', protect, authorize('warden'), getPendingGatepasses);
router.put('/:id/status', protect, authorize('warden'), updateGatepassStatus);

// Watchman routes
router.get('/approved', protect, authorize('watchman'), getApprovedGatepasses);
router.put('/:id/entry-exit', protect, authorize('watchman'), markEntryExit);

module.exports = router;
