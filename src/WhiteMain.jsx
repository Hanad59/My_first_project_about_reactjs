function WhiteMain() {
    return <div className="flex sm:px-12 px-4 py-10 relative">
        <h1 className="sm:text-4xl text-2xl font-semibold">Needus .</h1>
        <input className="sm:flex hidden w-150 h-13 pl-4 border-2 border-gray-300 outline-none ml-50" type="text" placeholder="Search Products" />
        <h2 className="sm:flex hidden w-40 h-9.5  -ml-52 mt-0  pl-2  border-2 pb-9 pt-3 border-gray-300">All Categories <i className="fa-solid fa-angle-down"></i></h2>
        <h3 className="sm:flex hidden w-10 h-10 bg-gray-700 mt-1.5 mr-30"><i className="fa-solid fa-magnifying-glass ml-2.5 mt-3 text-white"></i></h3>
        <button className="sm:flex hidden text-3xl font-semibold mr-10 ">Login</button>
        <button className="sm:flex hidden text-3xl font-semibold mr-4">Signup</button>
        <div className="sm:hidden flex mt-3 ">
        <i className="fa-solid fa-magnifying-glass text-2xl ml-14"></i>
        <i className="fa-regular fa-user text-2xl"></i>
        </div>
        <i className="fa-regular fa-heart sm:text-3xl text-2xl mt-4 sm:mr-7 mr-0 "></i>
        <i className="fa-solid fa-cart-shopping sm:text-3xl text-2xl mt-4 relative mr-5"><span className="absolute -top-6 left-4 p-1 text-[24px] bg-red-500 rounded-full text-white w-8 h-8">0</span></i>
        <div className="sm:hidden flex bg-orange-600 px-3 -pt-2 pb-2 text-white ml-2 ">
        <i className="fa-solid fa-bars text-2xl mt-3 "></i>
        </div>

    </div>
}

export default WhiteMain