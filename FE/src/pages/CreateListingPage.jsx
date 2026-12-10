import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const DEFAULT_SELLER = { id: 'usr_seller_1', name: 'Aman Verma', phone: '9123456789' };
const DEFAULT_PRODUCT_IMAGE = 'assets/images/products/unsplash_cae5bbb5554ed3a2e0e6e4de8f93a84c.jpg';
const ORIGINAL_PRICE_MULTIPLIER = 1.3;
const REDIRECT_DELAY_MS = 1200;

const LISTING_CATEGORIES = [
    { value: 'Academic', label: '📚 Academic & Books' },
    { value: 'Electronics', label: '💻 Electronics & Tech' },
    { value: 'Fashion', label: '👕 Clothing & Fashion' },
    { value: 'Food', label: '🍔 Food & Snacks' },
    { value: 'Birthday & Events', label: '🎂 Birthday & Celebrations' },
    { value: 'Lifestyle', label: '🏠 Lifestyle & Hostel' },
    { value: 'Design & Creative', label: '🎨 Design & Creative' }
];

const LISTING_CONDITIONS = [
    { value: 'New', label: 'Brand New' },
    { value: 'Like New', label: 'Like New' },
    { value: 'Good', label: 'Good Condition' },
    { value: 'Fair', label: 'Fair / Usable' }
];

function buildListingPayload({ name, category, numPrice, condition, listingType, stock, location, description, imagePreview, activeUser }) {
    return {
        id: 'prod_' + Date.now(),
        name: name.trim(),
        category,
        price: numPrice,
        originalPrice: Math.round(numPrice * ORIGINAL_PRICE_MULTIPLIER),
        condition,
        listingType,
        stock: Number(stock) || 1,
        currentBid: listingType === 'bidding' ? numPrice : null,
        sellerId: activeUser.id,
        sellerName: activeUser.name,
        sellerPhone: activeUser.phone || DEFAULT_SELLER.phone,
        sellerRating: activeUser.rating || 4.8,
        trustScore: activeUser.trustScore || 92,
        location: location.trim(),
        description: description.trim(),
        image: imagePreview || DEFAULT_PRODUCT_IMAGE,
        rating: 5.0,
        bids: [],
        offers: [],
        dateAdded: new Date().toISOString().split('T')[0],
        views: 1
    };
}

export default function CreateListingPage() {
    const { user, addProduct, showToast } = useApp();
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [listingType, setListingType] = useState('fixed');
    const [category, setCategory] = useState('Academic');
    const [condition, setCondition] = useState('Like New');
    const [location, setLocation] = useState('');
    const [stock, setStock] = useState(1);
    const [description, setDescription] = useState('');
    const [imagePreview, setImagePreview] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
            setImagePreview(evt.target.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const numPrice = Number(price);
        if (!name.trim() || !numPrice || !category || !location.trim() || !description.trim()) {
            showToast('Please fill in all required fields', 'warning');
            return;
        }

        const activeUser = user || DEFAULT_SELLER;

        addProduct(
            buildListingPayload({
                name,
                category,
                numPrice,
                condition,
                listingType,
                stock,
                location,
                description,
                imagePreview,
                activeUser
            })
        );

        setTimeout(() => navigate('/my-listings'), REDIRECT_DELAY_MS);
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--accent-orange)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>
                        <span aria-hidden="true">🏷️</span> Sell Product / Create Listing
                    </h1>
                    <p style={{ color: '#FFF4EC' }}>List your books, gadgets, apparel, or campus items for sale or auction</p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '680px' }}>
                    <div className="card" style={{ padding: '2.5rem', borderTop: '5px solid var(--accent-orange)' }}>
                        <form id="create-listing-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="list-name" className="form-label">Product Name / Title</label>
                                <input
                                    type="text"
                                    id="list-name"
                                    className="form-control"
                                    placeholder="e.g. Casio Scientific Calculator FX-991EX"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                                <div className="form-group">
                                    <label htmlFor="list-price" className="form-label">Selling Price (₹)</label>
                                    <input
                                        type="number"
                                        id="list-price"
                                        className="form-control"
                                        placeholder="850"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="list-type" className="form-label">Listing Type</label>
                                    <select
                                        id="list-type"
                                        className="form-select"
                                        value={listingType}
                                        onChange={(e) => setListingType(e.target.value)}
                                        required
                                    >
                                        <option value="fixed">Fixed Price</option>
                                        <option value="bidding">Auction / Bidding</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                                <div className="form-group">
                                    <label htmlFor="list-category" className="form-label">Category</label>
                                    <select
                                        id="list-category"
                                        className="form-select"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        {LISTING_CATEGORIES.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="list-condition" className="form-label">Condition</label>
                                    <select
                                        id="list-condition"
                                        className="form-select"
                                        value={condition}
                                        onChange={(e) => setCondition(e.target.value)}
                                        required
                                    >
                                        {LISTING_CONDITIONS.map((item) => (
                                            <option key={item.value} value={item.value}>
                                                {item.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                                <div className="form-group">
                                    <label htmlFor="list-location" className="form-label">Pickup Location</label>
                                    <input
                                        type="text"
                                        id="list-location"
                                        className="form-control"
                                        placeholder="e.g. Hostel B, Room 204"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="list-quantity" className="form-label">Stock Quantity</label>
                                    <input
                                        type="number"
                                        id="list-quantity"
                                        className="form-control"
                                        placeholder="1"
                                        min={1}
                                        value={stock}
                                        onChange={(e) => setStock(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="list-image-file" className="form-label">Upload Product Image (FileReader Preview Supported)</label>
                                <input
                                    type="file"
                                    id="list-image-file"
                                    className="form-control"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                                {imagePreview && (
                                    <img
                                        id="image-preview"
                                        src={imagePreview}
                                        alt="Preview"
                                        style={{ maxHeight: '180px', marginTop: '10px', borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
                                    />
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="list-desc" className="form-label">Detailed Product Description</label>
                                <textarea
                                    id="list-desc"
                                    className="form-control"
                                    rows={4}
                                    placeholder="Describe the item condition, inclusions, and reason for selling..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-accent btn-block btn-lg" style={{ marginTop: '1rem' }}>
                                <span aria-hidden="true">🚀</span> Publish Product Listing
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

