const { rides } = require("../db/jsonStore");

// GET /driver/rides/requests?driverId=...
function getNearbyRequests(req, res) {
  const driverId = req.query.driverId;
  if (!driverId) return res.status(400).json({ error: "driverId required" });
  const pending = rides.filter(
    (r) => r.driverId === driverId && r.status === "requested"
  );
  return res.json({ requests: pending });
}

// POST /driver/rides/:id/accept
function acceptRide(req, res) {
  const id = req.params.id;
  const driverId = req.body.driverId;
  const ride = rides.find((r) => r.id === id);
  if (!ride) return res.status(404).json({ error: "Ride not found" });
  if (ride.driverId !== driverId)
    return res.status(403).json({ error: "Driver mismatch" });
  if (ride.status !== "requested")
    return res.status(400).json({ error: "Ride not in requested state" });
  ride.status = "accepted";
  ride.acceptedAt = new Date().toISOString();
  return res.json({ ride });
}

// POST /driver/rides/:id/reject
function rejectRide(req, res) {
  const id = req.params.id;
  const driverId = req.body.driverId;
  const ride = rides.find((r) => r.id === id);
  if (!ride) return res.status(404).json({ error: "Ride not found" });
  if (ride.driverId !== driverId)
    return res.status(403).json({ error: "Driver mismatch" });
  if (ride.status !== "requested")
    return res.status(400).json({ error: "Ride not in requested state" });
  ride.status = "rejected";
  ride.rejectedAt = new Date().toISOString();
  return res.json({ ride });
}

// POST /driver/rides/:id/start
function startRide(req, res) {
  const id = req.params.id;
  const driverId = req.body.driverId;
  const ride = rides.find((r) => r.id === id);
  if (!ride) return res.status(404).json({ error: "Ride not found" });
  if (ride.driverId !== driverId)
    return res.status(403).json({ error: "Driver mismatch" });
  if (ride.status !== "accepted")
    return res.status(400).json({ error: "Ride not accepted yet" });
  ride.status = "started";
  ride.startedAt = new Date().toISOString();
  return res.json({ ride });
}

// POST /driver/rides/:id/end
function endRide(req, res) {
  const id = req.params.id;
  const driverId = req.body.driverId;
  const ride = rides.find((r) => r.id === id);
  if (!ride) return res.status(404).json({ error: "Ride not found" });
  if (ride.driverId !== driverId)
    return res.status(403).json({ error: "Driver mismatch" });
  if (ride.status !== "started")
    return res.status(400).json({ error: "Ride not started" });
  ride.status = "completed";
  ride.endedAt = new Date().toISOString();
  // compute simple fare by distance between pickup & drop (₹20 per km + base 50)
  const { haversineDistance } = require("../utils/geo");
  const dist = haversineDistance(
    ride.pickup.latitude,
    ride.pickup.longitude,
    ride.drop.latitude,
    ride.drop.longitude
  );
  ride.fare = Math.round(50 + dist * 20);
  return res.json({ ride });
}

// GET /driver/rides/history?driverId=...
function driverHistory(req, res) {
  const driverId = req.query.driverId;
  if (!driverId) return res.status(400).json({ error: "driverId required" });
  const hist = rides.filter(
    (r) =>
      r.driverId === driverId &&
      ["completed", "rejected", "accepted", "started"].includes(r.status)
  );
  return res.json({ history: hist });
}

module.exports = {
  getNearbyRequests,
  acceptRide,
  rejectRide,
  startRide,
  endRide,
  driverHistory,
};
