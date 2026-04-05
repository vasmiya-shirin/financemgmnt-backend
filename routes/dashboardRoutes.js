const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { authUser } = require("../middlewares/auth");
const { checkRole } = require("../middlewares/rolecheck");

router.get(
  "/summary",
  authUser,
  checkRole("viewer", "analyst", "admin"),
  dashboardController.getSummary,
);
router.get(
  "/category",
  authUser,
  checkRole("analyst", "admin"),
  dashboardController.getCategorySummary,
);
router.get(
  "/monthlytrends",
  authUser,
  checkRole("analyst", "admin"),
  dashboardController.getMonthlyTrends,
);
router.get(
  "/weeklytrends",
  authUser,
  checkRole("analyst", "admin"),
  dashboardController.getWeeklyTrends,
);
router.get(
  "/recent",
  authUser,
  checkRole("viewer", "analyst", "admin"),
  dashboardController.getRecentActivity,
);

module.exports = router;
