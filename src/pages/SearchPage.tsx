import React from 'react';
import { ArrowLeft, Search, Camera, Filter, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import './SearchPage.css';

const products = [
  {
    id: 'lg-kulkas',
    brand: 'LG',
    title: 'LG Kulkas 2 Pintu 202L / 187L GN-B202SQIB',
    price: 3497000,
    originalPrice: null,
    discount: '10%',
    rating: 4.9,
    reviews: '91.4k',
    isMall: true,
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&q=80',
    tags: ['Promo XTRA', 'Cicilan 0%'],
    location: 'Jakarta Selatan'
  },
  {
    id: 'toshiba-side-by-side',
    brand: 'TOSHIBA',
    title: 'TOSHIBA GR RS 696WE SIDE BY SIDE REFRIGERATOR 555 LITER ORIGINAL BRAND',
    price: 8022900,
    originalPrice: 8364300,
    discount: '2%',
    rating: 5.0,
    sold: '2 sold',
    isStar: true,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&q=80',
    tags: ['Gratis Ongkir', 'Cicilan 0%'],
    location: 'Bekasi'
  },
  {
    id: 'modena-multidoor',
    brand: 'MODENA',
    title: 'MODENA RF 4310 MABK Multidoor Refrigerator 4 Pintu',
    price: 10488912,
    originalPrice: null,
    discount: '7%',
    rating: 4.9,
    isMall: true,
    isOriginal: true,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=500&q=80',
    tags: ['Promo XTRA+', 'Cicilan 0%'],
    location: 'Jakarta Selatan'
  },
  {
    id: 'electrolux-freezer',
    brand: 'Electrolux',
    title: 'Electrolux EQE4905A-B Freezer Kapasitas Besar',
    price: 7999000,
    originalPrice: null,
    discount: null,
    rating: 4.8,
    isMall: true,
    image: 'https://images.unsplash.com/photo-1588854337115-1c67d9247e0d?w=500&q=80',
    tags: ['Free Shipping'],
    location: 'Jakarta Barat'
  }
];

export default function SearchPage() {
  const formatPrice = (price: number) => {
    return 'Rp' + price.toLocaleString('id-ID');
  };

  return (
    <div className="search-page">
      {/* Header */}
      <div className="search-header">
        <button className="back-btn">
          <ArrowLeft size={24} />
        </button>
        <div className="search-input-container">
          <Search size={18} color="#ee4d2d" />
          <input type="text" placeholder="kulkas 2 pintu" defaultValue="kulkas 2 pintu" />
          <Camera size={18} color="#757575" />
        </div>
        <button className="action-btn">
          <Filter size={20} />
        </button>
      </div>

      {/* Filters */}
      <div className="filter-section">
        <button className="filter-chip primary-text"><Zap size={12} style={{marginRight: '4px', verticalAlign: 'middle'}}/>INSTANT</button>
        <button className="filter-chip">Mall</button>
        <button className="filter-chip">Promo XTRA</button>
        <button className="filter-chip">No Frost</button>
        <button className="filter-chip">Promo XTRA+</button>
        <button className="filter-chip">SPayLater 0%</button>
        <button className="filter-chip">Star</button>
        <button className="filter-chip">Smart Inverter</button>
      </div>

      {/* Product List */}
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="product-card">
            <img src={product.image} alt={product.title} className="product-image" />
            <div className="product-details">
              <div className="text-truncate-2 product-title">
                {product.isMall && <span className="mall-tag">Mall</span>}
                {product.isStar && <span className="star-tag">Star</span>}
                {' '}{product.title}
              </div>
              
              <div className="tag-container">
                {product.tags.map((tag, idx) => (
                  <span key={idx} className="promo-tag">{tag}</span>
                ))}
              </div>

              <div className="product-price">{formatPrice(product.price)}</div>
              
              <div className="product-footer">
                <div className="rating">
                  <Star size={10} fill="#ffb53d" />
                  <span>{product.rating}</span>
                </div>
                <div className="sold-count">
                  {product.reviews ? `${product.reviews} Reviews` : product.sold}
                </div>
              </div>
              <div className="product-footer" style={{marginTop: '4px', justifyContent: 'flex-start', gap: '4px'}}>
                 <span style={{color: '#26aa99'}}>🚚</span> <span>{product.location}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
