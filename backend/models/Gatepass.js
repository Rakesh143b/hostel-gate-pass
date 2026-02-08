const mongoose = require('mongoose');

const gatepassSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reason: { type: String, required: true },
    exitTime: { type: Date, required: true },
    expectedReturnTime: { type: Date, required: true },

    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected', 'Completed'],
        default: 'Pending'
    },

    wardenId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    remarks: { type: String },

    actualExitTime: { type: Date },
    actualEntryTime: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Gatepass', gatepassSchema);
