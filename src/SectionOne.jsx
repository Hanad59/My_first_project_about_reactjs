import img1 from "./image/image 2.png"
import img2 from "./image/image 3.png"
import img3 from "./image/image 4.png"
import img4 from "./image/image 5.png"
import img5 from "./image/image 2.png"
import { useState } from "react"

function SectionOne(props) {

    const [Increase, setIncrease] = useState(1)
    const pr = 600.72

    const Inc = () => {
        setIncrease(Increase + 1)
    }

    const Dec = () => {
        if (Increase > 1) setIncrease(Increase - 1)
        
    }



    return <>
    <div className="sm:flex grid-cols-1 sm:mx-12 mx-4">

         <div className="sm:hidden bg-gray-200 h-90 mx-5 ">
            <img className="w-200 mt-10 mb-30 px-2 pt-25" src={img5} alt="" />
            <p className="text-gray-400 ">LG c2 42 (106cm) 4K Smart OLED evo TV</p>
        </div>

        <div className="sm:grid sm:grid-cols-1 flex sm:mt-0 mt-20">
            <img className="sm:w-70 w-30  sm:pb-9 pb- border-2 border-red-500 sm:pt-10" src={img1} alt="" />
            <img className="sm:w-70 w-30 sm:pb-9" src={img2} alt="" />
            <img className="sm:w-70 w-30 sm:pb-9" src={img3} alt="" />
            <img className="sm:w-70 sm:flex hidden" src={img4} alt="" />
        </div>

        <div>
        <div className="sm:flex hidden bg-gray-200 h-155 mx-5 ">
            <img className="w-200 mt-40 mb-50 px-2" src={img5} alt="" />
        </div>
         <p className="text-gray-400 ml-6 sm:flex hidden">LG c2 42 (106cm) 4K Smart OLED evo TV</p>
        </div>


        <div className="sm:mt-0 mt-10">
             <h1 className="pb-2"> <span className="text-20 font-semibold pr-2">Brand:</span>LG</h1>
             <h1 className="pb-2"> <span className="text-20 font-semibold pr-2">Model:</span>OLED42C2PSA</h1>
             <h1 className="pb-2"> <span className="text-20 font-semibold pr-2">Availability:</span>Only 2 in Stock</h1>

             <h1 className="sm:text-3xl font-bold pb-3">LG C2 42 (106CM) 4K SMART OLED EVO TV | WEBOS | CINEMA HDR</h1>
             <div className="text-red-500 pb-3">
                  <i className="fa-solid fa-star pr-7"></i>
                  <i className="fa-solid fa-star pr-7"></i>
                  <i className="fa-solid fa-star pr-7"></i>
                  <i className="fa-solid fa-star pr-7"></i>
                  <i className="fa-solid fa-star "></i>
             </div>

             <div className="pb-7">
                 <li>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</li>
                 <li>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</li>
                 <li>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</li>
                 <li>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</li>
                 <li>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</li>
             </div>

             <div className="grid grid-cols-3 pb-7 space-y-5">
                  <h2 className="border-2 border-red-500 sm:px-12 px-3 sm:py-3 py-2 text-red-500 sm:text-[20px] text-[15px]">106 cm (42)</h2>
                  <h2 className="sm:pl-13 sm:text-[20px] text-[15px] text-gray-400">121 cm (48)</h2>
                  <h2 className="sm:pl-13 sm:text-[20px] text-[15px] text-gray-400">139 cm (55)</h2>
                  <h2 className="sm:pl-13 sm:text-[20px] text-[15px] text-gray-400">164 cm (65)</h2>
                  <h2 className="sm:pl-13 sm:text-[20px] text-[15px] text-gray-400">196 cm (77)</h2>
                  <h2 className="sm:pl-13 sm:text-[20px] text-[15px] text-gray-400">210 cm (83)</h2>
             </div>

             <p className="pb-3">USD(incl. of all taxes):</p>
             <h3 className="text-3xl font-semibold pb-5">${pr*Increase}</h3>

             <div className="flex gap-7 pb-10 ">
                <div>
                  <button onClick={Dec} className="text-black border-1 border-gray-300 sm:px-6 px-2 sm:py-4 text-2xl">-</button>
                  <button className="text-black border-1 border-gray-300 sm:px-7 px-3 sm:py-4 text-2xl">{Increase}</button>
                  <button onClick={Inc} className="text-black border-1 border-gray-300 sm:px-6 px-2 sm:py-4 text-2xl">+</button>
                </div>
                  <button className="bg-red-500 text-white sm:px-10 px-3 sm:py-4 sm:text-2xl text-[15px]">Buy Now</button>
                  <button className="border-2 border-red-500 text-red-500 sm:px-8 px-3 sm:py-4 sm:text-2xl text-[10px]">Add to Card</button>
             </div>
        </div>

    </div>

   
    </>
}

export default SectionOne