import React from 'react';

export default function LoadingScreen({ text = "Loading Mission..." }) {
  return (
    <div className="loading-screen">
      <h2 className="loading-text" style={{ whiteSpace: 'pre-wrap', textAlign: 'right' }}>{text}</h2>
    </div>
  );
}
