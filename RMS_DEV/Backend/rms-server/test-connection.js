const sql = require('mssql/msnodesqlv8');

const config = {
  server: 'TEJA\\SQLEXPRESS',
  database: 'rms',
  driver: 'msnodesqlv8',
  options: {
    trustedConnection: true,
    enableArithAbort: true,
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(pool => {
    console.log('✅ Connected!');
    return pool.request().query('SELECT GETDATE() AS now, DB_NAME() AS db');
  })
  .then(result => {
    console.log('Result:', result.recordset);
    sql.close();
  })
  .catch(err => {
    console.error('❌ Connection failed:', err);
  });
