import React, { useState } from 'react';

const RippleButton = ({ children, className = '', onClick, ...props }) => {
  const [coords, setCoords] = useState({ x: -1, y: -1 });
  const [isRippling, setIsRippling] = useState(false);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    setIsRippling(true);
    setTimeout(() => setIsRippling(false), 600);
    if (onClick) onClick(e);
  };

  return (
    <button
      className={`relative overflow-hidden transition-all duration-300 ${className}`}
      onClick={handleClick}
      {...props}
    >
      {isRippling && (
        <span
          className="ripple bg-white/40 absolute rounded-full pointer-events-none"
          style={{
            left: coords.x,
            top: coords.y,
            width: '10px',
            height: '10px',
            marginLeft: '-5px',
            marginTop: '-5px'
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
};

export default RippleButton;
