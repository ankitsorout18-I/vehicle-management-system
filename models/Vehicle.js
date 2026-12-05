const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    vehicleName: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    vehicleNumber: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },
    vehicleType: {
        type: String,
        enum: ["Car", "Bike", "Truck", "Bus", "Other"],
        default: "Other"
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Owner",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);