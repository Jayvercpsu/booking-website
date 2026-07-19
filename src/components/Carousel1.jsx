import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

export default function Carousel1({
  images,
  className = 'w-full h-full',
  imageClassName = '',
}) {
  return (
    <Swiper
      modules={[Autoplay, EffectFade, Navigation]}
      effect="fade"
      speed={2000}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      navigation
      loop
      className={`carousel-with-arrows ${className}`}
    >
      {images.map((img, i) => (
        <SwiperSlide key={i} className="!h-full">
          <div
            className={`w-full h-full bg-cover bg-center bg-no-repeat scale-105 ${imageClassName}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
