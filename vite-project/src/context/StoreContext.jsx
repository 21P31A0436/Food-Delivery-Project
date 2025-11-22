import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children, setShowLogin }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:5000";
    const [token, setToken] = useState("");
    const [food_list, setFoodlist] = useState([]);

    // Add to cart
    const addToCart = async (itemId) => {
        if (!token) {
            toast.info("Please login to add items!", { autoClose: 1200 });
            setShowLogin(true);
            return;
        }

        setCartItems(prev => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1
        }));

        try {
            await axios.post(
                `${url}/api/cart/add`,
                { itemId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("🛒 Item added to cart!", {
                autoClose: 800,
                icon: false
            });

        } catch (err) {
            toast.error("Failed to add item");
            console.error(err);
        }
    };

    // Remove from cart
    const removeFromCart = async (itemId) => {
        if (!token) {
            toast.info("Please login to remove items!", { autoClose: 1200 });
            setShowLogin(true);
            return;
        }

        setCartItems(prev => ({
            ...prev,
            [itemId]: prev[itemId] - 1
        }));

        try {
            await axios.post(
                `${url}/api/cart/remove`,
                { itemId },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.info("Item removed", { autoClose: 800 });

        } catch (err) {
            toast.error("Remove failed");
            console.error(err);
        }
    };

    // Total amount
    const getTotalCartAmount = () => {
        let total = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                const info = food_list.find(f => f._id === item);
                if (info) total += info.price * cartItems[item];
            }
        }
        return total;
    };

    // Fetch food list
    const fetchFoodList = async () => {
        const response = await axios.get(`${url}/api/food/list`);
        setFoodlist(response.data.data);
    };

    // Load user cart
    const loadCartData = async (token) => {
        const response = await axios.post(
            `${url}/api/cart/get`,
            {},
            { headers: { Authorization: `Bearer ${token}` } }
        );
        setCartItems(response.data.cartData);
    };

    useEffect(() => {
        async function loadData() {
            await fetchFoodList();

            if (localStorage.getItem("token")) {
                const savedToken = localStorage.getItem("token");
                setToken(savedToken);
                await loadCartData(savedToken);
            }
        }
        loadData();
    }, []);

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        setToken,
        isLoggedIn,
        setIsLoggedIn
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
