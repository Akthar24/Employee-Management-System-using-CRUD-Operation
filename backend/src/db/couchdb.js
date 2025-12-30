const nano = require('nano');

const couch = nano({
  url: process.env.COUCH_URL,
  requestDefaults: {
    auth: {
      user: process.env.COUCH_USER,
      pass: process.env.COUCH_PASS
    }
  }
});

// Access your database: user_db
const db = couch.db.use(process.env.COUCH_DB);

module.exports = db;
