import React from 'react';

const pillars = [
    {
        num: '01',
        title: 'Quality',
        desc: '100% real beef, sourced responsibly from trusted farms around the world.',
    },
    {
        num: '02',
        title: 'Freshness',
        desc: 'Cooked to order, never pre-made. Every bite is made for you.',
    },
    {
        num: '03',
        title: 'Consistency',
        desc: 'Same iconic taste whether you\'re in Mumbai, New York, or Tokyo.',
    },
];

const Mission = () => {
    return (
        <section className="mission-section">
            <div className="mission-section__inner">
                {/* Left */}
                <div>
                    <p className="mission-section__left-label">Our Mission</p>
                    <h2 className="mission-section__left-heading">
                        What<br />We<br />Stand For
                    </h2>
                </div>

                {/* Right */}
                <div className="mission-section__right">
                    <p className="mission-section__statement">
                        To make delicious,{' '}
                        <span>feel-good moments</span>{' '}
                        easy for everyone.
                    </p>

                    <div className="mission-section__divider" />

                    <div className="mission-pillars">
                        {pillars.map((p) => (
                            <div key={p.num}>
                                <p className="mission-pillar__number">{p.num}</p>
                                <h4 className="mission-pillar__title">{p.title}</h4>
                                <p className="mission-pillar__desc">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Mission;
