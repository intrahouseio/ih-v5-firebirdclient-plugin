const Firebird = require('node-firebird');
const iconv = require('iconv-lite');

// Connection options
const options = {
  host: '127.0.0.1',
  port: 3050,
  database: 'C:\\Program Files\\INTEK\\TM\\DB Objects\\Objects.gdb',
  user: 'SYSDBA',
  password: 'masterkey',
  lowercase_keys: false,
  role: null,
  pageSize: 8192,
  encoding: 'UTF8', // Default, cannot be changed
  charset: 'WIN1251'
};

// Function to convert UTF-8 string to WIN1251
function convertToWin1251(utf8String) {
  // Convert UTF-8 string to raw bytes (Buffer)
  const buffer = Buffer.from(utf8String, 'utf8');
  // Decode the buffer as WIN1251
  return iconv.decode(buffer, 'win1251');
}

// Connect to the database and query
Firebird.attach(options, function(err, db) {
  if (err) {
    console.error('Connection error:', err);
    return;
  }
  /*b.query("Insert into TABLE1 values(6, 'Привет')", function(err, result) {
    if (err) {
      console.error('Query error:', err);
      db.detach();
      return;
    }
  });*/
  // Example query
  /*db.query('SELECT * FROM TABLE1', function(err, result) {
    if (err) {
      console.error('Query error:', err);
      db.detach();
      return;
    }

    // Process each row
    result.forEach(row => {
      // Convert the ALIAS field (UTF-8) to WIN1251
      //const aliasWin1251 = toWin1251(row.NAME);
      //console.log('ID:', row.ID, 'NAME (WIN1251):', convertToWin1251(row.NAME)); // Output as hex for verification
      console.log('ID:', row.ID, 'NAME (WIN1251):', row.NAME); // Output as hex for verification
    });
*/
   // db.query(`SELECT Name, id, CAST(Name AS VARBINARY(100)) AS Name_BYTES
   //  FROM Table1`,
     db.query(`select ownerid, name from object where objid = 49`,
    function(err, result) {
    if (err) {
      console.error('Query error:', err);
      db.detach();
      return;
    }
    console.log('result:', result);
    // Close the connection
    db.detach();
  });
});