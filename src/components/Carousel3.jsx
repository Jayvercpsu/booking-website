import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const defaultBreakpoints = {
  640: { slidesPerView: 2.5 },
  768: { slidesPerView: 3.5 },
  1024: { slidesPerView: 4.5 },
};

export default function Carousel3({
  images,
  slidesPerView = 1.5,
  spaceBetween = 16,
  centeredSlides = true,
  autoplayDelay = 2500,
  breakpoints = defaultBreakpoints,
}) {
  return (
    <Swiper
      modules={[Autoplay, Navigation]}
      autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
      navigation
      loop
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      centeredSlides={centeredSlides}
      breakpoints={breakpoints}
      className="carousel-with-arrows !pb-4"
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <div className="aspect-video rounded-2xl overflow-hidden">
            <img
              src={img}
              alt={`Moment ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
