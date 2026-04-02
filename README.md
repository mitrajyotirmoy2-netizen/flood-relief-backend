# flood-relief-backend
# 🌊 Flood Relief Management System

> A transparent and accountable backend system for managing disaster relief funds and beneficiaries.

---

## 🚨 Problem Statement

Flood-prone regions like **Assam** and **West Bengal** often face:

- ❌ Lack of transparency in fund distribution  
- ❌ Duplicate beneficiary claims  
- ❌ No real-time tracking of relief funds  

---

## 💡 Our Solution

We built a system that ensures:

✔️ Verified beneficiaries  
✔️ Transparent donation tracking  
✔️ End-to-end accountability of funds  

---

## 🏗️ System Overview

This backend enables:

- Government/Admin to manage relief operations  
- Field Verifiers to validate beneficiaries  
- Donors to contribute with traceability  

---

## ⚙️ Core Features

### 👥 Beneficiary Management
- Register beneficiaries with Aadhaar
- Prevent duplicate entries (anti-fraud)
- Verification system (field-level validation)
- Status tracking:
  - `Pending → Approved → Disbursed`

---

### 💰 Donation System
- Record donations by donors
- Map donations to flood events
- Link funds to beneficiaries
- Track total and individual distributions

---

### 🔍 Transparency & Audit
- View all beneficiaries
- View all donations
- Track funds per beneficiary
- Event-wise fund tracking

---

## 🛠️ Tech Stack

| Layer        | Technology        |
|-------------|------------------|
| Backend     | Node.js + Express |
| Database    | MongoDB + Mongoose |
| API Testing | Thunder Client |

---

## 📡 API Endpoints

### 📍 Beneficiaries
- `POST /add-beneficiary`
- `GET /beneficiaries`
- `POST /update-status/:id`
- `POST /verify/:id`

---

### 📍 Donations
- `POST /donate`
- `GET /donations`
- `GET /total-donations/:event`
- `GET /funds/:beneficiaryId`

---

## 🚀 How to Run Locally

```bash
git clone https://github.com/mitrajyotirmoy2-netizen/flood-relief-backend.git
cd flood-relief-backend
npm install
node server.js
