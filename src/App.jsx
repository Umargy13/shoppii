
import Header from "./Components/header/Header"
import Links from "./Components/header/Links";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProductSlider from "./Homepage";
import Foot from "./Components/Footer/footer";
function App() {

  return (
    <>
      <Header />
      
      <ProductSlider />
      <Foot />

    </>
  )
}

export default App;
