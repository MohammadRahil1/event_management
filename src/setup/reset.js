require('dotenv').config({ path: '.env' });

const mongoose = require('mongoose');
const Admin = require('../models/admin.model');
mongoose.connect(process.env.MONGODB_URL);

async function deleteData() {

  await Admin.deleteMany();
  console.log('👍 Admin Deleted. To setup demo admin data, run\n\n\t npm run setup\n\n');

  process.exit();
}

deleteData();