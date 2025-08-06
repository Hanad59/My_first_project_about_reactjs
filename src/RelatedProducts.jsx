function RelatedProducts(props) {
    return <div>
        

         <div className="bg-gray-200 w-80 h-120  my-10">
         <div className="flex justify-between ml-2 mr-4 pt-10">
            <button className="bg-green-500 px-10 py-2 rounded-2xl">{props.New}</button>
            <i className="fa-solid fa-heart mt-2 text-red-500"></i>
         </div>
          <img className="ml-6 mt-10 w-70 h-60"  src={props.image} alt="" />
          <button className="bg-white px-12 py-4 rounded-xl ml-18">Add to Card</button>
         </div>
            
            <div className="text-center">
            <p className="text-[22px]">{props.title}</p>
            <div className="flex ml-17">
            <h1 className="text-2xl font-semibold ">${props.price}</h1> 
            <h2 className="text-2xl font-semibold text-gray-300 ml-5 line-through">${props.price2}</h2>
            </div>
            </div>

    </div>
}

export default RelatedProducts