import React from "react";

export default function Actions() {
  return (
    <div className="flex w-fit items-center gap-2">
      <button className="px-8 py-4 rounded-full  text-primary-50 border border-primary-50 hover:bg-primary-600 transition-colors ease-in-out cursor-pointer">
        Login
      </button>
      <button className="px-8 py-4 rounded-full  text-primary-50 border border-primary-50 hover:bg-primary-50 hover:text-black bg-primary-600 transition-colors ease-in-out cursor-pointer">
        Get Started
      </button>
    </div>
  );
}
