const {
  driversData,
  usersData,
  addressesData,
  rides,
} = require("../db/jsonStore");
const { haversineDistance } = require("../utils/geo");
const { v4: uuidv4 } = require("uuid");

// POST /rides/book
// body: { userId, pickupAddressId, dropAddressId }
function bookRide(req, res) {
  const { userId, pickupAddressId, dropAddressId } = req.body;
  if (!userId || !pickupAddressId || !dropAddressId)
    return res.status(400).json({ error: "Missing required fields" });

  const user = usersData.find((u) => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const pickup = addressesData.find((a) => a.id === pickupAddressId);
  const drop = addressesData.find((a) => a.id === dropAddressId);
  if (!pickup || !drop)
    return res.status(404).json({ error: "Address not found" });

  // find nearest approved and not blocked driver
  const approvedDrivers = driversData.filter((d) => d.status === "approved");
  if (approvedDrivers.length === 0)
    return res.status(404).json({ error: "No approved drivers available" });

  let nearest = null;
  let minDist = Infinity;
  for (const d of approvedDrivers) {
    const dist = haversineDistance(
      pickup.latitude,
      pickup.longitude,
      d.location.latitude,
      d.location.longitude
    );
    if (dist < minDist) {
      minDist = dist;
      nearest = d;
    }
  }

  const ride = {
    id: uuidv4(),
    userId,
    driverId: nearest ? nearest.id : null,
    pickup,
    drop,
    status: nearest ? "requested" : "no_driver",
    requestedAt: new Date().toISOString(),
    startedAt: null,
    endedAt: null,
    fare: null,
  };
  rides.push(ride);

  return res.status(201).json({ ride });
}

// Additional driver endpoints interact with rides array

module.exports = { bookRide };
