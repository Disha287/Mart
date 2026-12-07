import React from 'react';

export default function StarRating({ rating = 4.8 }) {
    const val = Number(rating) || 4.8;
    const fullStars = Math.floor(val);
    const hasHalf = val % 1 >= 0.5;
    const emptyCount = Math.max(0, 5 - Math.ceil(val));

    const starsText = '★'.repeat(fullStars) + (hasHalf ? '½' : '') + '☆'.repeat(emptyCount);

    return (
        <span className="star-rating">
            {starsText} <small>({val})</small>
        </span>
    );
}

