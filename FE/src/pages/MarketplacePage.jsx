import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

export default function MarketplacePage() {
    const { products } = useApp();
    const [searchParams] = useSearchParams();

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [category, setCategory] = useState(searchParams.get('cat') || searchParams.get('category') || 'all');
    const [condition, setCondition] = useState('all');
    const [listingType, setListingType] = useState('all');
    const [priceMax, setPriceMax] = useState(50000);
    const [sort, setSort] = useState('newest');

    useEffect(() => {
        const catParam = searchParams.get('cat') || searchParams.get('category');
        const searchParam = searchParams.get('search');
        if (catParam) setCategory(catParam);
        if (searchParam !== null) setSearch(searchParam);
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        const query = search.toLowerCase().trim();

        return products
            .filter((p) => {
                if (query) {
                    const matchName = p.name.toLowerCase().includes(query);
                    const matchDesc = p.description ? p.description.toLowerCase().includes(query) : false;
                    const matchSeller = p.sellerName ? p.sellerName.toLowerCase().includes(query) : false;
                    const matchCat = p.category ? p.category.toLowerCase().includes(query) : false;
                    if (!matchName && !matchDesc && !matchSeller && !matchCat) return false;
                }

                if (category !== 'all') {
                    const filterCat = category.toLowerCase().trim();
                    const prodCat = (p.category || '').toLowerCase().trim();
                    if (!prodCat.includes(filterCat) && !filterCat.includes(prodCat)) return false;
                }

                if (condition !== 'all') {
                    if ((p.condition || '').toLowerCase() !== condition.toLowerCase()) return false;
                }

                if (listingType !== 'all') {
                    if (p.listingType !== listingType) return false;
                }

                if (p.price > priceMax) return false;
                if (p.stock !== undefined && p.stock <= 0) return false;
                return true;
            })
            .sort((a, b) => {
                if (sort === 'price-low') return a.price - b.price;
                if (sort === 'price-high') return b.price - a.price;
                if (sort === 'rating') return (b.rating || 0) - (a.rating || 0);
                return new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0);
            });
    }, [category, condition, listingType, priceMax, products, search, sort]);

    const resetFilters = () => {
        setSearch('');
        setCategory('all');
        setCondition('all');
        setListingType('all');
        setPriceMax(50000);
        setSort('newest');
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2.5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2.2rem', color: 'var(--neutral-white)', marginBottom: '0.5rem' }}>
                        Campus Student Marketplace
                    </h1>
                    <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
                        Discover verified products, textbooks, gadgets, and gear from peer students
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }} className="responsive-layout">
                        <aside className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '1.25rem',
                                    paddingBottom: '0.75rem',
                                    borderBottom: '1px solid var(--neutral-border)'
                                }}
                            >
                                <h3 style={{ fontSize: '1.15rem' }}>Filter Products</h3>
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--secondary-blue)',
                                        fontSize: '0.85rem',
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Search Keywords</label>
                                <input
                                    type="text"
                                    id="search-input"
                                    className="form-control"
                                    placeholder="Search product or seller..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <select
                                    id="filter-category"
                                    className="form-select"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="all">All Categories</option>
                                    <option value="Academic">📚 Academic &amp; Books</option>
                                    <option value="Electronics">💻 Electronics &amp; Tech</option>
                                    <option value="Fashion">👕 Clothing &amp; Fashion</option>
                                    <option value="Lifestyle">🏠 Lifestyle &amp; Hostel</option>
                                    <option value="Stationery">✏️ Stationery &amp; Supplies</option>
                                    <option value="Gaming">🎮 Sports &amp; Gaming</option>
                                    <option value="Food">🍔 Food &amp; Snacks</option>
                                    <option value="Birthday & Events">🎂 Birthday &amp; Celebrations</option>
                                    <option value="Design & Creative">🎨 Design &amp; Creative</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Condition</label>
                                <select
                                    id="filter-condition"
                                    className="form-select"
                                    value={condition}
                                    onChange={(e) => setCondition(e.target.value)}
                                >
                                    <option value="all">All Conditions</option>
                                    <option value="New">Brand New</option>
                                    <option value="Like New">Like New</option>
                                    <option value="Good">Good Condition</option>
                                    <option value="Fair">Fair / Usable</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Listing Type</label>
                                <select
                                    id="filter-type"
                                    className="form-select"
                                    value={listingType}
                                    onChange={(e) => setListingType(e.target.value)}
                                >
                                    <option value="all">All Types</option>
                                    <option value="fixed">Fixed Price</option>
                                    <option value="bidding">Auction / Bidding</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Max Price</span>
                                    <span id="price-val" style={{ color: 'var(--secondary-blue)', fontWeight: 700 }}>
                                        {formatCurrency(priceMax)}
                                    </span>
                                </label>
                                <input
                                    type="range"
                                    id="price-range"
                                    min={100}
                                    max={50000}
                                    step={100}
                                    value={priceMax}
                                    onChange={(e) => setPriceMax(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: 'var(--secondary-blue)' }}
                                />
                            </div>
                        </aside>

                        <div>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '1.5rem',
                                    background: 'var(--neutral-white)',
                                    padding: '1rem 1.25rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--neutral-border)'
                                }}
                            >
                                <span id="product-count" style={{ fontWeight: 600, color: 'var(--primary-charcoal)' }}>
                                    {filteredProducts.length} Products Found
                                </span>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Sort By:</label>
                                    <select
                                        id="sort-select"
                                        className="form-select"
                                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', width: 'auto' }}
                                        value={sort}
                                        onChange={(e) => setSort(e.target.value)}
                                    >
                                        <option value="newest">Newest Arrivals</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Highest Rated</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3" id="marketplace-grid">
                                {filteredProducts.length === 0 ? (
                                    <div
                                        style={{
                                            gridColumn: '1 / -1',
                                            textAlign: 'center',
                                            padding: '4rem 1.5rem',
                                            background: 'var(--neutral-white)',
                                            borderRadius: 'var(--radius-lg)',
                                            border: '1px solid var(--neutral-border)'
                                        }}
                                    >
                                        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🔍</div>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products match your search</h3>
                                        <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                            Try adjusting your filters or search keywords to find campus gear.
                                        </p>
                                        <button type="button" onClick={resetFilters} className="btn btn-primary">
                                            Reset Filters
                                        </button>
                                    </div>
                                ) : (
                                    filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

