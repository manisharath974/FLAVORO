


import React from "react";
import burger from "../assets/burger2.jpeg";
import { useNavigate } from "react-router-dom";


const HeroSection = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen">
      <section className="py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-[0.9]">
                Turn What’s in{" "}
                <span className="italic underline decoration-4 decoration-green-600">
                  Your Fridge
                </span>{" "}
                into <br />
                Dinner
              </h1>
              <p className="text-xl md:text-2xl text-stone-600 mb-10 max-w-lg mx-auto md:mx-0 font-light">
                Snap a photo of your fridge. We&apos;ll tell you what to cook.
                Save money, reduce waste, and eat better tonight.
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

              <p className="mt-6 text-sm text-stone-500">
                <span className="font-bold text-stone-900">10k+ cooks</span>{" "}
                joined last month
              </p>
            </div>

            <div className="flex justify-center lg:justify-end items-center mb-6">
              <div className="w-full max-w-lg p-4 rounded-xl shadow-md hover:shadow-xl transition duration-300">
                <img
                  src={burger}
                  alt="burger"
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="w-full bg-stone-900 py-6 px-6 flex items-center justify-evenly">
          <div>
            <h1 className="text-2xl text-white font-semibold">10/mo</h1>
            <span className="text-xl text-orange-500 font-bold">
              Free Scans
            </span>
          </div>
          <div>
            <h1 className="text-2xl text-white font-semibold">10/mo</h1>
            <span className="text-xl text-orange-500 font-bold">
              Free Scans
            </span>
          </div>
          <div>
            <h1 className="text-2xl text-white font-semibold">10/mo</h1>
            <span className="text-xl text-orange-500 font-bold">
              Free Scans
            </span>
          </div>
          <div>
            <h1 className="text-2xl text-white font-semibold">10/mo</h1>
            <span className="text-xl text-orange-500 font-bold">
              Free Scans
            </span>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="text-center">
          <h1 className="text-6xl text-green-500 font-semibold uppercase">
            Shopping Section
          </h1>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;