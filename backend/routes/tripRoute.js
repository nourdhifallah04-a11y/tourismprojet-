const express = require("express");

const router = express.Router();

const Trip = require("../models/Trip");

router.get("/", async (req, res) => {
  const trips = await Trip.find();

  res.send(trips);
});

router.post("/add", async (req, res) => {
  const trip = new Trip(req.body);

  await trip.save();

  res.send(trip);
});

router.delete("/delete/:id", async (req, res) => {
  await Trip.findByIdAndDelete(req.params.id);

  res.send("deleted");
});

module.exports = router;