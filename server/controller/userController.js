const db = require("../config/db");
const { hashPassword, comparePassword } = require("../util/hash");

/*
|--------------------------------------------------------------------------
| REGISTER USER
|--------------------------------------------------------------------------
*/
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.send({ message: "All fields are required" });
    }

    try {
        const hashed = await hashPassword(password);

        db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [name, email, hashed],
            (err) => {
                if (err) {
                    res.send({ message: "User already exists", eror:err });
                } else {
                    res.send({ message: "User Registered" });
                }
            }
        );
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).send({ message: "Server error" });
    }
};

/*
|--------------------------------------------------------------------------
| LOGIN USER
|--------------------------------------------------------------------------
*/
const loginUser = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, result) => {
            if (err) return res.status(500).send({ loggedIn: false });

            if (result.length > 0) {
                const user = result[0];
                const isMatch = await comparePassword(password, user.password);

                if (isMatch) {
                    req.session.user = {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                    };

                    return res.send({
                        loggedIn: true,
                        user: req.session.user,
                    });
                }
            }

            res.send({ loggedIn: false });
        }
    );
};

/*
|--------------------------------------------------------------------------
| CHECK LOGIN
|--------------------------------------------------------------------------
*/
const getLogin = (req, res) => {
    if (req.session.user) {
        res.send({ loggedIn: true, user: req.session.user });
    } else {
        res.send({ loggedIn: false });
    }
};




 
/*
|--------------------------------------------------------------------------
| LOGOUT USER
|--------------------------------------------------------------------------
*/
const logoutUser = (req, res) => {
  if (req.session) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).send({
          message: "Logout failed",
        });
      }

      // Clear cookie in browser
      res.clearCookie("userId");

      res.send({
        message: "Logged out successfully",
      });
    });
  } else {
    res.send({ message: "No active session" });
  }
};


/*
|--------------------------------------------------------------------------
| PROTECTED ROUTE (TEST)
|--------------------------------------------------------------------------
*/
const getProfile = (req, res) => {
  res.send({
    message: "Welcome to protected route",
    user: req.session.user,
  });
};



module.exports = {
    registerUser,
    loginUser,
    getLogin,
    logoutUser,
    getProfile
};
