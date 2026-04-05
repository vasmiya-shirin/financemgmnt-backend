const express = require("express");
const router = express.Router();
const recordController = require("../controllers/recordController");
const { authUser } = require("../middlewares/auth");
const { checkRole } = require("../middlewares/rolecheck");

router.post("/", authUser, checkRole("admin"), recordController.createRecord);
router.get(
  "/",
  authUser,
  checkRole("analyst", "admin"),
  recordController.getRecords,
);
router.get(
  "/:id",
  authUser,
  checkRole("analyst", "admin"),
  recordController.getRecordById,
);
router.put("/:id", authUser, checkRole("admin"), recordController.updateRecord);
router.delete(
  "/:id",
  authUser,
  checkRole("admin"),
  recordController.deleteRecord,
);

module.exports = router;
