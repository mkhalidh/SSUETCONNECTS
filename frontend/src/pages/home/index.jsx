import { useState } from "react";
import Container from "../../components/global/Container";
import AllBlogs from "../../components/home/AllBlogs";
import Hero from "../../components/home/Hero";
import MainPage from "../home/main"; // Import MainPage

const Home = () => {
  const [showMainPage, setShowMainPage] = useState(true); // Show popup initially

  const handleClosePopup = () => setShowMainPage(false);

  return (
    <>
      {/* MainPage as Popup */}
      {showMainPage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-lg shadow-xl  p-6 max-w-md w-full ">
            <MainPage />
            <button
              className="absolute top-6 right-3 text-gray-500 hover:text-black transition"
              onClick={handleClosePopup}
            >
              ✖
            </button>
          </div>
        </div>
      )}

      {/* Home Content */}
      <Hero />
      <Container>
        <AllBlogs />
      </Container>
    </>
  );
};

export default Home;
