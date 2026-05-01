const express = require("express");
const router = express.Router();
const userMiddleware = require("../../../middlewares/user.middleware");
const wishlistController = require("../../../controllers/wishlist.controller");

// add into wishlist
router.post(
  "/add",
  userMiddleware.authUser,
  wishlistController.AddToWishlist,
);

// remove item form wishlist
router.delete("/product/:id", userMiddleware.authUser, wishlistController.RemoveItem);

// get all wishlist items
router.get("/all", userMiddleware.authUser, wishlistController.GetWishlist);

module.exports = router;

