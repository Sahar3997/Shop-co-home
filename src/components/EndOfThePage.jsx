import { MdEmail } from "react-icons/md"
function EndOfThePage(){
    return(
    <div >
        <div className="  bg-black/10  h-[589px] ">
         <div className="bg-black h-[180px] rounded-md flex justify-between mt-20 ml-[100px] mr-[100px] ">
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
                       </div>
        
                    <div className=" container grid grid-cols-5 gap-x-8 gap-y-6 mt-10">
                     <img  src="../../public/assets/SHOP.CO.png"/>
                     <p className="font-m tracking-tightest  text-s">COMPANY</p>
                      <p className="font-m tracking-tightest text-s">HELP</p>
                       <p className="font-m tracking-tightest text-s">FAQ</p>
                        <p  className="font-m tracking-tightest text-s">RESOURCER</p>
                        <p className="font-soft text-xs leading-[25px] text-black/60">We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
                        <p className="font-soft text-xs leading-[40px] text-black/60">About <br/>Features <br/>Works <br/> Careers</p>
                        <p className="font-soft text-xs leading-[40px] text-black/60">Customer Support <br/>Delivery Details<br/>Terms & Conditions<br/>Privacy Policy</p>
                        <p className="font-soft text-xs leading-[40px] text-black/60">Account<br/>Manage Deliveries<br/>Orders<br/>Payments</p>
                         <p className="font-soft text-xs leading-[40px] text-black/60">Free eBooks<br/>Development Tutorial<br/>How to - Blog<br/>Youtube Playlist</p>
                         <div className="grid grid-cols-4  ">
                            <img src="../../public/assets/tw.png"/>
                            <img src="../../public/assets/fa.png"/>
                            <img src="../../public/assets/ins.png"/>
                            <img src="../../public/assets/gi.png"/>
                         </div>
                         <hr className="text-black/60"/>
                    </div>
        </div>
        </div>
    )
}
export default EndOfThePage