/**
 * User Model
 * 
 * This is a simple in-memory user storage.
 * For production, replace with a proper database (MongoDB, PostgreSQL, etc.)
 */

class User {
  constructor(email, name, picture, googleId) {
    this.id = Date.now().toString();
    this.email = email;
    this.name = name;
    this.picture = picture;
    this.googleId = googleId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

// In-memory storage (replace with database in production)
const users = new Map();

const UserModel = {
  /**
   * Find a user by email
   * @param {string} email 
   * @returns {User|null}
   */
  findByEmail(email) {
    for (const user of users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  },

  /**
   * Find a user by Google ID
   * @param {string} googleId 
   * @returns {User|null}
   */
  findByGoogleId(googleId) {
    for (const user of users.values()) {
      if (user.googleId === googleId) {
        return user;
      }
    }
    return null;
  },

  /**
   * Create or update a user
   * @param {object} userData 
   * @returns {User}
   */
  upsert(userData) {
    const { email, name, picture, googleId } = userData;
    
    let user = this.findByGoogleId(googleId);
    
    if (user) {
      // Update existing user
      user.name = name;
      user.picture = picture;
      user.updatedAt = new Date();
    } else {
      // Create new user
      user = new User(email, name, picture, googleId);
      users.set(user.id, user);
    }
    
    return user;
  },

  /**
   * Get all users
   * @returns {User[]}
   */
  findAll() {
    return Array.from(users.values());
  }
};

module.exports = { User, UserModel };
