const express = require("express");
const router = express.Router();
const userController=require("../controllers/userController")
const { authUser }=require("../middlewares/auth")
const { checkRole }=require("../middlewares/rolecheck")

router.post("/register", userController.createUser);
router.post("/",authUser,checkRole("admin"),userController.createUser)
router.post("/login",userController.login);
router.get("/",authUser,checkRole("admin"),userController.getUsers)
router.get("/:id",authUser,checkRole("admin"),userController.getUserById)
router.put("/:id",authUser,checkRole("admin"),userController.updateUser)
router.delete("/:id",authUser,checkRole("admin"),userController.deleteUser)

module.exports = router;