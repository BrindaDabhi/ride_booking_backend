const express = require("express");
const router = express.Router();

const ridesController = require("../controllers/ridesController");
const driverController = require("../controllers/driverController");
const adminController = require("../controllers/adminController");

// Rides
router.post("/rides/book", ridesController.bookRide);

// Driver APIs
router.get("/driver/rides/requests", driverController.getNearbyRequests);
router.post("/driver/rides/:id/accept", driverController.acceptRide);
router.post("/driver/rides/:id/reject", driverController.rejectRide);
router.post("/driver/rides/:id/start", driverController.startRide);
router.post("/driver/rides/:id/end", driverController.endRide);
router.get("/driver/rides/history", driverController.driverHistory);

// Admin
router.get("/admin/users", adminController.listUsers);
router.get("/admin/drivers", adminController.listDrivers);
router.put("/admin/driver/:id/approve", adminController.approveDriver);
router.put("/admin/driver/:id/block", adminController.blockDriver);
router.get("/admin/rides", adminController.getAllRides);

module.exports = router;
