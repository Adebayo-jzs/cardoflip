import React from 'react';
import './Card.css';

export default function Card({ card, handleChoice, flipped, disabled }) {
    const handleClick = () => {
        if (!disabled) {
            handleChoice(card);
        }
    };

    return (
        <div className="card" >
            <div className={flipped ? "flipped" : ""}>
                <div className="front">
                    {card.src}
                </div>
                <div className="back" style={{fontSize:"30px",fontWeight:"bold",}} onClick={handleClick}>
                    ?
                </div>
            </div>
        </div>
    );
}
