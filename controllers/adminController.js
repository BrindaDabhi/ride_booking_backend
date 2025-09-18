const { driversData, usersData, rides } = require("../db/jsonStore");

function listUsers(req, res) {
  return res.json({ users: usersData });
}

function listDrivers(req, res) {
  return res.json({ drivers: driversData });
}

function approveDriver(req, res) {
  const id = req.params.id;
  const d = driversData.find((x) => x.id === id);
  if (!d) return res.status(404).json({ error: "Driver not found" });
  d.status = "approved";
  return res.json({ driver: d });
}

function blockDriver(req, res) {
  const id = req.params.id;
  const d = driversData.find((x) => x.id === id);
  if (!d) return res.status(404).json({ error: "Driver not found" });
  d.status = "blocked";
  return res.json({ driver: d });
}

function getAllRides(req, res) {
  // filters: status, driverId, userId
  const { status, driverId, userId } = req.query;
  let result = rides.slice();
  if (status) result = result.filter((r) => r.status === status);
  if (driverId) result = result.filter((r) => r.driverId === driverId);
  if (userId) result = result.filter((r) => r.userId === userId);
  return res.json({ rides: result });
}

module.exports = {
  listUsers,
  listDrivers,
  approveDriver,
  blockDriver,
  getAllRides,
};
