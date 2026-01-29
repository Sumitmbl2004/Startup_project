import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import dealRoutes from "./routes/deal.routes.js";
import claimRoutes from "./routes/claim.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/deals", dealRoutes);
app.use("/api/claims", claimRoutes); // ✅ THIS WAS MISSING

app.get("/", (req, res) => {
  res.send("Backend API is running 🚀");
});

export default app;
