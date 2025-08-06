import BlackMain from "./BlackMain"
import Description from "./Description"
import MainHeader from "./MainHeader"
import RelatedProducts from "./RelatedProducts"
import SectionOne from "./SectionOne"
import WhiteMain from "./WhiteMain"
import img from "./image/image 7.png"
import img2 from "./image/image 8.png"
import img3 from "./image/image 9.png"
import img4 from "./image/image 10.png"
import Footer from "./Footer"

function App() {
  return <div>
       <MainHeader />
       <WhiteMain />
       <BlackMain />
       <SectionOne  />
       <div className="flex sm:gap-10  sm:mx-25 mx-5">
       <Description />
       </div>

        <div className="sm:flex grid grid-cols-1 sm:mx-12 mx-8 gap-10 pb-20">
        <RelatedProducts image = {img} New = "Now" title = "Sony BRAVIA XR Android Tv" price = "800.22" price2 = "960.12" />
        <RelatedProducts image = {img2} New = "-10%" title = "Mi P1 Smart Android HD TV" price = "400.00" price2 = "760.46" />
        <RelatedProducts image = {img3} New = "HOT" title = "Konka OLED Android Tv" price = "700.00" price2 = "870.16"/>
        <RelatedProducts image = {img4} New = "2 Years Warranty" title = "TCL Roku Android Tv" price = "800.00"  price2 = "970.86" />
        </div>

        <Footer />
  </div>
}

export default App