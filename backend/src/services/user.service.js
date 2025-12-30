const db = require('../db/couchdb');

/**
 * CREATE USER
 */
async function createUser(user) {
  return await db.insert(user);
}

/**
 * READ USER BY ID
 */
async function getUserById(id) {
  return await db.get(id);
}

/**
 * READ ALL USERS
 */
async function getAllUsers() {
  const result = await db.list({ include_docs: true });
  return result.rows.map(row => row.doc);
}

/**
 * UPDATE USER
 */
async function updateUser(id, updatedData) {
  const existingUser = await db.get(id);

  const updatedUser = {
    ...existingUser,
    ...updatedData
  };

  return await db.insert(updatedUser);
}

/**
 * DELETE USER
 */
async function deleteUser(id) {
  const doc = await db.get(id);
  return await db.destroy(doc._id, doc._rev);
}

module.exports = {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser
};
