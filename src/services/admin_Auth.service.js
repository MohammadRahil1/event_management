const { AdminModel } = require("../models")
const { getByField } = require("./common.service")

/**
 * @param {string} email
 * @param {string} password
 * @returns {promise<Admin>}
 */
const loginWithEmailAndPassword = async (email, password) => {
    const admin = await getByField(AdminModel, { email : email })
    if (!admin || !(await admin.isPasswordsMatch(password))) {
        return false
    }
    return admin
}

module.exports = {
    loginWithEmailAndPassword,
}