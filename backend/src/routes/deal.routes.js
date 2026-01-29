import express from "express";
import Deal from "../models/Deal.js";

const router = express.Router();

/**
 * @route   GET /api/deals
 * @desc    Get all deals
 */
router.get("/", async (req, res) => {
  try {
    const deals = await Deal.find().sort({ createdAt: -1 });
    res.json(deals);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch deals" });
  }
});

/**
 * @route   GET /api/deals/:id
 * @desc    Get single deal
 */
router.get("/:id", async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    res.json(deal);
  } catch (error) {
    res.status(400).json({ message: "Invalid deal ID" });
  }
});

/**
 * @route   POST /api/deals
 * @desc    Create a deal (temporary – admin/seed)
 */
router.post("/", async (req, res) => {
  try {
    const deal = await Deal.create(req.body);
    res.status(201).json(deal);
  } catch (error) {
    res.status(400).json({ message: "Failed to create deal" });
  }
});

export default router;
