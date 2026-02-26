import React, { useState } from 'react';

const OrderEntry = () => {
  const [pincode, setPincode] = useState('');

  return (
    <section className="order-section">
      <div className="order-section__inner">
        <p className="order-section__label">Select Your Experience</p>

        <div className="order-cards">
          {/* Online Delivery */}
          <div
            className="order-card"
            role="button"
            tabIndex={0}
          >
            <span className="order-card__icon">🛵</span>
            <h3 className="order-card__title">Online<br />Delivery</h3>
            <p className="order-card__sub">Brought to your door</p>
            <div className="order-card__arrow">↗</div>
          </div>

          {/* Dine In */}
          <div
            className="order-card"
            role="button"
            tabIndex={0}
          >
            <span className="order-card__icon">🍽️</span>
            <h3 className="order-card__title">Dine<br />In</h3>
            <p className="order-card__sub">Eat at our table</p>
            <div className="order-card__arrow">↗</div>
          </div>
        </div>

        <div className="order-pincode">
          <p className="order-pincode__label">Verify Availability</p>
          <div className="order-pincode__input-wrap">
            <input
              id="pincode-input"
              className="order-pincode__input"
              type="text"
              placeholder="Enter Pincode"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
            />
            <button className="order-pincode__btn" aria-label="Check availability">→</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderEntry;
