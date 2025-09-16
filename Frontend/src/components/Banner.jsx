
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Banner = () => {
  const slides = [
    {
      img: "https://www.houseofkosha.in/cdn/shop/files/15_66b1112e-d35c-4b6e-8d10-ec5add46ddb0.png?v=1743847160&width=1880",
      
      
    },
    {
      img: "https://www.houseofkosha.in/cdn/shop/files/final_2.jpg?v=1755703493&width=1880",
     
      
    },
  ];

  return (
    <section className="w-full h-[90vh] md:h-screen mt-0">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-center bg-cover relative flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>

              {/* Content */}
              {/* <div className="relative text-center text-white px-4 md:px-6 lg:px-12">
                
                <button className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 bg-white text-black font-medium uppercase tracking-wide hover:bg-gray-200 transition text-sm sm:text-base md:text-lg">
                  {slide.btn}
                </button>
              </div> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;
