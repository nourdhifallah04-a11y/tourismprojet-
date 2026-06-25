import React from 'react';

const Participation = () => {
  return (
    <div className="page-container">
      <div className="container">
        <div className="section-title">
          <h2>Activités & <span style={{ color: 'var(--secondary)' }}>expériences</span></h2>
          <p>Participez à des activités uniques pour vivre la Tunisie autrement.</p>
          <div className="sub-line"></div>
        </div>
        <div className="destinations-grid">
          {[
            { title: 'Cours de cuisine tunisienne', loc: 'Tunis', price: '45€' },
            { title: 'Balade en dromadaire dans le Sahara', loc: 'Douz', price: '30€' },
            { title: 'Plongée sous-marine à Djerba', loc: 'Djerba', price: '60€' },
          ].map((act, i) => (
            <div className="dest-card" key={i}>
              <div className="card-img" style={{ background: 'linear-gradient(135deg,#6a8fa0,#3a6a7a)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className="fas fa-utensils" style={{ fontSize: '3rem', opacity: 0.5, color: 'white' }}></i>
                <span className="card-tag" style={{ background: 'var(--accent)', color: 'white' }}>À découvrir</span>
              </div>
              <div className="card-body">
                <h3>{act.title}</h3>
                <div className="location"><i className="fas fa-map-marker-alt"></i> {act.loc}</div>
                <p>Une activité immersive pour les sens, encadrée par des passionnés locaux.</p>
                <div className="card-footer">
                  <span className="price">{act.price}</span>
                  <span className="rating"><i className="fas fa-star"></i> 4.7</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Participation;