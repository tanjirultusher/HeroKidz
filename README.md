# 🎯 Hero Kidz - Educational Toys E-Commerce Platform

<div align="center">

![Hero Kidz Banner](public/assets/hero.png)

**A Complete Full-Stack E-Commerce Solution for Educational Toys**

Built with Next.js 16 • MongoDB • NextAuth.js • Tailwind CSS

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![NextAuth](https://img.shields.io/badge/NextAuth-4.24-purple?style=for-the-badge)](https://next-auth.js.org/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.0-blue?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

[🚀 Live Demo](#) • [📖 Documentation](#-documentation) • [💻 Installation](#-installation) • [🎯 Features](#-features)

</div>

---

## 📖 About The Project

**Hero Kidz** is a modern, production-ready e-commerce platform specifically designed for selling educational toys that help children develop essential skills through play. The platform combines powerful features with an intuitive user experience, making it perfect for both customers and administrators.


## ✨ Key Features

### 🔐 **Authentication System**
Complete user authentication with multiple options:
- ✅ **Email/Password Registration** - Secure signup with bcrypt password hashing
- ✅ **Credential Login** - Traditional email and password authentication
- ✅ **Google OAuth** - One-click sign-in with Google account
- ✅ **Custom Auth Pages** - Beautiful, branded login and registration pages
- ✅ **Session Management** - Persistent sessions with NextAuth.js
- ✅ **Protected Routes** - Middleware-based route protection
- ✅ **Role-Based Access** - User and admin role management

### 🛍️ **Product Management**
Comprehensive product catalog system:
- ✅ **Product Listing** - Grid layout with responsive design
- ✅ **Product Details** - Detailed information pages with images
- ✅ **Ratings & Reviews** - Display customer feedback and ratings
- ✅ **Discount System** - Visual discount badges and price calculations
- ✅ **Image Optimization** - Next.js Image component for fast loading
- ✅ **Product Categories** - Organized product structure
- ✅ **Search Ready** - Infrastructure for product search

### 🛒 **Shopping Cart**
Advanced cart management with dual storage:
- ✅ **Add to Cart** - One-click product addition
- ✅ **Real-time Updates** - Instant UI synchronization
- ✅ **Dual Storage System**:
  - Database storage for logged-in users
  - localStorage for guest users
- ✅ **Cart Badge** - Live item count in navbar
- ✅ **Quantity Controls** - Increase/decrease item quantities
- ✅ **Remove Items** - Individual or bulk removal
- ✅ **Price Calculation** - Automatic totals with discounts
- ✅ **Auto-sync** - Cart syncs to database after login
- ✅ **Persistent Cart** - Survives page refresh and browser restart

### 💳 **Checkout & Orders**
Complete order processing system:
- ✅ **Checkout Form** - Comprehensive shipping information
- ✅ **Form Validation** - Client-side validation for all fields
- ✅ **Payment Methods**:
  - Cash on Delivery
  - bKash
  - Nagad
  - Credit/Debit Card
- ✅ **Order Creation** - Secure order processing
- ✅ **Order Confirmation** - Beautiful success page
- ✅ **Order History** - View all past orders
- ✅ **Order Status** - Track order progress

### 👤 **User Profile**
Personal dashboard for users:
- ✅ **Profile Information** - Display user details
- ✅ **Order History** - Complete order tracking
- ✅ **Order Details** - View individual order information
- ✅ **Quick Actions** - Easy navigation to cart and products

### 🎨 **User Interface**
Modern, responsive design:
- ✅ **Responsive Layout** - Mobile, tablet, desktop optimized
- ✅ **DaisyUI Components** - Beautiful, consistent UI
- ✅ **Loading States** - Smooth loading indicators
- ✅ **Success Animations** - Visual feedback for actions
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Gradient Backgrounds** - Eye-catching hero sections
- ✅ **Interactive Elements** - Hover effects and transitions
- ✅ **Accessibility** - WCAG compliant design

### 📄 **Additional Pages**
Complete website structure:
- ✅ **Home Page** - Hero section with featured products
- ✅ **Products Page** - Complete product catalog
- ✅ **Product Details** - Individual product pages
- ✅ **Blog** - Educational content about child development
- ✅ **Contact** - Contact form with business information
- ✅ **Profile** - User dashboard
- ✅ **Cart** - Shopping cart page
- ✅ **Checkout** - Order placement page
- ✅ **Order Success** - Confirmation page
- ✅ **404 Page** - Custom not found page
- ✅ **Forbidden** - Access denied page

---

## 🛠️ Technology Stack

### **Frontend Technologies**
| Technology | Version | Purpose |
|-----------|---------|---------|
| [Next.js](https://nextjs.org/) | 16.1.1 | React framework with App Router |
| [React](https://react.dev/) | 19.2.3 | UI library |
| [Tailwind CSS](https://tailwindcss.com/) | 4.0 | Utility-first CSS framework |
| [DaisyUI](https://daisyui.com/) | 5.5.14 | Component library |
| [React Icons](https://react-icons.github.io/) | 5.5.0 | Icon library |

### **Backend Technologies**
| Technology | Version | Purpose |
|-----------|---------|---------|
| [MongoDB](https://www.mongodb.com/) | 7.0.0 | NoSQL database |
| [NextAuth.js](https://next-auth.js.org/) | 4.24.10 | Authentication |
| [bcryptjs](https://www.npmjs.com/package/bcryptjs) | 3.0.3 | Password hashing |
| Next.js Server Actions | - | Server-side logic |

### **State Management**
- React Context API for cart state
- NextAuth session management
- MongoDB for persistent data

---


## 💻 Installation Guide

### Prerequisites

Ensure you have these installed:
- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **MongoDB** database ([MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or local)
- **Git** for version control

### Step-by-Step Installation

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/tanjirultusher/HeroKidz
cd hero-kidz
```

#### 2️⃣ Install Dependencies

```bash
npm install
```

This will install all required packages:
- next, react, react-dom
- mongodb, bcryptjs, next-auth
- tailwindcss, daisyui
- react-icons

#### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
DBNAME=herokidzdb

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

