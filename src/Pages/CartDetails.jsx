import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ItemCard from "../components/ItemCard";
import { BsArrowLeft } from "react-icons/bs";

const CartDetails = () => {
  const cartItems = useSelector((state) => state.cart.cart);
  const totalQty = cartItems.reduce((totalQty, item) => totalQty + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 relative">
      {/* Back Arrow */}
      <BsArrowLeft
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 text-2xl cursor-pointer hover:scale-110 transition-transform"
      />

      {/* Main Container */}
      <div className="container mx-auto px-4 py-20 flex flex-col lg:flex-row gap-8 max-w-7xl">

        {/* Left Section - Account/Delivery/Payment */}
        <div className="flex-1 flex flex-col gap-6">

          {/* Accounts Section */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-semibold text-xl mb-3">Accounts</h2>
            <p className="text-gray-500 mb-6">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => navigate("/login")}
                className="px-8 py-3 border-2 border-green-500 text-green-500 font-semibold rounded-lg hover:bg-green-500 hover:text-white transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="px-8 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Delivery Address Section */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="font-semibold text-xl text-gray-700">Delivery Address</h2>
            {/* Add delivery address form/content here */}
          </div>

          {/* Payment Section */}
          <div className="bg-white rounded-lg shadow-md p-8">
  <h2 className="font-semibold text-xl text-gray-700 mb-6">Payment</h2>

  <div className="space-y-4">

    {/* Cash on Delivery */}
    <label className="flex items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-green-500 transition">
      <div className="flex items-center gap-3">
        <input
          type="radio"
          name="payment"
          value="cod"
          className="accent-green-600 w-4 h-4"
        />
        <span className="text-gray-700 font-medium">
          Cash on Delivery
        </span>
      </div>
    </label>

    {/* Online Payment */}
    <label className="flex items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-green-500 transition">
      <div className="flex items-center gap-3">
        <input
          type="radio"
          name="payment"
          value="online"
          className="accent-green-600 w-4 h-4"
        />
        <span className="text-gray-700 font-medium">
          Online Payment
        </span>
      </div>
    </label>

  </div>
</div>
        </div>

        {/* Right Section - Cart/Order Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-xl font-bold text-gray-700 mb-4">My Order</h2>

            {/* Cart Items */}
            <div className="max-h-96 overflow-y-auto">
              {cartItems.length > 0 ? (
                cartItems.map((food, index) => (
                  <ItemCard
                    key={food.id || index}
                    id={food.id}
                    name={food.name}
                    price={food.price}
                    qty={food.qty}
                    img={food.img}
                  />
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-2">Your cart is empty</p>
                  <button
                    onClick={() => navigate('/')}
                    className="text-green-500 hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Order Summary */}
            {cartItems.length > 0 && (
              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-700">Items:</span>
                  <span className="font-semibold">{totalQty}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="font-semibold text-gray-700">Total Amount:</span>
                  <span className="font-bold text-lg">₹{totalPrice}</span>
                </div>
                <button onClick={() => navigate("/success")} className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDetails;
