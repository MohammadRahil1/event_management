const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const mongoosePaginate = require('mongoose-paginate-v2');

const adminSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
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

adminSchema.plugin(mongoosePaginate)

/**
 * Check if password matches the user's password
 * @param {string} password
 * @returns {Promise<boolean>}
 */

adminSchema.methods.isPasswordsMatch = async function (password) {
    const user = this;
    return bcrypt.compare(password, user.password)
}

adminSchema.pre("save", async function (next) {
    const admin = this;
    if (admin.isModified("password")) {
        admin.password = await bcrypt.hash(admin.password, 8);
    }
    next();
})

adminSchema.pre('findOneAndUpdate', async function (next) {
    const update = this.getUpdate()
    if (update.password) {
        update.password = await bcrypt.hash(update.password, 8)
    }
    next();
})

const Admin = mongoose.model("Admin", adminSchema)
module.exports = Admin;