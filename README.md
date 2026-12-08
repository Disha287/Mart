# 🎓 CampusMart

## 📁 Repository Structure

| Folder | Description | Tech Stack |
| :--- | :--- | :--- |
| **`CE1/`** | **First Continuous Evaluation Project** — Original vanilla HTML, CSS, JavaScript frontend (`CE1/FrontEnd/`) and backend API (`CE1/Backend/`) | HTML5, CSS3, Vanilla JS, Node.js, Express |
| **`CE2/`** | **Backend Project (MVC Architecture)** — Complete Express REST API with MVC folders (`config/`, `controllers/`, `middleware/`, `models/`, `routes/`, `services/`, `tests/`, `utils/`) and all API endpoints | Node.js, Express, MongoDB/Mongoose, JWT |
| **`FE/`** | **React Frontend Project** — Full React + React Router conversion of the `CE1` vanilla JS project using Vite | React 19, React Router 7, Vite 8 |

### 🚀 Running the Projects

#### 1. Backend (`CE2/`)
```bash
cd CE2
npm install
npm run dev       # Starts API server on http://localhost:5000
npm test          # Runs backend unit & auth integration tests
```

#### 2. React Frontend (`FE/`)
```bash
cd FE
npm install
npm run dev       # Starts React dev server on http://localhost:5173 (proxies /api to :5000)
npm run build     # Builds production bundle into FE/dist
```

---

### Student User Guide

> **Your Campus. Your Marketplace.**

CampusMart is a student-focused digital marketplace where students can **buy, sell, bid, negotiate, discover services, get academic help, donate items, and purchase campus essentials** from one platform.

This guide explains how a student can use CampusMart step-by-step.

---

# 📖 Table of Contents

1. [Getting Started](#-1-getting-started)
2. [Creating an Account](#-2-creating-an-account)
3. [Logging In](#-3-logging-in)
4. [Student Dashboard](#-4-student-dashboard)
5. [Browsing the Marketplace](#-5-browsing-the-marketplace)
6. [Viewing a Product](#-6-viewing-a-product)
7. [Adding a Product to Wishlist](#-7-adding-a-product-to-wishlist)
8. [Adding a Product to Cart](#-8-adding-a-product-to-cart)
9. [Buying a Product](#-9-buying-a-product)
10. [Checking Orders](#-10-checking-orders)
11. [Bidding on Products](#-11-bidding-on-products)
12. [Making an Offer](#-12-making-an-offer)
13. [Selling a Product](#-13-selling-a-product)
14. [Managing Your Listings](#-14-managing-your-listings)
15. [Student Services](#-15-student-services)
16. [Academic Help](#-16-academic-help)
17. [Donations](#-17-donations)
18. [Tuck Shop](#-18-tuck-shop)
19. [Profile & Trust Score](#-19-profile--trust-score)
20. [Logout](#-20-logout)

---

# 🚀 1. Getting Started

Open the CampusMart website.

The **Home Page** is the first page students see.

### From the Home Page, students can:

* Browse the marketplace
* Buy products
* Sell products
* View services
* Find academic help
* Explore donations
* Visit the Tuck Shop
* Login or create an account

<img width="1906" height="874" alt="image" src="https://github.com/user-attachments/assets/36bd37cc-0a9e-44e8-a529-1ebcf61d4d59" />

# 👤 2. Creating an Account

If you are a new student, click the **Sign Up** button.

### Step 1

Click **Sign Up** from the navigation bar.

### Step 2

Fill in your details:

* Full Name
* Email
* Password
* Confirm Password
* Phone Number
* College
* Account Type

### Step 3

Select whether you want to use CampusMart as a:

* **Buyer**
* **Seller**

### Step 4

Click **Create Account**.

After successful registration, you can log in to CampusMart.

<img width="1905" height="866" alt="image" src="https://github.com/user-attachments/assets/112e32a9-04c9-474e-ae0d-ffd6b6e7e824" />


# 🔐 3. Logging In

Already have an account?

Click **Login**.

Enter:

* Email / Phone
* Password
* Account type

Then click **Sign In**.

You will be taken to your respective dashboard.

<img width="1909" height="870" alt="image" src="https://github.com/user-attachments/assets/ac01e6c9-558a-4188-bcd2-361a36ba8f90" />



# 🏠 4. Student Dashboard

After logging in as a student/buyer, you will reach the **Buyer Dashboard**.

The dashboard gives you quick access to important CampusMart features.

You can access:

* Marketplace
* Wishlist
* Cart
* Orders
* Services
* Academic Help
* Donations
* Tuck Shop
* Profile

<img width="1907" height="872" alt="image" src="https://github.com/user-attachments/assets/e9eb09d6-342d-41cf-a725-7177aa58ea19" />



# 🛍️ 5. Browsing the Marketplace

To find products, open **Marketplace**.

You will see products listed by other students.

### You can:

1. Search for a product.
2. Select a category.
3. Apply filters.
4. Sort products.
5. Open a product.
6. Add it to your Wishlist.
7. Add it to your Cart.

### Example

If you need a second-hand calculator:

**Marketplace → Search "Calculator" → Select Product → View Details**

<img width="1911" height="871" alt="image" src="https://github.com/user-attachments/assets/ef8ccad2-dd50-4183-9dfe-3ab78e1aa0c5" />


# 🔎 6. Viewing a Product

Click on any product from the Marketplace.

The Product Details page shows information such as:

* Product name
* Product image
* Price
* Condition
* Description
* Seller information
* Seller rating
* Trust score
* Pickup location
* Available quantity

Depending on the product, you may see:

* **Buy Now**
* **Add to Cart**
* **Add to Wishlist**
* **Make an Offer**
* **Place Bid**
* **Contact Seller**

<img width="1882" height="874" alt="image" src="https://github.com/user-attachments/assets/c640e70d-2019-4354-aad5-6ebdd443c672" />


# ❤️ 7. Adding a Product to Wishlist

Found something interesting but don't want to buy it yet?

Click the **❤️ Wishlist** button.

The product will be saved to your Wishlist.

### To view saved products:

**Navigation Bar → Wishlist**

From there, you can:

* View saved products
* Remove products
* Move products to Cart

<img width="1882" height="861" alt="image" src="https://github.com/user-attachments/assets/023da411-7bb0-4cda-8202-a92c1f749fdc" />


# 🛒 8. Adding a Product to Cart

If you want to purchase a product, click:

**Add to Cart**

The product will be added to your shopping cart.

Then click the **Cart** icon in the navigation bar.

Inside the Cart you can:

* Change quantity
* Remove products
* Review selected products
* Check total amount
* Proceed to checkout

<img width="1874" height="872" alt="image" src="https://github.com/user-attachments/assets/c55eccea-4fad-4490-b789-0dca47087bdc" />

# 💳 9. Buying a Product

Once you are satisfied with your cart:

### Step 1

Open **Cart**.

### Step 2

Review the selected products.

### Step 3

Check the total price.

### Step 4

Click **Checkout / Place Order**.

### Step 5

Your order will be added to your **Orders** section.

> **Note:** The current project is a front-end prototype, so payment/order processing is simulated.

<img width="1880" height="867" alt="image" src="https://github.com/user-attachments/assets/93c47b9e-1d73-4e3f-9604-178745c47a51" />


# 📦 10. Checking Orders

After purchasing something, open:

**Orders**

Here you can view your previous and current purchases.

Order information can include:

* Product
* Quantity
* Price
* Seller
* Order status
* Purchase information

After completing an eligible transaction, you may also be able to rate the seller.




# 🤝 11. Making an Offer

Some sellers allow buyers to negotiate the price.

### Step 1

Open the product.

### Step 2

Click **Make an Offer**.

### Step 3

Enter the amount you are willing to pay.

### Step 4

Submit the offer.

The seller can then review your offer.

The seller may:

* Accept the offer
* Reject the offer

<img width="1904" height="868" alt="image" src="https://github.com/user-attachments/assets/33746af2-cdd0-4070-b94b-5b0003017563" />


# 🏷️ 12. Selling a Product

Want to sell something to another student?

Click **Sell**.

You will be taken to the **Create Listing** page.

### Step 1 — Enter Product Information

Enter:

* Product name
* Description
* Category
* Condition
* Price
* Quantity
* Pickup location

### Step 2 — Select Listing Type

Choose:

**Fixed Price**

or

**Auction / Bidding**

### Step 3 — Add Product Image

Upload an image of your product.

### Step 4 — Publish

Review your information and click:

**Publish Product Listing**

Your product will now appear in the marketplace.

<img width="1877" height="882" alt="image" src="https://github.com/user-attachments/assets/b496f8f8-a363-4174-990a-6a7111636b7b" />


# 📊 13. Managing Your Listings

Sellers can access their **Seller Dashboard**.

The dashboard allows you to manage products that you have listed.

You can access:

* My Listings
* Auctions
* Offers
* Product information



# 📋 My Listings

Inside **My Listings**, sellers can manage their products.

Depending on the listing, you can:

* View product
* Edit product
* Delete product
* Monitor listing information



# 🛠️ 14. Student Services

CampusMart also allows students to discover services offered by other students.

Open:

**Services**

You can find services such as:

* Designing
* Technical assistance
* Tutoring
* Creative work
* Project assistance
* Other campus skills

### How to use it

1. Open **Services**.
2. Browse available services.
3. Select a service.
4. View the provider's information.
5. Contact the provider if required.

<img width="1879" height="869" alt="image" src="https://github.com/user-attachments/assets/3fe7f21a-c0e5-4e16-94ec-79837160b3aa" />


# 📚 15. Academic Help

Need help with a project, assignment or academic topic?

Open:

**Academic Help**

Students can browse available academic helpers/mentors and request assistance.

### Steps

1. Open **Academic Help**.
2. Browse available helpers.
3. Select a mentor/helper.
4. View their information.
5. Submit your request.

> CampusMart is intended for **academic assistance and peer learning**, not for submitting someone else's work as your own.

<img width="1885" height="870" alt="image" src="https://github.com/user-attachments/assets/c32793ec-d024-41a7-9aa5-05c6ed9e58a2" />


# 🎁 16. Donations

CampusMart also supports free item sharing between students.

Open:

**Donations**

You can either:

### Claim an item

1. Browse available donated items.
2. Select an item.
3. View the details.
4. Use the claim option.

### Donate an item

1. Open the Donations section.
2. Add item details.
3. Add relevant information.
4. Publish the donation.

<img width="1884" height="861" alt="image" src="https://github.com/user-attachments/assets/303532f9-cc6b-403c-a01a-63e8e185f9d3" />


# ✏️ 17. Tuck Shop

The **Tuck Shop** provides students with access to everyday campus essentials.

Open:

**Tuck Shop**

Browse the available products and select the items you need.

<img width="1886" height="865" alt="image" src="https://github.com/user-attachments/assets/e33c315e-3212-48b0-8dda-f04f626db803" />


# 👤 18. Profile & Trust Score

Open your **Profile** to view your account information.

Your profile may contain:

* Name
* College
* Account type
* Rating
* Trust score
* Transaction information

The trust score helps students make better decisions when interacting with other users.

<img width="1885" height="765" alt="image" src="https://github.com/user-attachments/assets/e7695fa3-ea82-4844-ad4c-77d3d25ece23" />


# 💬 Contacting a Seller

When a seller provides WhatsApp contact, CampusMart can open WhatsApp with a pre-filled message.

### Steps

1. Open the product.
2. Click **Contact Seller**.
3. WhatsApp opens.
4. Review the message.
5. Send the message to the seller.

This allows students to communicate directly regarding:

* Product availability
* Pickup location
* Negotiation
* Product details

<img width="1729" height="633" alt="image" src="https://github.com/user-attachments/assets/bcf063f8-8a8d-4d37-a4ac-d664559f2d8e" />


# 🚪 19. Logout

When you finish using CampusMart:

1. Open the profile/user menu.
2. Click **Logout**.
3. Your current session will be ended.
4. You will return to the login/home page.

<img width="1066" height="377" alt="image" src="https://github.com/user-attachments/assets/1d06f5c3-784b-4523-868d-08d66a3e42c9" />


# 🔄 Complete Student Journey

A typical student can use CampusMart like this:

```text
                    CAMPUSMART
                        │
                        ▼
                    Home Page
                        │
                ┌───────┴────────┐
                ▼                ▼
             Sign Up           Login
                                  │
                                  ▼
                          Student Dashboard
                                  │
          ┌───────────────┬───────┼───────────────┐
          ▼               ▼       ▼               ▼
     Marketplace       Wishlist  Cart           Services
          │               │       │               │
          ▼               │       ▼               ▼
     Product Details      │    Checkout       Student Help
          │               │       │
     ┌────┼────┐          │       ▼
     ▼    ▼    ▼          │     Orders
    Buy  Bid Offer         │
     │    │    │           │
     └────┴────┴───────────┘
              │
              ▼
          Transactions
```

---

# 🛍️ Buyer Quick Guide

If you only want to **buy something**, follow:

```text
Login
  ↓
Buyer Dashboard
  ↓
Marketplace
  ↓
Search / Filter
  ↓
Select Product
  ↓
View Details
  ↓
Add to Cart
  ↓
Cart
  ↓
Checkout
  ↓
Orders
```

---

# 🔨 Auction Buyer Quick Guide

```text
Login
  ↓
Marketplace / Auctions
  ↓
Select Auction Product
  ↓
View Current Bid
  ↓
Enter Bid
  ↓
Submit Bid
  ↓
Wait for Seller's Selection
```

---

# 🏷️ Seller Quick Guide

If you want to **sell something**:

```text
Login
  ↓
Seller Dashboard
  ↓
Create Listing
  ↓
Enter Product Details
  ↓
Upload Image
  ↓
Select Fixed Price / Auction
  ↓
Publish Listing
  ↓
My Listings
  ↓
Manage Product / Offers / Bids
```

---

# 💾 How Data Works

CampusMart is currently a **front-end prototype**.

The application uses browser `localStorage` to store application data such as:

* User information
* Login/session information
* Products
* Cart
* Wishlist
* Orders
* Bids
* Offers

Therefore, the data is stored **locally in the browser**.

### Important

If the browser's local storage is cleared, locally stored application data may be reset.

---

# ⚠️ Important Notes for Students

### 1. Use genuine information

When creating listings, provide accurate product information.

### 2. Verify products before purchasing

Always check:

* Product condition
* Price
* Seller information
* Pickup details

### 3. Meet safely

For physical transactions, prefer safe and public campus locations.

### 4. Don't share sensitive information

Never share:

* Passwords
* OTPs
* Banking PINs
* Card details

### 5. Academic Help

Use the Academic Help section for learning and legitimate assistance.

---

# 🎯 CampusMart at a Glance

| Feature             | Student Can              |
| ------------------- | ------------------------ |
| 🛍️ Marketplace     | Buy products             |
| ❤️ Wishlist         | Save products            |
| 🛒 Cart             | Manage purchases         |
| 📦 Orders           | View purchases           |
| 🔨 Auctions         | Place bids               |
| 🤝 Offers           | Negotiate prices         |
| 🏷️ Selling         | List products            |
| 📊 Seller Dashboard | Manage listings          |
| 🛠️ Services        | Find student services    |
| 📚 Academic Help    | Find academic assistance |
| 🎁 Donations        | Give/claim free items    |
| ✏️ Tuck Shop        | Find campus essentials   |
| 👤 Profile          | Manage user information  |

---

# 🎓 Final User Flow

> **Sign Up → Login → Dashboard → Explore Marketplace → View Product → Buy / Bid / Offer → Cart → Checkout → Orders**

For sellers:

> **Login → Seller Dashboard → Create Listing → Publish → Manage Listings → Manage Bids & Offers**

CampusMart brings these activities together into one student-focused digital campus marketplace.

---

## 🌟 CampusMart

### **Your Campus. Your Marketplace.**

Built to make campus buying, selling and student-to-student interaction **simple, convenient and organized.**
