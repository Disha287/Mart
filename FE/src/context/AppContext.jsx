import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { initDatabase, SEED_DATA } from '../data/seedData';
import { dbGet, dbSet, getStoredSession, saveStoredSession } from '../utils/helpers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
    useMemo(() => {
        initDatabase(false);
    }, []);

    const [user, setUserState] = useState(() => getStoredSession());
    const [users, setUsers] = useState(() => dbGet('users'));
    const [products, setProducts] = useState(() => dbGet('products'));
    const [cart, setCart] = useState(() => dbGet('cart'));
    const [wishlist, setWishlist] = useState(() => dbGet('wishlist'));
    const [orders, setOrders] = useState(() => dbGet('orders'));
    const [donations, setDonations] = useState(() => dbGet('donations'));
    const [tuckShop] = useState(() => dbGet('tuckshop'));
    const [serviceProviders, setServiceProviders] = useState(() => dbGet('service_providers'));
    const [academicRequests, setAcademicRequests] = useState(() => dbGet('academic_requests'));
    const [reviews, setReviews] = useState(() => {
        const stored = dbGet('user_reviews');
        return stored && stored.length > 0 ? stored : SEED_DATA.reviews;
    });
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'info') => {
        const id = 'toast_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
        setToasts((prev) => [...prev, { id, message, type, leaving: false }]);
        setTimeout(() => {
            setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, 300);
        }, 3500);
    }, []);

    const setCurrentUser = useCallback((nextUser) => {
        saveStoredSession(nextUser);
        setUserState(nextUser);
    }, []);

    const logoutUser = useCallback(() => {
        saveStoredSession(null);
        setUserState(null);
        showToast('Logged out successfully.', 'info');
    }, [showToast]);

    const persistProducts = useCallback((updater) => {
        setProducts((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('products', next);
            return next;
        });
    }, []);

    const persistCart = useCallback((updater) => {
        setCart((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('cart', next);
            return next;
        });
    }, []);

    const persistWishlist = useCallback((updater) => {
        setWishlist((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('wishlist', next);
            return next;
        });
    }, []);

    const persistOrders = useCallback((updater) => {
        setOrders((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('orders', next);
            return next;
        });
    }, []);

    const persistDonations = useCallback((updater) => {
        setDonations((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('donations', next);
            return next;
        });
    }, []);

    const persistServiceProviders = useCallback((updater) => {
        setServiceProviders((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('service_providers', next);
            return next;
        });
    }, []);

    const persistAcademicRequests = useCallback((updater) => {
        setAcademicRequests((prev) => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            dbSet('academic_requests', next);
            return next;
        });
    }, []);

    const toggleWishlist = useCallback(
        (prodId) => {
            let added = false;
            persistWishlist((prev) => {
                if (prev.includes(prodId)) {
                    added = false;
                    return prev.filter((id) => id !== prodId);
                }
                added = true;
                return [...prev, prodId];
            });
            showToast(added ? 'Added to Wishlist' : 'Removed from Wishlist', added ? 'success' : 'info');
        },
        [persistWishlist, showToast]
    );

    const addToCart = useCallback(
        (itemOrProdId, toastText) => {
            persistCart((prev) => {
                if (typeof itemOrProdId === 'string') {
                    const existing = prev.find((i) => i.productId === itemOrProdId);
                    if (existing) {
                        return prev.map((i) =>
                            i.productId === itemOrProdId ? { ...i, quantity: (i.quantity || 1) + 1 } : i
                        );
                    }
                    return [...prev, { productId: itemOrProdId, quantity: 1 }];
                }
                const existing = prev.find((i) => i.productId === itemOrProdId.productId);
                if (existing) {
                    return prev.map((i) =>
                        i.productId === itemOrProdId.productId
                            ? { ...i, quantity: (i.quantity || 1) + 1 }
                            : i
                    );
                }
                return [...prev, { ...itemOrProdId, quantity: 1 }];
            });
            showToast(toastText || 'Item added to Shopping Cart!', 'success');
        },
        [persistCart, showToast]
    );

    const moveWishlistToCart = useCallback(
        (prodId) => {
            persistCart((prev) => {
                const existing = prev.find((i) => i.productId === prodId);
                if (existing) {
                    return prev.map((i) => (i.productId === prodId ? { ...i, quantity: i.quantity + 1 } : i));
                }
                return [...prev, { productId: prodId, quantity: 1 }];
            });
            persistWishlist((prev) => prev.filter((id) => id !== prodId));
            showToast('Moved item to Shopping Cart!', 'success');
        },
        [persistCart, persistWishlist, showToast]
    );

    const updateCartQuantity = useCallback(
        (prodId, delta) => {
            persistCart((prev) =>
                prev
                    .map((item) =>
                        item.productId === prodId ? { ...item, quantity: item.quantity + delta } : item
                    )
                    .filter((item) => item.quantity > 0)
            );
        },
        [persistCart]
    );

    const toggleCartSelection = useCallback(
        (prodId, isChecked) => {
            persistCart((prev) =>
                prev.map((item) => (item.productId === prodId ? { ...item, selected: isChecked } : item))
            );
        },
        [persistCart]
    );

    const removeFromCart = useCallback(
        (prodId) => {
            persistCart((prev) => prev.filter((item) => item.productId !== prodId));
            showToast('Item removed from cart', 'info');
        },
        [persistCart, showToast]
    );

    const checkoutCart = useCallback(() => {
        if (!user) {
            showToast('Please login to place your order', 'warning');
            return { ok: false, requireLogin: true };
        }
        const selectedItems = cart.filter((item) => item.selected !== false);
        if (selectedItems.length === 0) {
            showToast('Please select at least one item to order', 'warning');
            return { ok: false };
        }

        const nextProducts = products.map((p) => ({ ...p }));
        const createdOrders = [];

        selectedItems.forEach((item) => {
            let name = 'Campus Item';
            let price = 0;
            let sellerName = 'Student Seller';
            let sellerPhone = '9123456789';

            if (item.isTuck) {
                name = item.name;
                price = item.price;
                sellerName = 'Campus Tuck Shop';
            } else {
                const p = nextProducts.find((prod) => prod.id === item.productId);
                if (p) {
                    name = p.name;
                    price = p.price;
                    sellerName = p.sellerName;
                    sellerPhone = p.sellerPhone || '9123456789';
                    if (p.stock !== undefined) {
                        p.stock = Math.max(0, p.stock - item.quantity);
                    }
                }
            }

            createdOrders.push({
                id: 'ord_' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100),
                productId: item.productId,
                productName: name,
                price,
                quantity: item.quantity,
                sellerName,
                sellerPhone,
                buyerId: user.id,
                buyerName: user.name,
                date: new Date().toISOString().split('T')[0],
                status: 'Order Placed',
                rated: false
            });
        });

        persistProducts(nextProducts);
        persistOrders((prev) => [...prev, ...createdOrders]);
        persistCart((prev) => prev.filter((item) => item.selected === false));
        showToast('Order placed successfully! Contact sellers on WhatsApp.', 'success');
        return { ok: true };
    }, [cart, persistCart, persistOrders, persistProducts, products, showToast, user]);

    const placeDirectOrder = useCallback(
        (product) => {
            if (!user) {
                showToast('Please login to place an order', 'warning');
                return null;
            }
            const order = {
                id: 'ord_' + Date.now().toString().slice(-6),
                productId: product.id,
                productName: product.name,
                price: product.price,
                quantity: 1,
                sellerName: product.sellerName,
                sellerPhone: product.sellerPhone || '9123456789',
                buyerId: user.id,
                buyerName: user.name,
                date: new Date().toISOString().split('T')[0],
                status: 'Order Placed',
                rated: false
            };

            persistOrders((prev) => [...prev, order]);
            persistProducts((prev) =>
                prev.map((p) =>
                    p.id === product.id && p.stock !== undefined
                        ? { ...p, stock: Math.max(0, p.stock - 1) }
                        : p
                )
            );
            return order;
        },
        [persistOrders, persistProducts, showToast, user]
    );

    const markOrderCompleted = useCallback(
        (orderId) => {
            persistOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, status: 'Completed' } : o))
            );
            showToast(`Order #${orderId} marked as Completed!`, 'success');
        },
        [persistOrders, showToast]
    );

    const submitOrderRating = useCallback(
        (orderId, stars) => {
            persistOrders((prev) =>
                prev.map((o) => (o.id === orderId ? { ...o, rated: true, ratingGiven: stars } : o))
            );
            showToast(`Thank you! Submitted ${stars}-star rating for seller.`, 'success');
        },
        [persistOrders, showToast]
    );

    const addProduct = useCallback(
        (newProduct) => {
            persistProducts((prev) => [newProduct, ...prev]);
            showToast('Product listing published successfully!', 'success');
        },
        [persistProducts, showToast]
    );

    const updateProductPrice = useCallback(
        (prodId, newPrice) => {
            persistProducts((prev) =>
                prev.map((p) => (p.id === prodId ? { ...p, price: Number(newPrice) } : p))
            );
            showToast('Listing price updated!', 'success');
        },
        [persistProducts, showToast]
    );

    const deleteProduct = useCallback(
        (prodId) => {
            persistProducts((prev) => prev.filter((p) => p.id !== prodId));
            showToast('Listing deleted from marketplace', 'info');
        },
        [persistProducts, showToast]
    );

    const placeBid = useCallback(
        (prodId, amount) => {
            if (!user) {
                showToast('Please login to place a bid', 'warning');
                return { ok: false, requireLogin: true };
            }
            const target = products.find((p) => p.id === prodId);
            if (!target) return { ok: false };
            const currentHighest = target.currentBid || target.price;
            if (!amount || amount <= currentHighest) {
                showToast(`Bid must be higher than current price of ₹${currentHighest.toLocaleString('en-IN')}`, 'error');
                return { ok: false };
            }
            const newBid = {
                bidderId: user.id,
                bidderName: user.name,
                amount: Number(amount),
                date: new Date().toISOString().split('T')[0]
            };
            persistProducts((prev) =>
                prev.map((p) =>
                    p.id === prodId
                        ? { ...p, currentBid: Number(amount), bids: [newBid, ...(p.bids || [])] }
                        : p
                )
            );
            showToast(`Bid of ₹${Number(amount).toLocaleString('en-IN')} placed successfully!`, 'success');
            return { ok: true };
        },
        [persistProducts, products, showToast, user]
    );

    const submitOffer = useCallback(
        (prodId, amount) => {
            if (!user) {
                showToast('Please login to make an offer', 'warning');
                return { ok: false, requireLogin: true };
            }
            if (!amount || amount <= 0) {
                showToast('Please enter a valid offer amount', 'warning');
                return { ok: false };
            }
            const newOffer = {
                offerId: 'off_' + Date.now(),
                buyerId: user.id,
                buyerName: user.name,
                buyerPhone: user.phone || '9876543210',
                amount: Number(amount),
                status: 'Pending',
                date: new Date().toISOString().split('T')[0]
            };
            persistProducts((prev) =>
                prev.map((p) =>
                    p.id === prodId ? { ...p, offers: [newOffer, ...(p.offers || [])] } : p
                )
            );
            showToast(`Offer of ₹${Number(amount).toLocaleString('en-IN')} submitted to seller!`, 'success');
            return { ok: true };
        },
        [persistProducts, showToast, user]
    );

    const updateOfferStatus = useCallback(
        (prodId, offerId, status) => {
            persistProducts((prev) =>
                prev.map((p) => {
                    if (p.id !== prodId || !p.offers) return p;
                    return {
                        ...p,
                        offers: p.offers.map((of) => (of.offerId === offerId ? { ...of, status } : of))
                    };
                })
            );
            showToast(`Offer marked as ${status}!`, 'info');
        },
        [persistProducts, showToast]
    );

    const cancelOffer = useCallback(
        (prodId, offerId) => {
            persistProducts((prev) =>
                prev.map((p) => {
                    if (p.id !== prodId || !p.offers) return p;
                    return { ...p, offers: p.offers.filter((of) => of.offerId !== offerId) };
                })
            );
            showToast('Your price negotiation offer has been cancelled.', 'info');
        },
        [persistProducts, showToast]
    );

    const orderAtOfferPrice = useCallback(
        (prodId, offerAmount) => {
            const p = products.find((item) => item.id === prodId);
            if (!p) {
                showToast('Product not found', 'error');
                return false;
            }
            const activeUser = user || { id: 'usr_buyer_1', name: 'Rahul Sharma', phone: '9876543210' };
            const newOrder = {
                id: 'ord_' + Date.now(),
                productId: p.id,
                productName: p.name,
                price: offerAmount,
                quantity: 1,
                totalAmount: offerAmount,
                sellerId: p.sellerId,
                sellerName: p.sellerName,
                sellerPhone: p.sellerPhone || '9123456789',
                buyerId: activeUser.id,
                buyerName: activeUser.name,
                buyerPhone: activeUser.phone || '9876543210',
                date: new Date().toISOString().split('T')[0],
                orderDate: new Date().toISOString().split('T')[0],
                status: 'Confirmed (Accepted Offer)',
                paymentMethod: 'Campus Cash on Handover',
                rated: false
            };
            persistOrders((prev) => [newOrder, ...prev]);
            showToast(`Order placed for "${p.name}" at your negotiated price of ₹${Number(offerAmount).toLocaleString('en-IN')}!`, 'success');
            return true;
        },
        [persistOrders, products, showToast, user]
    );

    const selectAuctionWinner = useCallback(
        (prodId, bidderId, bidderName, amount) => {
            const targetProd = products.find((p) => p.id === prodId);
            if (!targetProd) return;
            const newOrder = {
                id: 'ord_' + Date.now().toString().slice(-6),
                productId: targetProd.id,
                productName: targetProd.name + ' (Auction Winner)',
                price: amount,
                quantity: 1,
                sellerName: targetProd.sellerName,
                sellerPhone: targetProd.sellerPhone || '9123456789',
                buyerId: bidderId,
                buyerName: bidderName,
                date: new Date().toISOString().split('T')[0],
                status: 'Confirmed',
                rated: false
            };
            persistOrders((prev) => [...prev, newOrder]);
            showToast(`Selected ${bidderName} as auction winner! Order created.`, 'success');
        },
        [persistOrders, products, showToast]
    );

    const addDonation = useCallback(
        (donation) => {
            persistDonations((prev) => [donation, ...prev]);
            showToast('Item donated successfully! Thank you for your generosity.', 'success');
        },
        [persistDonations, showToast]
    );

    const claimDonation = useCallback(
        (donationId, receiverName, receiverPhone) => {
            let claimedItem = null;
            persistDonations((prev) =>
                prev.map((d) => {
                    if (d.id === donationId) {
                        claimedItem = { ...d, status: 'Claimed', receiverName, receiverPhone };
                        return claimedItem;
                    }
                    return d;
                })
            );
            showToast('Item successfully claimed! Redirecting to WhatsApp...', 'success');
            return claimedItem;
        },
        [persistDonations, showToast]
    );

    const addServiceProvider = useCallback(
        (provider) => {
            persistServiceProviders((prev) => [provider, ...prev]);
            showToast('Registered as Service Provider successfully!', 'success');
        },
        [persistServiceProviders, showToast]
    );

    const addAcademicRequest = useCallback(
        (reqItem) => {
            persistAcademicRequests((prev) => [reqItem, ...prev]);
            showToast('Academic requirement posted successfully!', 'success');
        },
        [persistAcademicRequests, showToast]
    );

    const addAcademicMentor = useCallback(
        (mentor) => {
            persistServiceProviders((prev) => [mentor, ...prev]);
            showToast('🌟 Successfully registered as a Campus Academic Mentor!', 'success');
        },
        [persistServiceProviders, showToast]
    );

    const rateMentor = useCallback(
        (mentorId, givenStars, feedback) => {
            let ratedName = '';
            persistServiceProviders((prev) =>
                prev.map((mentor) => {
                    if (mentor.id !== mentorId) return mentor;
                    ratedName = mentor.name;
                    const currentCount = mentor.completedCount || 0;
                    const currentRating = mentor.rating || 5.0;
                    const updatedRating = Number(
                        (((currentRating * currentCount) + givenStars) / (currentCount + 1)).toFixed(1)
                    );
                    const reviewerName = user ? user.name || user.username : 'Anonymous Student';
                    const newReview = {
                        reviewerName,
                        rating: givenStars,
                        comment: feedback || 'No comment left.',
                        date: new Date().toISOString().split('T')[0]
                    };
                    return {
                        ...mentor,
                        rating: updatedRating,
                        completedCount: currentCount + 1,
                        reviews: [newReview, ...(mentor.reviews || [])]
                    };
                })
            );
            if (ratedName) {
                showToast(`⭐ Review submitted successfully for ${ratedName}!`, 'success');
            }
        },
        [persistServiceProviders, showToast, user]
    );

    const addReview = useCallback(
        (newRev) => {
            setReviews((prev) => {
                const next = [newRev, ...prev];
                dbSet('user_reviews', next);
                return next;
            });
            showToast('Thank you! Your peer review has been published.', 'success');
        },
        [showToast]
    );

    const updateUserProfile = useCallback(
        (updatedFields) => {
            const baseUser = user || users[0];
            if (!baseUser) return;
            const updatedUser = { ...baseUser, ...updatedFields };
            setCurrentUser(updatedUser);
            setUsers((prev) => {
                const next = prev.map((u) => (u.id === updatedUser.id ? updatedUser : u));
                dbSet('users', next);
                return next;
            });
            showToast('Profile updated successfully!', 'success');
        },
        [setCurrentUser, showToast, user, users]
    );

    const resetDatabase = useCallback(() => {
        initDatabase(true);
        setUsers(dbGet('users'));
        setProducts(dbGet('products'));
        setCart(dbGet('cart'));
        setWishlist(dbGet('wishlist'));
        setOrders(dbGet('orders'));
        setDonations(dbGet('donations'));
        setServiceProviders(dbGet('service_providers'));
        setAcademicRequests(dbGet('academic_requests'));
        setReviews(dbGet('user_reviews'));
        showToast('Database reset to defaults', 'info');
    }, [showToast]);

    const toggleDemoRole = useCallback(() => {
        let nextUser;
        if (user && user.role === 'buyer') {
            nextUser =
                users.find((u) => u.role === 'seller') || {
                    id: 'usr_seller_1',
                    name: 'Aman Verma',
                    role: 'seller',
                    phone: '9123456789'
                };
            showToast('Switched to Seller View (Aman Verma)', 'info');
        } else {
            nextUser =
                users.find((u) => u.role === 'buyer') || {
                    id: 'usr_buyer_1',
                    name: 'Rahul Sharma',
                    role: 'buyer',
                    phone: '9876543210'
                };
            showToast('Switched to Buyer View (Rahul Sharma)', 'info');
        }
        setCurrentUser(nextUser);
        return nextUser;
    }, [setCurrentUser, showToast, user, users]);

    useEffect(() => {
        const handleStorageSync = () => {
            setUserState(getStoredSession());
        };
        window.addEventListener('storage', handleStorageSync);
        return () => window.removeEventListener('storage', handleStorageSync);
    }, []);

    const cartCount = useMemo(
        () => cart.reduce((sum, item) => sum + (item.quantity || 1), 0),
        [cart]
    );

    const value = {
        user,
        users,
        products,
        cart,
        cartCount,
        wishlist,
        orders,
        donations,
        tuckShop,
        serviceProviders,
        academicRequests,
        reviews,
        toasts,
        showToast,
        setCurrentUser,
        logoutUser,
        toggleWishlist,
        addToCart,
        moveWishlistToCart,
        updateCartQuantity,
        toggleCartSelection,
        removeFromCart,
        checkoutCart,
        placeDirectOrder,
        markOrderCompleted,
        submitOrderRating,
        addProduct,
        updateProductPrice,
        deleteProduct,
        placeBid,
        submitOffer,
        updateOfferStatus,
        cancelOffer,
        orderAtOfferPrice,
        selectAuctionWinner,
        addDonation,
        claimDonation,
        addServiceProvider,
        addAcademicRequest,
        addAcademicMentor,
        rateMentor,
        addReview,
        updateUserProfile,
        resetDatabase,
        toggleDemoRole
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used inside AppProvider');
    return ctx;
}

