import userModel from "../models/userModel.js";

// ✅ Add to cart
const addtocart = async (req, res) => {
  try {
    const userId = req.user.id;       // ✅ Get userId from token
    const { itemId } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // ✅ Initialize empty cart if it doesn’t exist
    let cartData = userData.cartData || {};

    if (!cartData[itemId]) {
      cartData[itemId] = 1;
    } else {
      cartData[itemId] += 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.status(200).json({ success: true, message: "Item added to cart" });
  } catch (error) {
    console.error("❌ Error adding to cart:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Remove from cart
const removecart = async (req, res) => {
  try {
    const userId = req.user.id;        // ✅ from token
    const { itemId } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let cartData = userData.cartData || {};

    if (cartData[itemId] && cartData[itemId] > 0) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) delete cartData[itemId]; // optional: remove when 0
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.status(200).json({ success: true, message: "Item removed from cart" });
  } catch (error) {
    console.error("❌ Error removing item:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get cart items
const getcart = async (req, res) => {
  try {
    const userId = req.user.id;        // ✅ from token

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = userData.cartData || {};
    return res.status(200).json({ success: true, cartData });
  } catch (error) {
    console.error("❌ Error getting cart:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export { addtocart, removecart, getcart };
