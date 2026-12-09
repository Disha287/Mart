import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';
import { AppProvider } from './context/AppContext';
import AssignmentsPage from './pages/AssignmentsPage';
import AuctionsPage from './pages/AuctionsPage';
import BuyerDashboardPage from './pages/BuyerDashboardPage';
import CartPage from './pages/CartPage';
import ContactPage from './pages/ContactPage';
import CreateListingPage from './pages/CreateListingPage';
import DonationsPage from './pages/DonationsPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import MarketplacePage from './pages/MarketplacePage';
import MyListingsPage from './pages/MyListingsPage';
import OffersPage from './pages/OffersPage';
import OrdersPage from './pages/OrdersPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ProfilePage from './pages/ProfilePage';
import ReviewsPage from './pages/ReviewsPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import ServicesPage from './pages/ServicesPage';
import ShowcasePage from './pages/ShowcasePage';
import SignupPage from './pages/SignupPage';
import TuckShopPage from './pages/TuckShopPage';
import WishlistPage from './pages/WishlistPage';

const ROUTE_TITLES = {
    '/': 'Campus Mart — The Student Marketplace & Catalogue',
    '/login': 'Login | CampusMart',
    '/signup': 'Sign Up | CampusMart',
    '/marketplace': 'Campus Marketplace | CampusMart',
    '/product': 'Product Details | CampusMart',
    '/cart': 'Shopping Cart | CampusMart',
    '/wishlist': 'My Wishlist | CampusMart',
    '/orders': 'My Orders | CampusMart',
    '/create-listing': 'Create Listing | CampusMart',
    '/my-listings': 'My Listings | CampusMart',
    '/seller-dashboard': 'Seller Dashboard | CampusMart',
    '/buyer-dashboard': 'Buyer Dashboard | Campus Mart',
    '/offers': 'Price Negotiation Offers | CampusMart',
    '/auctions': 'Auctions | CampusMart',
    '/assignments': 'Academic Assistance | CampusMart',
    '/donations': 'Campus Free Donations | CampusMart',
    '/services': 'Student Skill Services | CampusMart',
    '/profile': 'User Profile | CampusMart',
    '/contact': 'Contact Us | CampusMart',
    '/reviews': 'Reviews | CampusMart',
    '/showcase': 'Client Showcase | CampusMart',
    '/tuck-shop': 'Campus Tuck Shop | CampusMart'
};

function LegacyPageRedirect() {
    const { legacyPage } = useParams();
    const location = useLocation();
    const slug = (legacyPage || '').replace(/\.html$/i, '');
    const target = slug === 'index' || !slug ? '/' : `/${slug}`;
    return <Navigate to={`${target}${location.search}`} replace />;
}

function RouteEffects() {
    const location = useLocation();

    useEffect(() => {
        const path = location.pathname;
        const isLanding = path === '/' || path === '/index.html';
        const isBuyerDashboard = path === '/buyer-dashboard';

        const styleLink = document.getElementById('cm-style-css');
        const responsiveLink = document.getElementById('cm-responsive-css');
        const animLink = document.getElementById('cm-animations-css');
        const editorialLink = document.getElementById('cm-editorial-css');

        if (editorialLink) editorialLink.disabled = !(isLanding || isBuyerDashboard);
        if (styleLink) styleLink.disabled = isLanding;
        if (responsiveLink) responsiveLink.disabled = isLanding || isBuyerDashboard;
        if (animLink) animLink.disabled = isLanding || isBuyerDashboard;

        if (isLanding && editorialLink) {
            const notifyReady = () => {
                window.dispatchEvent(new Event('resize'));
                window.dispatchEvent(new CustomEvent('cm:editorial-ready'));
            };
            if (editorialLink.sheet) {
                notifyReady();
            } else {
                editorialLink.addEventListener('load', notifyReady, { once: true });
            }
        }

        document.title = ROUTE_TITLES[path] || 'CampusMart — Student Marketplace';

        if (!location.hash) {
            window.scrollTo(0, 0);
        }
    }, [location.pathname, location.hash]);

    return null;
}

export default function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <RouteEffects />
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/index.html" element={<Navigate to="/" replace />} />

                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route path="/marketplace" element={<MarketplacePage />} />
                    <Route path="/product" element={<ProductDetailPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/offers" element={<OffersPage />} />
                    <Route path="/auctions" element={<AuctionsPage />} />
                    <Route path="/assignments" element={<AssignmentsPage />} />
                    <Route path="/donations" element={<DonationsPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/reviews" element={<ReviewsPage />} />
                    <Route path="/showcase" element={<ShowcasePage />} />
                    <Route path="/tuck-shop" element={<TuckShopPage />} />

                    <Route
                        path="/create-listing"
                        element={
                            <ProtectedRoute>
                                <CreateListingPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-listings"
                        element={
                            <ProtectedRoute>
                                <MyListingsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/seller-dashboard"
                        element={
                            <ProtectedRoute>
                                <SellerDashboardPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/buyer-dashboard"
                        element={
                            <ProtectedRoute>
                                <BuyerDashboardPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <ProfilePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="/pages/:legacyPage" element={<LegacyPageRedirect />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                <ToastContainer />
            </BrowserRouter>
        </AppProvider>
    );
}

