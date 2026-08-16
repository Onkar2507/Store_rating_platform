const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const storeModel = require('../models/storeModel');
const ratingModel = require('../models/ratingModel');

async function getDashboard(req, res) {
  try {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      userModel.countUsers(),
      storeModel.countStores(),
      ratingModel.countRatings(),
    ]);
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching dashboard' });
  }
}

// Admin can create users with ANY role (admin, normal_user, store_owner)
async function createUser(req, res) {
  try {
    const { name, email, password, address, role } = req.body;
    const allowedRoles = ['admin', 'normal_user', 'store_owner'];
    const finalRole = allowedRoles.includes(role) ? role : 'normal_user';

    const existing = await userModel.findByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = await userModel.createUser({
      name,
      email,
      hashedPassword,
      address,
      role: finalRole,
    });

    res.status(201).json({ message: 'User created', userId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating user' });
  }
}

async function listUsers(req, res) {
  try {
    const users = await userModel.listUsers(req.query);
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing users' });
  }
}

async function getUserDetail(req, res) {
  try {
    const user = await userModel.findByIdWithRating(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching user' });
  }
}

async function createStore(req, res) {
  try {
    const { name, email, address, ownerId } = req.body;

    const owner = await userModel.findById(ownerId);
    if (!owner || owner.role !== 'store_owner') {
      return res.status(400).json({ message: 'ownerId must belong to a store_owner user' });
    }

    const id = await storeModel.createStore({ name, email, address, ownerId });
    res.status(201).json({ message: 'Store created', storeId: id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating store' });
  }
}

async function listStores(req, res) {
  try {
    const stores = await storeModel.listStoresForAdmin(req.query);
    res.json(stores);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error listing stores' });
  }
}

module.exports = {
  getDashboard,
  createUser,
  listUsers,
  getUserDetail,
  createStore,
  listStores,
};
