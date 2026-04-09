const mongoose = require('mongoose')
const mongoosePaginate = require('mongoose-paginate-v2');

const eventSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim : true,
        },
        date: {
            type: Date,
            required: true,
        },
        capacity: {
            type: Number,
            required: true,
            min: 1,
        },
        availableSeats: {
            type: Number,
            required: true,
            min: 0,
        },
        is_active: {
            type: Boolean,
            default: true,
        },
        is_deleted: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true },
    }
)

eventSchema.plugin(mongoosePaginate)

// Ensure availableSeats never exceeds capacity
eventSchema.pre("save", function (next) {
  if (this.availableSeats > this.capacity) {
    return next(new Error("Available seats cannot exceed capacity"));
  }
  if (this.availableSeats < 0) {
    return next(new Error("Available seats cannot be negative"));
  }
  next();
});

const Event = mongoose.model("Event", eventSchema)
module.exports = Event;
