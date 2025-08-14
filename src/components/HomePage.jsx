import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import ProductPage from "./ProductPage";
import Footer from "./Footer";
import EndOfThePage from "./EndOfThePage";
// import './app.css'
function HomePage() {
  return (
    <>
    <Navbar/>
     <HeroSection/> 
       <div className="bg-black grid grid-cols-5 px-8 py-4  ">
        <div className="w-[166px] h-[33px]">
          <img alt="ver" src="../public/assets/versaceNew.png" />
        </div>
        <div className="">
          <img src="../public/assets/zara.png" />
        </div>
        <div>
          <img src="../public/assets/gucci.png" />
        </div>
        <div>
          <img src="../public/assets/prada.png" />
        </div>
        <div>
          <img src="../public/assets/calvin.png" />
        </div>
      </div> 
      <ProductPage/>
      <Footer/>
      <EndOfThePage/>
    </>
  );
}
export default HomePage;
