import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import "./Main.css";
import avatar from "../assets/avatar.svg";

const testimonials = [
  {
    text: "Washcam juda qulay! Mashinamni qayerda yuvayotganini telefonimdan kuzatishim mumkinligi yoqdi.",
    name: "Azizbek Qodirov",
    img: avatar,
    stars: 5,
  },
  {
    text: "Ilovani ishlatish oson, eng yaqin moykani topib beradi va jarayonni kuzatib turish imkoniyati super!",
    name: "Dilnoza Karimova",
    img: avatar,
    stars: 5,
  },
  {
    text: "Oldin navbat kutardim, endi ilova orqali tezda joy band qilib, mashinamni sifatli yuvdiryapman. Tavsiya qilaman!",
    name: "Behruz Abdullayev",
    img: avatar,
    stars: 4,
  },
  {
    text: "Oldin navbat kutardim, endi ilova orqali tezda joy band qilib, mashinamni sifatli yuvdiryapman. Tavsiya qilaman!",
    name: "Behruz Abdullayev",
    img: avatar,
    stars: 5,
  },
];

const Clients = () => {
  return (
    <section className="clients">
      <div className="clients-header">
        <p className="services_title">Bizning mamnun mijozlar</p>
        <p className="services_subtitle">
          Har bir fikr biz uchun muhim. Mamnun mijozlarimizning tajribasi
          Washcam xizmatining eng katta yutug‘idir.
        </p>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 2000, disableOnInteraction: true }}
        pagination={{ clickable: true }}
        loop={true}
        breakpoints={{
          768: { slidesPerView: 2.5 },
          1024: { slidesPerView: 3 },
        }}
        className="clients-swiper"
      >
        {testimonials.map((item, i) => (
          <SwiperSlide key={i}>
            <div className="client-card">
              <p className="quote">“</p>
              <p className="client-text">{item.text}</p>
              <div className="client-footer">
                <img src={item.img} alt={item.name} className="client-avatar" />
                <div className="client-info">
                  <p className="client-name">{item.name}</p>
                  <p className="client-stars">{"⭐".repeat(item.stars)}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Clients;
