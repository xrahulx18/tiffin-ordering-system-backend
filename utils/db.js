// const mysql2 = require('mysql2')

// const pool=mysql2.createPool({
//     host : 'localhost',
//     user : 'W2_93046_Rahul',
//     password : 'manager',
//     database : 'onlinetiffinsystem_db'
// })

// module.exports=pool

const mysql2 = require('mysql2');

/**
 * We use a Connection Pool for better performance. 
 * It reuses existing connections instead of creating a new one for every query.
 */
const pool = mysql2.createPool({
    // Use environment variables for deployment
    host: process.env.MYSQLHOST || 'localhost',
    user: process.env.MYSQLUSER || 'W2_93046_Rahul',
    password: process.env.MYSQLPASSWORD || 'manager',
    database: process.env.MYSQLDATABASE || 'onlinetiffinsystem_db',
    port: process.env.MYSQLPORT || 3306,
    
    // Safety settings for production
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

/**
 * This allows us to use pool.query() throughout the app.
 * If you want to use async/await, you can export pool.promise() instead.
 */
module.exports = pool;