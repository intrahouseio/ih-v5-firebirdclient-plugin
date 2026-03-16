/**
 * firebird client
 */

const sql = require('node-firebird')

module.exports = {
  pool: {},

  async createPoolToDatabase(dbopt) {
    dbopt.lowercase_keys = false; // set to true to lowercase keys
    dbopt.role = null; // default
    dbopt.pageSize = 4096; // default when creating database
    dbopt.retryConnectionInterval = 1000; // reconnect interval in case of connection drop
    dbopt.blobAsText = false; // set to true to get blob as text, only affects blob subtype 1
    dbopt.encoding = 'UTF8';
    this.pool = sql.pool(10, dbopt);
  },

  async run(sql, values) {
    return new Promise((resolve, reject) => {
      this.pool.query(sql, [values], (err, res) => {
        if (!err) {
          resolve(res);
        } else reject(err);
      });
    });
  },

  query(sql) {
    return new Promise((resolve, reject) => {
      this.pool.get(function (err, db) {
        if (err) reject(err);
        // db = DATABASE
        db.query(sql, function (err, result) {
          // IMPORTANT: release the pool connection
          if (err) reject(err);
          resolve(result)
          db.detach();
        });
      });
    });
  }


};

