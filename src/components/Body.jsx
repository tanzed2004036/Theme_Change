import React, { useEffect, useState } from "react";

const Body = () => {
  const [theme, setTheme] = useState("light-theme");

  const handleTheme = () => {
    setTheme(theme === "light-theme" ? "dark-theme" : "light-theme");
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div
      className="flex flex-col md:flex-row items-center gap-8 px-6 py-10 min-h-screen"
      style={{
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)",
      }}
    >
      {/* Text Section */}
      <div className="md:w-1/2 text-lg leading-relaxed space-y-5">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore
          voluptate veritatis praesentium itaque excepturi porro velit quia
          distinctio temporibus iure cumque illo, impedit eos nemo beatae
          voluptatibus aperiam, deleniti corrupti!
        </p>

        <button
          className="px-4 py-2 rounded-md transition border"
          style={{
            backgroundColor: "var(--button-bg)",
            color: "var(--button-text)",
          }}
          onClick={handleTheme}
        >
          Change Theme
        </button>
      </div>

      {/* Image Section */}
      <div className="md:w-1/2">
        <img
          src="https://scontent.fdac181-1.fna.fbcdn.net/v/t39.30808-6/498586220_2135893660258244_1702678899217336362_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=101&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=iUm25aBPz_kQ7kNvwFUsSV9&_nc_oc=Adnhv4MB5X6vWx8ETolJHS7DiCy2ycGP79jAEASy2wxvHj7JsJNpF06EfJ3-xhXfNTc&_nc_zt=23&_nc_ht=scontent.fdac181-1.fna&_nc_gid=162sHEJsyiR-sriKo90lrQ&oh=00_AfnWbOecvkPp2Sgs1jnbNBplW1L2V7doaxijETiydFNGqg&oe=69399F41"
          alt="tanzed"
          className="w-full rounded-xl shadow-lg object-cover"
        />
      </div>
    </div>
  );
};

export default Body;
