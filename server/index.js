require("dotenv").config(); // 👈 FIRST LINE
const app = require("./app");
const PORT = 5000



app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});


// // sesson setup
