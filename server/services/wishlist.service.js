const wishlistModel = require("../models/wishlist.model")

// add items into wishlist
module.exports.AddToWishlist =async ({userId, item}) =>{

    let wishlist = await wishlistModel.findOne({userId});

    if(!wishlist) wishlist = new wishlistModel({userId, productIds: []})

    wishlist.productIds.push(item)
    return await wishlist.save();
}

// remove item from wishlist
module.exports.RemoveFromWishlist = async ({ userId, productId }) => {
    let wishlist = await wishlistModel.findOne({ userId });
    if (!wishlist) return null;
    wishlist.productIds = wishlist.productIds.filter(p => p.item.productId.toString() !== productId);
    return await wishlist.save();
}

// get wishlist
module.exports.GetWishlist = async (userId) => {
    return await wishlistModel.findOne({ userId }).populate('productIds.item.productId');
}