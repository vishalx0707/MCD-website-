import React from 'react';
import Menu from '../components/Menu';

const MenuPage = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 5% 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '6vw', fontWeight: 800, textTransform: 'uppercase' }}>Full Menu</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '20px' }}>Explore our complete selection of premium favorites.</p>
      </section>
      <Menu />
      {/* Additional sections for breakfast, desserts, etc. could go here */}
      <section style={{ padding: '0 5% 100px', textAlign: 'center' }}>
         <h2 style={{ fontSize: '2rem', marginBottom: '40px' }}>DESSERTS & SIDES</h2>
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {['McFlurry', 'Apple Pie', 'Large Fries', 'Nuggets'].map(item => (
                <div key={item} style={{ padding: '30px', border: '1px solid #eee' }}>
                    <h3>{item}</h3>
                    <p style={{ marginTop: '10px' }}>₹129.00</p>
                </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default MenuPage;
