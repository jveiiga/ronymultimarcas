"use client";

import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Marcas() {
  return (
    <section className="bg-white py-16">
      <h2 className="text-center text-2xl lg:text-4xl font-bold mb-10">
        Marcas que trabalhamos
      </h2>

      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        spaceBetween={40}
        slidesPerView={2}
        breakpoints={{
          375: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
          1536: { slidesPerView: 6 },
        }}
      >
        {[
          "/logos/natura-3.jpeg",
          "/logos/boticario-2.jpeg",
          "/logos/avon-1.jpeg",
          "/logos/eudora-2.jpeg",
          "/logos/abelha-rainha-1.png",
          "/logos/demillus-3.jpeg",
          "/logos/natura-4.jpeg",
          "/logos/boticario-3.png",
          "/logos/avon-2.png",
          "/logos/eudora-3.jpeg",
          "/logos/abelha-rainha-2.jpeg",
          "/logos/demillus-1.png",
        ].map((logo, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center items-center h-24">
              <Image
                src={logo}
                alt="Logo marca"
                width={120}
                height={80}
                className="object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}