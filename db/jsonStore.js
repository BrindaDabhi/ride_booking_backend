// Simple JSON-backed in-memory store. Loads data from ./data/*.json
const fs2 = require("fs");
const path = require("path");

function loadJSON(file) {
  const p = path.join(__dirname, "..", "data", file);
  return JSON.parse(fs2.readFileSync(p, "utf8"));
}

const driversData = loadJSON("drivers.json").drivers;
const usersData = loadJSON("users.json").users;
const addressesData = loadJSON("delhi_addresses.json");

// rides stored in-memory for this run
const rides = [
  {
    "id": 1,
    "userId": "U1001",
    "driverId": "D2001",
    "status": 'completed',
    "fare": 250,
  },
  {
    "id": 2,
    "userId": "U1002",
    "driverId": "D2002",
    "status": 'completed',
    "fare": 350,
  },
  {
    "id": 3,
    "userId": "U1003",
    "driverId": "D2003",
    "status": 'completed',
    "fare": 450,
  },
];

module.exports = { driversData, usersData, addressesData, rides };
