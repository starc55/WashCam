import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Main.css";

import step2 from "../assets/step2.svg";
import step3 from "../assets/step3.svg";

const Process = () => {
  const steps = [
    {
      id: 1,
      step: "1-qadam",
      title: "Ilovani Play market yoki App Store dan yuklab oling",
      desc: "Ilovani yuklab oling, ro‘yxatdan o‘ting va xizmatlardan to‘liq foydalanishni boshlang.",
      image: step2,
    },
    {
      id: 2,
      step: "2-qadam",
      title: "Ilovadan eng yaqin Washcam moykasini tanlang",
      desc: "Ilova yordamida eng yaqin moykani toping, sizga qulay vaqtni tanlang va bir zumda navbatga yozilib qo‘ying.",
      image: step2,
    },
    {
      id: 3,
      step: "3-qadam",
      title:
        "Mashina yuvilish jarayonini 360° kamera orqali jonli tomosha qiling",
      desc: "Ilova yordamida jarayonni real vaqt rejimida kuzating va mashinangiz tozaligiga ishonch hosil qiling.",
      image: step3,
    },
  ];

  return (
    <section className="process-section" id="process">
      <div className="process-header">
        <h1 className="process-title">Washcam qanday ishlaydi</h1>
        <p className="process-sub">
          Uchta oddiy qadam bilan Washcam-dan foydalanishni boshlang
        </p>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: true }}
        spaceBetween={50}
        loop={true}
        slidesPerView={1}
        className="process-swiper"
      >
        {steps.map((step) => (
          <SwiperSlide key={step.id}>
            <div className="process-box">
              <div className="process-image">
                <img src={step.image} alt={step.title} className="process-img"/>
              </div>
              <div className="process-text">
                <span className="process-step">{step.step}</span>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
export default Process;
