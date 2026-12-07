import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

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

        const activeUser = user || { id: 'usr_seller_1', name: 'Aman Verma', phone: '9123456789' };

        addProduct({
            id: 'prod_' + Date.now(),
            name: name.trim(),
            category,
            price: numPrice,
            originalPrice: Math.round(numPrice * 1.3),
            condition,
            listingType,
            stock: Number(stock) || 1,
            currentBid: listingType === 'bidding' ? numPrice : null,
            sellerId: activeUser.id,
            sellerName: activeUser.name,
            sellerPhone: activeUser.phone || '9123456789',
            sellerRating: activeUser.rating || 4.8,
            trustScore: activeUser.trustScore || 92,
            location: location.trim(),
            description: description.trim(),
            image: imagePreview || 'assets/images/products/unsplash_cae5bbb5554ed3a2e0e6e4de8f93a84c.jpg',
            rating: 5.0,
            bids: [],
            offers: [],
            dateAdded: new Date().toISOString().split('T')[0],
            views: 1
        });

        setTimeout(() => navigate('/my-listings'), 1200);
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--accent-orange)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>🏷️ Sell Product / Create Listing</h1>
                    <p style={{ color: '#FFF4EC' }}>List your books, gadgets, apparel, or campus items for sale or auction</p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '680px' }}>
                    <div className="card" style={{ padding: '2.5rem', borderTop: '5px solid var(--accent-orange)' }}>
                        <form id="create-listing-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Product Name / Title</label>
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
                                    <label className="form-label">Selling Price (₹)</label>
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
                                    <label className="form-label">Listing Type</label>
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
                                    <label className="form-label">Category</label>
                                    <select
                                        id="list-category"
                                        className="form-select"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        required
                                    >
                                        <option value="Academic">📚 Academic &amp; Books</option>
                                        <option value="Electronics">💻 Electronics &amp; Tech</option>
                                        <option value="Fashion">👕 Clothing &amp; Fashion</option>
                                        <option value="Food">🍔 Food &amp; Snacks</option>
                                        <option value="Birthday & Events">🎂 Birthday &amp; Celebrations</option>
                                        <option value="Lifestyle">🏠 Lifestyle &amp; Hostel</option>
                                        <option value="Design & Creative">🎨 Design &amp; Creative</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Condition</label>
                                    <select
                                        id="list-condition"
                                        className="form-select"
                                        value={condition}
                                        onChange={(e) => setCondition(e.target.value)}
                                        required
                                    >
                                        <option value="New">Brand New</option>
                                        <option value="Like New">Like New</option>
                                        <option value="Good">Good Condition</option>
                                        <option value="Fair">Fair / Usable</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label">Pickup Location</label>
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
                                    <label className="form-label">Stock Quantity</label>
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
                                <label className="form-label">Upload Product Image (FileReader Preview Supported)</label>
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
                                <label className="form-label">Detailed Product Description</label>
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
                                🚀 Publish Product Listing
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

