import express from "express";
import Claim from "../models/Claim.js";
import Deal from "../models/Deal.js";
import protect from "../controllers/middleware/auth.middleware.js";


const router = express.Router();

router.post("/:dealId", protect, async (req, res) => {
  const deal = await Deal.findById(req.params.dealId);
  if (!deal) return res.status(404).json({ message: "Deal not found" });

  if (deal.isLocked && !req.user.isVerified) {
    return res.status(403).json({ message: "Verification required" });
  }

  const exists = await Claim.findOne({
    user: req.user.id,
    deal: deal._id,
  });

  if (exists) {
    return res.status(400).json({ message: "Deal already claimed" });
  }

  const claim = await Claim.create({
    user: req.user.id,
    deal: deal._id,
  });

  res.status(201).json(claim);
});

router.get("/", protect, async (req, res) => {
  const claims = await Claim.find({ user: req.user.id }).populate("deal");
  res.json(claims);
});

export default router;
