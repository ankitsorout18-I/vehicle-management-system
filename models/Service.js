const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle",
        required: true
    },
    serviceDate: {
        type: Date,
        required: true
    },
    serviceType: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    serviceCost: {
        type: Number,
        required: true,
        min: 0
    },
    nextServiceDate: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model("Service", serviceSchema);