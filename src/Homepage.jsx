import { Link } from "react-router-dom";
import Slider from "react-slick";

// استيراد CSS الخاص بـ Slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// استيراد ملف التنسيقات الخاص بنا
import "./Slider.css";

// استيراد الصور
import banner1 from "./Components/img/banner-media.png";
import banner2 from "./Components/img/banner-media.png";
import banner3 from "./Components/img/banner-media.png";

const ProductSlider = () => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        nextArrow: <NextArrow />,
    };

    return (
        <div className="main-slider-wrapper">
            <Slider {...settings}>
                <div className="slide">
                    <div className="co_1">
                        <div className="lt"><h1>Beautiful Woman Purple Sweater</h1>
                            <p>$80.00</p><div className="lin">
                                <Link className="btn_5"> ADD TO CART</Link>
                                <Link className="btn_6"> VIEW DETAILS</Link>

                            </div></div>
                        <img src={banner1} alt="Beautiful Woman Purple Sweater" /></div>
                </div>
                <div className="slide">
                    <div className="co_1">
                        <div className="lt">
                            <h1>Shot Slad Curly Woman</h1>
                            <p>$30.00</p>
                            <div className="lin">
                                <Link className="btn_5"> ADD TO CART</Link>
                                <Link className="btn_6"> VIEW DETAILS</Link>

                            </div></div>
                        <img src={banner2} alt="Shot Slad Curly Woman" /></div>
                </div>
                <div className="slide">
                    <div className="co_1">
                        <div className="lt">
                            <h1>Athletic Mesh Sports Leggings</h1>
                            <p>$75.00</p>
                            <div className="lin">
                                <Link className="btn_5"> ADD TO CART</Link>
                                <Link className="btn_6"> VIEW DETAILS</Link>

                            </div>
                        </div>
                        <img src={banner3} alt="Athletic Mesh Sports Leggings" /></div>
                </div>
            </Slider>
        </div>
    );
};

const PrevArrow = ({ onClick }) => (
    <button className="arrow prev" onClick={onClick}>‹</button>
);

const NextArrow = ({ onClick }) => (
    <button className="arrow next" onClick={onClick}>›</button>
);

export default ProductSlider;
