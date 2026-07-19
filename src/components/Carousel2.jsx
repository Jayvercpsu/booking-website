import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Carousel2({ images, delay = 3000, className = '' }) {
  return (
    <Swiper
      modules={[Autoplay, Navigation]}
      autoplay={{ delay, disableOnInteraction: false }}
      navigation
      loop
      className={`carousel-with-arrows w-full h-full ${className}`}
    >
      {images.map((img, i) => (
        <SwiperSlide key={i} className="!h-full">
          <img
            src={img}
            alt={`Slide ${i + 1}`}
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
