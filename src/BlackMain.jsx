function BlackMain() {
    return <>
    <div className="sm:flex hidden bg-gray-800 ">
        <div className="flex justify-between text-1xl text-white ">
              <div className="flex bg-red-500 mx-12  px-10 py-5">
                   <i className="fa-solid fa-list pr-10 pt-1"></i>
                   <h1>All Categories</h1>
                   <i className="fa-solid fa-angle-down pl-5 pt-2"></i>
              </div>

              <div>
                    <ul className="flex gap-10 mt-5 ml-30">
                        <li>HOME <i className="fa-solid fa-angle-down"></i></li>
                        <li>ABOUT <i className="fa-solid fa-angle-down"></i> </li>
                        <li>PRODUCT <i className="fa-solid fa-angle-down"></i></li>
                        <li>PAGES <i className="fa-solid fa-angle-down"></i></li>
                        <li>CONTACT <i className="fa-solid fa-angle-down"></i></li>
                    </ul>
              </div>

              <div className="border-l-2 border-white mr-20 ml-30"></div>

              <div className="flex pr-30 pt-2 ">
                  <i className="fa-solid fa-headset mt-4 mr-2   text-red-500 "></i>
                  <div> 
                       <p>CONTACT US 24/7</p>
                       <p>+252-615-94-84-59</p>
                  </div>
              </div>
        </div>
    </div>

    <div className="text-center sm:py-20 pt-6 pb-7 space-y-4 bg-gray-300 mb-10">
         <h1 className="text-3xl font-bold">TV COLLECTION</h1>
         <p className="sm:text-2xl ">HOME / PRODUCT / TV COLLECTION</p>
    </div>

    </>

    
}

export default BlackMain