require('dotenv').config({ path: '.env' });
const { globSync } = require('glob');
const fs = require('fs');
const Admin = require('../models/admin.model');
const { MongoConfig } = require('./../config')

async function setupApp() {
  try {
    
    MongoConfig.connectDB()

    // Create admin directly in Admin model
    const demoAdmin = {
      email: 'admin@demo.com',
      name: 'Admin',
      enabled: true,
      password: 'admin123'
    };
    await new Admin(demoAdmin).save();

    console.log('👍 Admin created : Done!');

    console.log('🥳 Setup completed :Success!');
    process.exit();
  } catch (e) {
    console.log('\n🚫 Error! The Error info is below');
    console.log(e);
    process.exit();
  }
}

setupApp();