/*
|--------------------------------------------------------------------------
| AUTH MIDDLEWARE
|--------------------------------------------------------------------------
| Checks if user session exists
|--------------------------------------------------------------------------
*/
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    // User is logged in → allow request
    next();
  } else {
    // User not logged in → block
    res.status(401).send({
      message: "Unauthorized. Please login.",
    });
  }
};

module.exports = isAuthenticated;
