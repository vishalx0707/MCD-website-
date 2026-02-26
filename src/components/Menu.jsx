import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Big Mac™',
    tag: 'Bestseller',
    price: '₹549',
    desc: 'Two 100% beef patties, special sauce, lettuce, American cheese, pickles and onions on a sesame seed bun.',
    image: '/menu-items/Big Mac.jpg',
  },
  {
    id: 2,
    name: 'McSpicy™ Chicken',
    tag: 'Popular',
    price: '₹429',
    desc: 'A crispy, spicy Southern-style chicken fillet on a toasted potato roll with crunchy lettuce and creamy mayo.',
    image: '/menu-items/McSpicy Chicken.jpg',
  },
  {
    id: 3,
    name: 'World Famous Fries®',
    tag: 'Classic',
    price: '₹199',
    desc: 'Our legendary golden fries. Perfectly salted, cooked to a crisp in 100% vegetable oil.',
    image: '/menu-items/World Famous Fries.jpg',
  },
  {
    id: 4,
    name: 'Quarter Pounder™',
    tag: 'Signature',
    price: '₹489',
    desc: 'A quarter pound* of 100% fresh beef, cooked right when you order. Topped with melted cheese, slivered onions and tangy pickles.',
    image: '/menu-items/Quarter Pounder.jpg',
  },
  {
    id: 5,
    name: 'McFlurry® Oreo',
    tag: 'Dessert',
    price: '₹149',
    desc: 'Creamy, smooth vanilla soft serve swirled with crumbled Oreo cookie pieces. The perfect finish.',
    image: '/menu-items/McFlurry Oreo.jpg',
  },
  {
    id: 6,
    name: 'Happy Meal®',
    tag: 'Kids',
    price: '₹329',
    desc: 'Choice of Mini Burger or Nuggets, our world famous Fries, a Drink — plus a special surprise toy!',
    image: '/menu-items/Happy Meal.jpg',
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
                  onError={(e) => {
                    e.target.src = '/menu-items/Big Mac.jpg';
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
