const session = require("express-session");

const sessionConfig = session({
  name: "userId",
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    httpOnly: true,
  },
});

module.exports = sessionConfig;
