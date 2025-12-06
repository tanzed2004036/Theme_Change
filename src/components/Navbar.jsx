import React from "react";

const Navbar = () => {
  return (
    <div
      className="flex items-center px-6 py-3 shadow-md"
      style={{
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)",
      }}
    >
      {/* Logo */}
      <div>
        <img
          src="https://png.pngtree.com/element_our/png/20181008/t-logo-with-ink-pen-nibs-png_131009.jpg"
          alt="logo"
          className="w-12 h-12 object-cover rounded-full border"
        />
      </div>

      {/* Menu Items */}
      <div className="ml-auto">
        <ul className="flex gap-6 text-lg font-medium">
          <li className="cursor-pointer transition hover:opacity-80">
            Home
          </li>
          <li className="cursor-pointer transition hover:opacity-80">
            About
          </li>
          <li className="cursor-pointer transition hover:opacity-80">
            Contact
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
