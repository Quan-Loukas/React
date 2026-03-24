import React, { useState } from 'react';

function Toggle() {
  const [isOn, setIsOn] = useState(false);

    const toggle = () => {
      setIsOn(!isOn);
    };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
    <h2>State: {isOn ? 'ON' : 'OFF'}</h2>

    <button onClick={toggle} 
    style={{ padding: '10px 20px', fontSize: '16px' }}>
        Toggle
    </button>
    </div>
  );
}