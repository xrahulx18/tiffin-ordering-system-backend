const jwt = require("jsonwebtoken");
const result = require("../utils/result");
const config = require("../configuration/config");

function authorizeUser(req, res, next) {
  // Check both 'token' and 'authorization' headers
  let token = req.headers.token || req.headers.authorization;

  if (!token) {
    // Adding 401 status code is best practice for deployment
    return res.status(401).send(result.createResult("Token Missing"));
  }

  // Handle "Bearer <token>" format commonly used by frontend libraries
  if (token.startsWith("Bearer ")) {
    token = token.slice(7);
  }

  try {
    // Verify using the secret from your config file
    const payload = jwt.verify(token, config.SECRET);

    // Attach user data to the request object for use in downstream routes
    req.user = {
      uid: payload.uid,
      role: payload.role,
    };

    next(); // Move to the next middleware or route handler
  } catch (err) {
    // If token is expired or tampered with
    return res.status(401).send(result.createResult("Invalid Token"));
  }
}

module.exports = authorizeUser;