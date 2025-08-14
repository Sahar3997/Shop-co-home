import { FeedBacks } from "./data.jsx";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FaStar, FaRegStar } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import Slider from "react-slick";
import { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Footer() {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1,
    arrows: false,  
  };

  const scrollLeft = () => {
    sliderRef.current.slickPrev();
  };

  const scrollRight = () => {
    sliderRef.current.slickNext();
  };

  return (
    <div className="ml-[100px] mr-[100px]">
      {/* title + arrows */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-bold text-black text-xl">OUR HAPPY CUSTOMERS</h1>
        <div className="flex">
          <FaArrowLeft onClick={scrollLeft} className="mr-5 cursor-pointer" size={20} />
          <FaArrowRight onClick={scrollRight} className="cursor-pointer" size={20} />
        </div>
      </div>
      {/* ==========title + arrows */}

      {/* cards slider */}
     <Slider ref={sliderRef} {...settings}>
  {FeedBacks.map((f, index) => (
    <Card
      key={f.id}
      className="w-[400px]"
      spacing={index !== FeedBacks.length - 1 ? "mr-12" : ""}
    >
      <CardHeader>
        <CardTitle>
          {Array.from({ length: 5 }, (_, i) =>
            i < f.rating ? (
              <FaStar key={i} className="text-yellow-400 inline-block mr-1" />
            ) : (
              <FaRegStar key={i} className="text-yellow-400 inline-block mr-1" />
            )
          )}
        </CardTitle>
        <CardDescription className="font-bold text-black">
          {f.name} <MdVerified className="text-green-600 inline-block" />
        </CardDescription>
      </CardHeader>
      <CardContent className="!text-black/60 text-s">{f.desc}</CardContent>
    </Card>
  ))}
</Slider>


      {/* ============cards slider */}
  {/* black label */}
               {/* <div className="bg-black h-[180px] rounded-md flex justify-between mt-20 absolute ">
                 <p className="font-bold text-white text-l ml-12 pt-11 leading-none">
                   STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
                 </p>
                 <form className="flex flex-col space-y-4 mt-11 mr-12">
                   <div className="relative w-m">
                     <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                       <MdEmail size={20} />
                     </span>
                     <input
                       type="email"
                       className="w-m h-s pl-10 p-3 font-soft border rounded-md"
                       placeholder="Enter your email address"
                     />
                   </div>
         
                   <input
                     type="text"
                     className="w-m h-s p-3 border rounded-md placeholder-black font-m text-center"
                     placeholder="Subscribe to Newsletter"
                   />
                 </form>
               </div> */}
               {/* ============black label */}
    </div>
  );
}

export default Footer;
