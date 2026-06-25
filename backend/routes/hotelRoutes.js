const express = require("express");

const router = express.Router();

const Hotel = require("../models/Hotel");

router.get("/", async (req, res) => {
  const hotels = await Hotel.find();
  res.send(hotels);
});

router.post("/", async (req, res) => {
  const hotel = new Hotel(req.body);

  await hotel.save();

  res.send(hotel);
});

router.delete("/:id", async (req, res) => {
  await Hotel.findByIdAndDelete(req.params.id);

  res.send("deleted");
});

module.exports = router;