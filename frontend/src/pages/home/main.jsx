import React from "react";
import { useNavigate } from "react-router-dom";
import ssuetlogo from "../../assets/ssuetlogo2.png";
import sedlogo from "../../assets/sed.png";

const MainPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#efeaf4] p-10 relative">
      <h1 className="text-4xl justify-center text-center   font-bold mt-[150px] "> <span className="text-[14px] leading-none ">Welcome to</span><br></br> SSUET Connects</h1>
      <p className="text-[11px] text-gray-700 mb-6 ml-2 tracking-[5px]">FIND YOUR QUERIES!</p>

      
      <h3 className="  font-bold   mt-0"> Software Engineering Department</h3>

      <h4 className=" font-bold text-[14px]"> <span className="font-light">Chairman:</span> Muhammad Naseem</h4>
<h4 className=" font-bold text-[14px]"> <span className="font-light">Teacher:</span> Miss Dur-e-Shahwar</h4>
<h4 className=" font-bold text-[12px]"> <span className="font-light">This project is by:</span> Khalid, Sheharyar, Usama, Zain</h4>

      {/* Logos positioned at the top corners without shadow */}
      <div className="">
      <img
        src={ssuetlogo}
        alt="SSUET Logo"
        className="absolute top-[35px] left-4 w-[120px] sm:w-[200px] md:w-[220px] lg:w-[150px]   h-auto rounded-lg"
      />
      <img
        src={sedlogo}
        alt="SED Logo"
        className="absolute top-[35px] right-4 w-[120px] sm:w-[90px] md:w-[120px] lg:w-[150px]  h-auto rounded-lg"
      />
</div>
      {/* Uncomment the button if needed */}
      {/* <button
        className="px-6 py-3 bg-blue-600 text-white rounded-md shadow-lg hover:bg-blue-700 transition"
        onClick={() => navigate("/")} // Navigate to Home page
      >
        Go to Home
      </button> */}
    </div>
  );
};

export default MainPage;

