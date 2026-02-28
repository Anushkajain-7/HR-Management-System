# HR Management System (India-Compliant)

A premium, production-grade HRMS tailored for Indian organizations, featuring role-based access, automated India-compliant payroll (PF, ESI, PT, TDS), attendance tracking, and recruitment management.

## 🔗 Repository
[https://github.com/saiiexd/HRMS](https://github.com/saiiexd/HRMS)


## Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Quick Start (All-in-One)
To run both the frontend and backend with a single command:
```bash
npm install
npm run dev
```

### Manual Setup

#### 1. Server Setup
```bash
cd server
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```
The server will start on `http://localhost:5000`.

#### 2. Client Setup
```bash
cd client
npm install
npm run dev
```
The client will start on `http://localhost:5173`.


## 🛠 Features Implemented

- **India-Compliant Payroll**: Real-time calculation of Basic, HRA, PF, ESI, Professional Tax, and TDS.
- **Employee Directory**: Full lifecycle management with statutory details (PAN, Aadhaar, UAN).
- **Attendance & Leave**: Daily logs, status tracking, and leave balance management.
- **Recruitment Hub**: Job posting and candidate pipeline tracking.
- **Employee Self-Service**: Profile management and payslip downloads.
- **Premium UI**: Modern glassmorphism design with responsive layouts.

## Project Structure

- `client/`: React + Vite frontend with standard CSS design system.
- `server/`: Node.js + Express backend with Prisma ORM and SQLite.

## Compliance Logic
The payroll module follows statutory rules:
- **PF**: 12% of Basic Salary.
- **ESI**: 0.75% of Gross (if Gross ≤ ₹21,000).
- **PT**: Slab-based calculations (e.g., ₹200 for Gross > ₹25,000).
- **TDS**: Simplified monthly income tax projections.

## Credentials (Demo)
- **Role**: Super Admin
- **Email**: `admin@hrms.com`
- **Password**: `password123`
