import React from "react";

const Contact = () => {
  return (
    <div id="contact">
      <div className="contact-header">
        <p className="services_title">Biz bilan bog‘laning</p>
        <p className="services_subtitle">
          Savollaringiz, takliflaringiz yoki hamkorlik bo‘yicha
          murojaatlaringizni mamnuniyat bilan qabul qilamiz. Quyidagi
          ma’lumotlar orqali biz bilan tez va oson bog‘lanishingiz mumkin
        </p>
      </div>

      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Ismingiz</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Ismingizni kiriting"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Telefon raqamingiz</label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            required
            placeholder="+998 *** ** **"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Xabar</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            required
            placeholder="Xabaringizni yozing"
          ></textarea>
        </div>

        <button type="submit" className="submit-button">
          Yuborish
        </button>
      </form>
    </div>
  );
};

export default Contact;
