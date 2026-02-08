const Gatepass = require('../models/Gatepass');
const User = require('../models/User');

// @desc    Apply for a gatepass
// @route   POST /api/gatepasses/apply
// @access  Private (Student)
const applyGatepass = async (req, res) => {
    const { reason, exitTime, expectedReturnTime } = req.body;

    if (!reason || !exitTime || !expectedReturnTime) {
        return res.status(400).json({ message: 'Please add all required fields' });
    }

    const gatepass = await Gatepass.create({
        studentId: req.user.id,
        reason,
        exitTime,
        expectedReturnTime
    });

    res.status(201).json(gatepass);
};

// @desc    Get logged in student's gatepasses
// @route   GET /api/gatepasses/my-history
// @access  Private (Student)
const getMyGatepasses = async (req, res) => {
    const gatepasses = await Gatepass.find({ studentId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(gatepasses);
};

// @desc    Get all pending gatepasses
// @route   GET /api/gatepasses/pending
// @access  Private (Warden)
const getPendingGatepasses = async (req, res) => {
    const gatepasses = await Gatepass.find({ status: 'Pending' })
        .populate('studentId', 'name rollNumber roomNumber hostelName')
        .sort({ createdAt: 1 });
    res.status(200).json(gatepasses);
};

// @desc    Update gatepass status (Approve/Reject)
// @route   PUT /api/gatepasses/:id/status
// @access  Private (Warden)
const updateGatepassStatus = async (req, res) => {
    const { status, remarks } = req.body;

    const gatepass = await Gatepass.findById(req.params.id);

    if (!gatepass) {
        return res.status(404).json({ message: 'Gatepass not found' });
    }

    gatepass.status = status;
    gatepass.wardenId = req.user.id;
    gatepass.remarks = remarks || '';

    const updatedGatepass = await gatepass.save();
    res.status(200).json(updatedGatepass);
};

// @desc    Get all approved gatepasses (for Watchman)
// @route   GET /api/gatepasses/approved
// @access  Private (Watchman)
const getApprovedGatepasses = async (req, res) => {
    const gatepasses = await Gatepass.find({ status: 'Approved' })
        .populate('studentId', 'name rollNumber roomNumber hostelName')
        .sort({ createdAt: -1 });
    res.status(200).json(gatepasses);
};

// @desc    Mark Exit or Entry
// @route   PUT /api/gatepasses/:id/entry-exit
// @access  Private (Watchman)
const markEntryExit = async (req, res) => {
    const { type } = req.body; // 'exit' or 'entry'
    const gatepass = await Gatepass.findById(req.params.id);

    if (!gatepass) {
        return res.status(404).json({ message: 'Gatepass not found' });
    }

    if (type === 'exit') {
        gatepass.actualExitTime = Date.now();
    } else if (type === 'entry') {
        gatepass.actualEntryTime = Date.now();
        gatepass.status = 'Completed';
    } else {
        return res.status(400).json({ message: 'Invalid type. Use "exit" or "entry"' });
    }

    const updatedGatepass = await gatepass.save();
    res.status(200).json(updatedGatepass);
};

module.exports = {
    applyGatepass,
    getMyGatepasses,
    getPendingGatepasses,
    updateGatepassStatus,
    getApprovedGatepasses,
    markEntryExit
};
