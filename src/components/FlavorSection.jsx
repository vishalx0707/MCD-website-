import React from 'react';

const flavorProfiles = [
    { name: 'Umami Depth', val: '94%', pct: 0.94 },
    { name: 'Golden Crunch', val: '88%', pct: 0.88 },
    { name: 'Sauce Balance', val: '96%', pct: 0.96 },
    { name: 'Freshness Index', val: '91%', pct: 0.91 },
    { name: 'Satisfaction Score', val: '99%', pct: 0.99 },
];

const FlavorSection = () => {
    return (
        <section className="flavor-section">
            <div className="flavor-section__inner">
                {/* Left */}
                <div>
                    <h2 className="flavor-section__heading">
                        Scientific<br />Taste.™
                    </h2>
                    <p className="flavor-section__sub">
                        Every recipe at McDonald's is engineered using decades of flavour science
                        and taste profiling — to deliver maximum satisfaction in every single bite.
                    </p>
                </div>

                {/* Right — flavor bars */}
                <div className="flavor-bars">
                    {flavorProfiles.map((f, i) => (
                        <div key={f.name} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="flavor-bar__label-row">
                                <span className="flavor-bar__name">{f.name}</span>
                                <span className="flavor-bar__val">{f.val}</span>
                            </div>
                            <div className="flavor-bar__track">
                                <div
                                    className="flavor-bar__fill"
                                    style={{
                                        width: `${f.pct * 100}%`,
                                        animationDelay: `${i * 0.12}s`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FlavorSection;
