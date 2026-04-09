const { UserModel } = require('../models');
const { getByField } = require('./common.service');

const createUser = async ({ name, email, password }) => {
  return UserModel.create({ name, email, password });
};

const loginWithEmailAndPassword = async (email, password) => {
  const user = await getByField(UserModel, { email, is_deleted: false });
  if (!user || !(await user.isPasswordsMatch(password))) {
    return false;
  }
  return user;
};

module.exports = {
  createUser,
  loginWithEmailAndPassword,
};
