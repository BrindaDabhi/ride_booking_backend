const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors"); 
const routes = require("./routes");

const app = express();

// Enable CORS for frontend
app.use(cors({
  origin: "http://localhost:3000",   // React frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(bodyParser.json());
app.use("/api", routes);

const PORT = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

module.exports = app; // for testing
