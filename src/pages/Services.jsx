import React from "react";
import { TiCameraOutline, TiFlashOutline } from "react-icons/ti";
import { AiOutlineSafety } from "react-icons/ai";

const Services = () => {
  const CardData = [
    {
      id: 1,
      icon: <TiCameraOutline />,
      title: "360° Kamera kuzatuvi",
      sub: "Mashina yuvilishini telefoningizdan real vaqt rejimida tomosha qiling",
    },
    {
      id: 2,
      icon: <AiOutlineSafety />,
      title: "Xavfsizlik",
      sub: "Mashina yuvish davomida xavfsizlikni to’liq ta’minlaymiz",
    },
    {
      id: 3,
      icon: <TiFlashOutline />,
      title: "Tezkor xizmat",
      sub: "Navbat kutmasdan online buyurtma bering va vaqtingizni tejang",
    },
  ];
  return (
    <div id="services">
      <div className="services__header">
        <p className="services_title">Bizning xizmatlarimiz.</p>
        <p className="services_subtitle">
          Avtomobil yuvish kelajagini bizning innovatsion xususiyatlarimiz bilan
          his qiling
        </p>
      </div>

      <div className="services__cards">
        {CardData.map((card) => (
          <div key={card.id} className="services__card">
            <div className="services__icon">{card.icon}</div>
            <p className="services__card-title">{card.title}</p>
            <p className="services__card-sub">{card.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
