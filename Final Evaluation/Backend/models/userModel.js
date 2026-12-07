const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { users: initialSeedUsers } = require('../config/seedData');

const LOCAL_USERS_STORE_PATH = path.join(__dirname, '..', 'tmp', 'users.store');

const preparedSeedUsers = initialSeedUsers.map(u => ({
    ...u,
    password: u.password || 'password123',
    isVerified: true,
    verifiedAt: new Date(),
    welcomeEmailSent: true,
    welcomeEmailSentAt: new Date()
}));

function loadLocalUsersStore() {
    try {
        if (!fs.existsSync(LOCAL_USERS_STORE_PATH)) {
            return [...preparedSeedUsers];
        }
        const raw = fs.readFileSync(LOCAL_USERS_STORE_PATH, 'utf8');
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed) || parsed.length === 0) {
            return [...preparedSeedUsers];
        }
        const byEmail = new Map(parsed.map(u => [String(u.email || '').toLowerCase(), u]));
        for (const seedUser of preparedSeedUsers) {
            const key = seedUser.email.toLowerCase();
            if (!byEmail.has(key)) {
                byEmail.set(key, seedUser);
            }
        }
        return Array.from(byEmail.values());
    } catch (err) {
        console.warn('[UserModel] Could not read local users store, falling back to seed users:', err.message);
        return [...preparedSeedUsers];
    }
}

function saveLocalUsersStore(usersList) {
    try {
        const dir = path.dirname(LOCAL_USERS_STORE_PATH);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(LOCAL_USERS_STORE_PATH, JSON.stringify(usersList, null, 2), 'utf8');
    } catch (err) {
        console.warn('[UserModel] Could not persist local users store:', err.message);
    }
}

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, default: null },
    role: { type: String, enum: ['buyer', 'seller'], default: 'buyer' },
    college: { type: String, default: null },
    hostel: { type: String, default: null },
    rating: { type: Number, default: 5.0 },
    trustScore: { type: Number, default: 75 },
    isVerified: { type: Boolean, default: false },
    verifiedAt: { type: Date, default: null },
    welcomeEmailSent: { type: Boolean, default: false },
    welcomeEmailSentAt: { type: Date, default: null },
    joinDate: { type: String, default: () => new Date().toISOString().split('T')[0] },
    avatar: { type: String, default: null }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', userSchema);

class UserModel {
    constructor() {
        this.collection = loadLocalUsersStore();
        this.isSeeded = false;
    }

    refreshLocalStore() {
        this.collection = loadLocalUsersStore();
    }

    async ensureSeeded() {
        if (this.isSeeded || mongoose.connection.readyState !== 1) return;
        try {
            const count = await User.countDocuments();
            if (count === 0) {
                await User.insertMany(preparedSeedUsers);
                console.log(`[UserModel] Seeded ${preparedSeedUsers.length} verified demo users into MongoDB.`);
            }
            this.isSeeded = true;
        } catch (error) {
            console.error('[UserModel Seed Error]:', error.message);
        }
    }

    async find(filters = {}) {
        await this.ensureSeeded();

        if (mongoose.connection.readyState === 1) {
            const query = {};
            if (filters.role) query.role = filters.role;
            if (filters.isVerified !== undefined) query.isVerified = filters.isVerified;
            return await User.find(query).lean();
        }

        this.refreshLocalStore();
        let results = [...this.collection];
        if (filters.role) results = results.filter(u => u.role === filters.role);
        if (filters.isVerified !== undefined) results = results.filter(u => u.isVerified === filters.isVerified);
        return results;
    }

    async findById(id) {
        await this.ensureSeeded();

        if (mongoose.connection.readyState === 1) {
            return await User.findOne({ id }).lean();
        }
        this.refreshLocalStore();
        return this.collection.find(u => u.id === id) || null;
    }

    async findByEmail(email) {
        if (!email) return null;
        await this.ensureSeeded();
        const cleanEmail = email.toLowerCase().trim();

        if (mongoose.connection.readyState === 1) {
            return await User.findOne({ email: cleanEmail }).lean();
        }
        this.refreshLocalStore();
        return this.collection.find(u => u.email.toLowerCase() === cleanEmail) || null;
    }

    async create(userData) {
        const {
            name,
            email,
            password,
            phone,
            role,
            college,
            hostel,
            isVerified = false,
            welcomeEmailSent = false
        } = userData;

        const cleanEmail = email.toLowerCase().trim();
        const id = 'usr_' + Date.now();

        const newUserObj = {
            id,
            name: name.trim(),
            email: cleanEmail,
            password: password || 'password123',
            phone: phone ? phone.trim() : null,
            role: role || 'buyer',
            college: college ? college.trim() : null,
            hostel: hostel ? hostel.trim() : null,
            rating: 5.0,
            trustScore: 75,
            isVerified: Boolean(isVerified),
            verifiedAt: isVerified ? new Date() : null,
            welcomeEmailSent: Boolean(welcomeEmailSent),
            welcomeEmailSentAt: welcomeEmailSent ? new Date() : null,
            joinDate: new Date().toISOString().split('T')[0],
            avatar: null
        };

        if (mongoose.connection.readyState === 1) {
            const created = await User.create(newUserObj);
            return created.toObject();
        }

        this.refreshLocalStore();
        this.collection.push(newUserObj);
        saveLocalUsersStore(this.collection);
        return { ...newUserObj };
    }

    async findByIdAndUpdate(id, updates = {}) {
        if (mongoose.connection.readyState === 1) {
            return await User.findOneAndUpdate(
                { id },
                { $set: updates },
                { returnDocument: 'after', runValidators: true }
            ).lean();
        }

        this.refreshLocalStore();
        const index = this.collection.findIndex(u => u.id === id);
        if (index === -1) return null;
        this.collection[index] = { ...this.collection[index], ...updates };
        saveLocalUsersStore(this.collection);
        return this.collection[index];
    }

    async findByEmailAndUpdate(email, updates = {}) {
        if (!email) return null;
        const cleanEmail = email.toLowerCase().trim();

        if (mongoose.connection.readyState === 1) {
            return await User.findOneAndUpdate(
                { email: cleanEmail },
                { $set: updates },
                { returnDocument: 'after', runValidators: true }
            ).lean();
        }

        this.refreshLocalStore();
        const index = this.collection.findIndex(u => u.email.toLowerCase() === cleanEmail);
        if (index === -1) return null;
        this.collection[index] = { ...this.collection[index], ...updates };
        saveLocalUsersStore(this.collection);
        return this.collection[index];
    }

    async findByIdAndDelete(id) {
        if (mongoose.connection.readyState === 1) {
            return await User.findOneAndDelete({ id }).lean();
        }

        this.refreshLocalStore();
        const index = this.collection.findIndex(u => u.id === id);
        if (index === -1) return null;
        const deleted = this.collection.splice(index, 1)[0];
        saveLocalUsersStore(this.collection);
        return deleted;
    }
}

module.exports = new UserModel();
