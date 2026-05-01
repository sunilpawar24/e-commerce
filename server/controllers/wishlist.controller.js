const wishlistService = require("../services/wishlist.service");

// add item to wishlist
module.exports.AddToWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        if (!productId) {
            return res.status(400).json({ message: "Product ID is required" });
        }

        // Check if already in wishlist
        const existingWishlist = await wishlistService.GetWishlist(userId);
        if (existingWishlist) {
            const isExist = existingWishlist.productIds.find(p => {
                if (!p.item || !p.item.productId) return false;
                const pid = p.item.productId._id ? p.item.productId._id.toString() : p.item.productId.toString();
                return pid === productId;
            });
            if (isExist) {
                return res.status(400).json({ message: "Product already in wishlist" });
            }
        }

        const item = { item: { productId } };
        const wishlist = await wishlistService.AddToWishlist({ userId, item });

        return res.status(200).json({ message: "Item added to wishlist", wishlist });
    } catch (error) {
        console.error("Add to wishlist error:", error);
        return res.status(400).json({ message: error.message });
    }
}

// remove item from wishlist
module.exports.RemoveItem = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        await wishlistService.RemoveFromWishlist({ userId, productId: id });
        
        // Return populated wishlist
        const updatedWishlist = await wishlistService.GetWishlist(userId);
        
        if (!updatedWishlist) return res.status(404).json({ message: "Wishlist not found" });
        return res.status(200).json({ message: "Item removed from wishlist", wishlist: updatedWishlist });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// get wishlist
module.exports.GetWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
        const wishlist = await wishlistService.GetWishlist(userId);
        
        if (!wishlist) {
            return res.status(200).json({ message: "Wishlist is empty", wishlist: { productIds: [] } });
        }
        
        return res.status(200).json({ message: "Wishlist fetched successfully", wishlist });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}