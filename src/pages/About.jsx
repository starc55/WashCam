import React from "react";
import { Users, MapPin, Clock } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, value: "10k+", label: "Foydalanuvchilar" },
    { icon: MapPin, value: "100+", label: "Moyka nuqtasi" },
    { icon: Clock, value: "24/7", label: "Xizmat" },
  ];

  return (
    <div>
      <div className="about-header">
        <p className="services_title">Biz haqimizida</p>
        <p className="services_subtitle">
          Har bir fikr biz uchun muhim. Mamnun mijozlarimizning tajribasi
          Washcam xizmatining eng katta yutug‘idir.
        </p>
      </div>

      <div className="about-content">
        <p className="about-text">
          <span>Washcam</span> – bu zamonaviy texnologiyalar asosida yaratilgan
          innovatsion xizmat bo‘lib, avtomobil egalari uchun eng katta muammo
          bo‘lgan vaqt va ishonch masalalarini hal etishga qaratilgan. Endi
          mashinangizni yuvishga olib borib, navbat kutib o‘tirishingiz yoki
          sifati haqida xavotirlanishingiz shart emas. Washcam’ning asosiy
          maqsadi — mijozlarga maksimal qulaylik yaratish, ularga vaqtni tejash
          va xizmatdan mamnun bo‘lish imkoniyatini berishdir. Har bir
          foydalanuvchi o‘z mashinasining qadrini biladi, biz esa bu qadriyatni
          yanada yuksaltiramiz.
        </p>

        <section className="stats-container">
          {stats.map((item, index) => (
            <div key={index} className="stat-box">
              <div className="stat-icon">
                <item.icon size={32} />
              </div>
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default About;
