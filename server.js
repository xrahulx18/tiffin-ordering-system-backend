// const express = require('express')
// const cors = require('cors')

// const authorizeUser = require('./authorization/authuser')
// const userRouter = require('./routes/user')
// const adminRouter = require('./routes/admin')
// const customerRouter = require('./routes/customer')
// const vendorRouter = require('./routes/vendor')
// const subscriptionRouter = require('./routes/subscriptionplan')

// const app = express()

// /* ================= MIDDLEWARE ================= */

// app.use(cors({
//   origin: "*",
//   credentials: true
// }))

// app.use(express.json())
// app.use('/uploads', express.static('uploads'))

// /* ================= PUBLIC ROUTES ================= */

// app.use('/user', userRouter)
// app.use('/customer', customerRouter)

// /* ✅ TEMP PUBLIC ADMIN DASHBOARD (NO TOKEN) */
// app.get('/admin/dashboard', adminRouter)

// /* ================= PROTECTED ROUTES ================= */

// app.use(authorizeUser)

// app.use('/admin', adminRouter)
// app.use('/vendor', vendorRouter)
// app.use('/subscription', subscriptionRouter)

// /* ================= START SERVER ================= */

// app.listen(4000, '0.0.0.0', () => {
//   console.log('Server running on port 4000')
// })

const express = require('express');
const cors = require('cors');

// Import Middleware
const authorizeUser = require('./authorization/authuser');

// Import Routers
const userRouter = require('./routes/user');
const adminRouter = require('./routes/admin');
const customerRouter = require('./routes/customer');
const vendorRouter = require('./routes/vendor');
const subscriptionRouter = require('./routes/subscriptionplan');

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors({
  origin: "*", // In production, replace with your frontend URL
  credentials: true
}));

app.use(express.json());
app.use('/uploads', express.static('uploads'));

/* ================= ROUTES ================= */

/** * PUBLIC ROUTES
 * These do not require a token (Login, Signup, etc.)
 */
app.use('/user', userRouter);
app.use('/customer', customerRouter);

/** * PROTECTED ROUTES
 * We inject 'authorizeUser' specifically into these paths.
 * This prevents the "Token Missing" error on public endpoints.
 */
app.use('/admin', authorizeUser, adminRouter);
app.use('/vendor', authorizeUser, vendorRouter);
app.use('/subscription', authorizeUser, subscriptionRouter);

/* ================= START SERVER ================= */

// Use process.env.PORT for deployment, fallback to 4000 for local dev
const PORT = process.env.PORT || 4000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

