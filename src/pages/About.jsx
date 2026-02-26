import React from 'react';

const About = () => {
  return (
    <section style={{ padding: '150px 5%', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '5vw', fontWeight: 800, marginBottom: '40px' }}>OUR STORY</h1>
      <p style={{ maxWidth: '800px', fontSize: '1.2rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
        McDonald's reimagined. We're taking the classics you love and presenting them in a way you've never seen before. 
        Quality, consistency, and a premium digital experience.
      </p>
      
      <div style={{ marginTop: '100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div style={{ background: '#f5f5f5', height: '400px' }}></div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Food Quality</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            We source our ingredients from the finest local producers, ensuring that every bite meets our gold standard.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
