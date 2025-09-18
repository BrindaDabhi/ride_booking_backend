const request = require("supertest");
const { expect } = require("chai");
const app = require("../server");
const { rides } = require("../db/jsonStore");

describe("Ride Booking APIs", function () {
  let createdRide = null;

  it("should book a ride", async function () {
    const res = await request(app)
      .post("/api/rides/book")
      .send({ userId: "U1001", pickupAddressId: 1, dropAddressId: 3 })
      .expect(201);
    expect(res.body.ride).to.have.property("id");
    createdRide = res.body.ride;
  });

  it("driver should get nearby requests", async function () {
    const res = await request(app)
      .get("/api/driver/rides/requests")
      .query({ driverId: createdRide.driverId })
      .expect(200);
    expect(res.body.requests).to.be.an("array");
  });

  it("driver accepts ride", async function () {
    const res = await request(app)
      .post(`/api/driver/rides/${createdRide.id}/accept`)
      .send({ driverId: createdRide.driverId })
      .expect(200);
    expect(res.body.ride.status).to.equal("accepted");
  });

  it("driver starts ride", async function () {
    const res = await request(app)
      .post(`/api/driver/rides/${createdRide.id}/start`)
      .send({ driverId: createdRide.driverId })
      .expect(200);
    expect(res.body.ride.status).to.equal("started");
  });

  it("driver ends ride and fare computed", async function () {
    const res = await request(app)
      .post(`/api/driver/rides/${createdRide.id}/end`)
      .send({ driverId: createdRide.driverId })
      .expect(200);
    expect(res.body.ride.status).to.equal("completed");
    expect(res.body.ride.fare).to.be.a("number");
  });

  it("admin can list rides", async function () {
    const res = await request(app).get("/api/admin/rides").expect(200);
    expect(res.body.rides).to.be.an("array");
  });
});
