const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Patient name is required"],
    trim: true,
    maxlength: [100, "Name cannot be more than 100 characters"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      "Please provide a valid email",
    ],
  },
  phone: {
    type: String,
    required: [true, "Phone number is required"],
    match: [/^[\+]?[1-9][\d]{0,15}$/, "Please provide a valid phone number"],
  },
  dateOfBirth: {
    type: Date,
    required: [true, "Date of birth is required"],
    validate: {
      validator: function (value) {
        return value < new Date();
      },
      message: "Date of birth must be in the past",
    },
  },
  gender: {
    type: String,
    required: [true, "Gender is required"],
    enum: ["male", "female", "other"],
  },
  address: {
    street: {
      type: String,
      required: [true, "Street address is required"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
    },
    state: {
      type: String,
      required: [true, "State is required"],
    },
    zipCode: {
      type: String,
      required: [true, "Zip code is required"],
    },
    country: {
      type: String,
      required: [true, "Country is required"],
    },
  },
  emergencyContact: {
    name: {
      type: String,
      required: [true, "Emergency contact name is required"],
    },
    phone: {
      type: String,
      required: [true, "Emergency contact phone is required"],
    },
    relationship: {
      type: String,
      required: [true, "Relationship to patient is required"],
    },
  },
  medicalHistory: {
    allergies: [String],
    medications: [String],
    chronicConditions: [String],
    surgeries: [String],
  },
  bloodType: {
    type: String,
    enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    required: [true, "Blood type is required"],
  },
  insuranceInfo: {
    provider: String,
    policyNumber: String,
    groupNumber: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
patientSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

// Create index for better query performance
patientSchema.index({ createdBy: 1, isActive: 1 });
patientSchema.index({ email: 1 });

module.exports = mongoose.model("Patient", patientSchema);
