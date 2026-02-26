import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Big Mac™',
    tag: 'Bestseller',
    price: '₹549',
    desc: 'Two 100% beef patties, special sauce, lettuce, American cheese, pickles and onions on a sesame seed bun.',
    image: 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjEwMzQtYmFja2dyb3VuZC0wNV8xLnBuZw.png',
  },
  {
    id: 2,
    name: 'McSpicy™ Chicken',
    tag: 'Popular',
    price: '₹429',
    desc: 'A crispy, spicy Southern-style chicken fillet on a toasted potato roll with crunchy lettuce and creamy mayo.',
    image: 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEwL3JtNTg2LWJ1cmdlci0wMWFfMS5wbmc.png',
  },
  {
    id: 3,
    name: 'World Famous Fries®',
    tag: 'Classic',
    price: '₹199',
    desc: 'Our legendary golden fries. Perfectly salted, cooked to a crisp in 100% vegetable oil.',
    image: 'https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm0zNzNiYXRjaDE1LTIxNy0xMS5wbmc.png',
  },
  {
    id: 4,
    name: 'Quarter Pounder™',
    tag: 'Signature',
    price: '₹489',
    desc: 'A quarter pound* of 100% fresh beef, cooked right when you order. Topped with melted cheese, slivered onions and tangy pickles.',
    image: 'https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvaTUzLXJlLXRlYW0tNC1lbXItMTE1N18xLnBuZw.png',
  },
  {
    id: 5,
    name: 'McFlurry® Oreo',
    tag: 'Dessert',
    price: '₹149',
    desc: 'Creamy, smooth vanilla soft serve swirled with crumbled Oreo cookie pieces. The perfect finish.',
    image: 'https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjE5LTI0OS1wLnBuZw.png',
  },
  {
    id: 6,
    name: 'Happy Meal®',
    tag: 'Kids',
    price: '₹329',
    desc: 'Choice of Mini Burger or Nuggets, our world famous Fries, a Drink — plus a special surprise toy!',
    image: 'https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdjI5Mi00OS1jaGljay1wbmctY2hpY2tfMS5wbmc.png',
  },
];

const Menu = () => {
  return (
    <section className="menu-section" id="menu">
      <div className="menu-section__inner">

        {/* Header */}
        <div className="menu-section__header">
          <div>
            <p className="menu-section__eyebrow">Our Signatures</p>
            <h2 className="menu-section__title">
              The McD<br />Selection
            </h2>
          </div>
          <p className="menu-section__desc">
            Crafted with premium ingredients and decades of culinary mastery —
            bringing the world's favourite flavours straight to your table.
          </p>
        </div>

        {/* Cards grid */}
        <div className="menu-grid">
          {products.map((product, idx) => (
            <div
              key={product.id}
              className={`menu-grid__item${idx === 0 ? ' menu-grid__item--featured' : ''}`}
            >
              <div className="menu-grid__img-wrap">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  /* Standard fallback to Big Mac png if url breaks */
                  onError={(e) => {
                    e.target.src = 'https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjEwMzQtYmFja2dyb3VuZC0wNV8xLnBuZw.png';
                  }}
                />
              </div>
              <p className="menu-grid__tag">{product.tag}</p>
              <h3 className="menu-grid__name">{product.name}</h3>
              <p className="menu-grid__desc">{product.desc}</p>
              <div className="menu-grid__footer">
                <span className="menu-grid__price">{product.price}</span>
                <button className="menu-grid__btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="menu-section__see-all">
          <span className="menu-section__count">{products.length} items shown</span>
          <Link to="/menu" className="menu-section__see-all-link">
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Menu;
