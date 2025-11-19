# Coupon Management – Assignment B

A simple coupon management system built as part of the Coupon Management Assignment.  
The project provides APIs to create coupons and fetch the best applicable coupon for a given user + cart context.

---

## Tech Stack
- Node.js
- Express.js
- Day.js (date utilities)
- In-memory JSON data store

---

## Features Implemented
### 1. Create Coupon API  
- Stores coupon data in memory  
- Validates duplicate coupon code  
- Supports full coupon schema

### 2. Best Coupon API  
Evaluates all coupons and returns the best match based on:
- Validity date  
- Eligibility rules  
- Usage limit  
- Discount calculation  
- Deterministic tie-breaking  
  - Highest discount  
  - Earliest end date  
  - Lexicographically smallest code  

### 3. Eligibility System  
Supports all assignment-required fields:
- User-based rules: tier, lifetimeSpend, ordersPlaced, firstOrderOnly, allowedCountries  
- Cart-based rules: minCartValue, applicableCategories, excludedCategories, minItemsCount  

### 4. Discount Engine
- FLAT discounts  
- PERCENT discounts  
- Cap using maxDiscountAmount  

### 5. Demo Login
A seeded endpoint:
GET /demo-user
Returns:
email: hire-me@anshumat.org
password: HireMe@2025!

### 6. Test UI 
A simple HTML-based UI for testing:
- Create Coupon  
- Get Best Coupon  

## 📂 Project Structure
coupon-management/
├── src/
│ ├── app.js
│ ├── data.js
│ ├── couponService.js
│ ├── routes/
│ │ └── couponRoutes.js
│ └── utils/
│ ├── discount.js
│ └── validator.js
├── test-ui/
│ └── ui.html
├── package.json
└── README.md

▶️ How to Run

### **Prerequisites**
- Node.js 16+

### **Setup**
npm install

node src/app.js
Server runs at: http://localhost:3000

Test UI
Open:test-ui/ui.html
