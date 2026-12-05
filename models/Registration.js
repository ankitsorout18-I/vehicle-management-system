const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true
    },
    registrationNumber: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    registrationDate: {
        type: Date,
        required: true
    },
    expiryDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["Active", "Expired", "Pending"],
        default: "Active"
    }
}, { timestamps: true });

module.exports = mongoose.model("Registration", registrationSchema);