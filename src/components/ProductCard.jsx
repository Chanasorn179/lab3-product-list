import React from 'react';
import PropTypes from 'prop-types';

function ProductCard({ product, onAddToCart, onViewDetails }) {
    const { name, image, description, price, originalPrice, discount, rating, inStock } = product;

    // ฟังก์ชันแสดงดาว
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 !== 0;
        const stars = [];

        for (let i = 0; i < fullStars; i++) stars.push('★');
        if (halfStar) stars.push('☆');
        while (stars.length < 5) stars.push('✩');
        return stars.join('');
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img
                    src={image}
                    alt={name}
                    onError={(e) => (e.target.src = 'https://placehold.co/300x300/cccccc/666666?text=No+Image')}
                />
            </div>

            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                <p className="product-description">{description}</p>

                {/* ดาว + คะแนน */}
                <div style={{ color: '#ffc107', marginBottom: '8px' }}>
                    {renderStars(rating)} <span style={{ color: '#333' }}>({rating})</span>
                </div>

                {/* ส่วนลดราคา */}
                <div className="product-price">
                    ฿{price.toLocaleString()}
                    {discount > 0 && (
                        <span className="discount-text"> ลด {discount}%</span>
                    )}
                </div>
                {discount > 0 && (
                    <div className="original-price">
                        <del>฿{originalPrice.toLocaleString()}</del>
                    </div>
                )}

                <div className="product-actions">
                    <button className="btn btn-secondary" onClick={() => onViewDetails(product)}>
                        ดูรายละเอียด
                    </button>
                    <button className="btn btn-primary" onClick={() => onAddToCart(product)} disabled={!inStock}>
                        {inStock ? 'ใส่ตะกร้า' : 'หมดสินค้า'}
                    </button>
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        originalPrice: PropTypes.number,
        discount: PropTypes.number,
        image: PropTypes.string,
        description: PropTypes.string,
        inStock: PropTypes.bool,
        rating: PropTypes.number
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductCard;
