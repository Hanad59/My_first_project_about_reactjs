function MainHeader() {
    return <div className="sm:flex hidden bg-gray-800 justify-between text-2xl text-white px-12 py-2">
        <h1>Welcome to Needus & Get the best product</h1>
        <div className="flex gap-8">
             <h1 className="flex">
                <option >ENG </option>
                <option className="hidden">SOM</option>
                <i className="fa-solid fa-angle-down mt-1"></i>
             </h1> |

             <h1 className="flex ">
                <option >USD  </option>
                <option className="hidden">SH.SO</option>
                <i className="fa-solid fa-angle-down mt-1"></i>
             </h1>
        </div>
    </div>
}

export default MainHeader