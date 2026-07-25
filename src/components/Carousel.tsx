import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

interface CarouselProps {
  images: string[]
}

export function Carousel({ images }: CarouselProps) {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000 }}
      loop
      className="h-full w-full"
    >
      {images.map((src, i) => (
        <SwiperSlide key={src}>
          <div className="relative w-full h-full">
            <img
              src={src}
              alt={`Bus image ${i + 1}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
