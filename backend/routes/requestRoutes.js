const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

// Create Request
router.post("/create", async (req, res) => {
  try {
    const { username, message } = req.body;

    const newRequest = await Request.create({
      username,
      message,
    });

    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Get All Requests
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Accept Request
router.put("/accept/:id", async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "accepted" },
      { returnDocument: "after" }
    );

    res.json(request);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

// Reject Request
router.put("/reject/:id", async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { returnDocument: "after" }
    );

    res.json(request);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;