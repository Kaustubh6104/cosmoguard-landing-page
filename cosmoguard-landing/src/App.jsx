import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeSide, setActiveSide] = useState(null);

  return (
    <div className="container">
      {/* COSMO SIDE */}
      <div 
        className={`side cosmo ${activeSide === 'cosmo' ? 'expand' : ''}`}
        onMouseEnter={() => setActiveSide('cosmo')}
        onMouseLeave={() => setActiveSide(null)}
      >
        <a
          className="contentLink"
          href="https://nasaexploreredeveshnarkhede.netlify.app/"
          target="_blank"
          rel="noreferrer"
        >
          <div className="contentCard">
            <h1 className="title">COSMO</h1>
            <p className={`subtitle ${activeSide === 'cosmo' ? 'subtitle-show' : ''}`}>
              EXPLORE THE SPACE
            </p>
          </div>
        </a>
      </div>

      {/* DIAGONAL SEPARATOR + EMBLEM */}
      <div className={`separator ${activeSide ? 'separator-glow' : ''}`}>
        <div className="emblem" aria-hidden="true">
          <span className="boltIcon">⚡</span>
        </div>
      </div>

      {/* GUARD SIDE */}
      <div 
  className={`side guard ${activeSide === 'guard' ? 'expand' : ''}`}
  onMouseEnter={() => setActiveSide('guard')}
  onMouseLeave={() => setActiveSide(null)}
>
  {/* Added target="_blank" and rel="noopener noreferrer" below */}
  <a 
    className="contentLink" 
    href="https://cosmo-guard-x2jf.vercel.app/" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <div className="contentCard">
      <h1 className="title">GUARD</h1>
      <p className={`subtitle ${activeSide === 'guard' ? 'subtitle-show' : ''}`}>
        PROTECT FROM DISASTER
      </p>
    </div>
  </a>
</div>
    </div>
  );
}

export default App;