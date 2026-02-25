# Masjid Financial Management System - Specification

## 1. Project Overview

**Project Name:** Masjid Financial Management System (MasjidApp)  
**Type:** Web Application (HTML/CSS/JS) - Mobile later  
**Target Users:** Takmir Masjid (Mosque Administrators)  
**Purpose:** Manage mosque finances, generate reports, and schedule religious speakers

---

## 2. Features Breakdown

### 2.1 Keuangan/Kas (Income & Expense Tracking)
- **Pemasukan (Income):**
  - Infaq
  - Shadaqah
  - Zakat
  - Donasi穆斯林
  - Pendapatan lainnya
- **Pengeluaran (Expense):**
  - Pemeliharaan Masjid
  - Listrik & Air
  - Kebutuhan Alat Sholat
  - Honor Penceramah
  - Kegiatan Masjid
  - Amal lainnya
- **Features:**
  - Record transactions with date, amount, category, description
  - View running balance (Saldo Kas)
  - Filter by date range, category, type

### 2.2 Laporan Keuangan (Monthly Reports)
- **Monthly Summary:** Total income, total expense, net balance
- **Detailed Transactions:** List of all transactions in a period
- **Category Breakdown:** Pie chart or bar chart of income/expense by category
- **Export:** PDF export for printing

### 2.3 Daftar Penceramah (Imam/Ceramah Schedule)
- **Schedule Management:**
  - Tanggal & Waktu
  - Nama Penceramah
  - Topik/Ceramah
  - Jenis (Khotbah Jum'at, Tausiah, Pengajian, dll)
- **Calendar View:** Visual monthly calendar
- **List View:** Tabular list of upcoming schedules

---

## 3. Data Structures

### 3.1 Transactions
```javascript
{
  id: string (UUID),
  type: "income" | "expense",
  category: string,
  amount: number,
  description: string,
  date: string (YYYY-MM-DD),
  createdAt: timestamp
}
```

### 3.2 Categories (Predefined)
```javascript
// Income categories
income: ["Infaq", "Shadaqah", "Zakat", "Donasi", "Pendapatan Lain"]

// Expense categories  
expense: ["Pemeliharaan Masjid", "Listrik & Air", "Alat Sholat", "Honor Penceramah", " Kegiatan Masjid", "Bantuan Amal", "Lainnya"]
```

### 3.3 Speakers (Penceramah)
```javascript
{
  id: string (UUID),
  name: string,
  phone: string (optional),
  specialty: string (optional),
  notes: string (optional),
  createdAt: timestamp
}
```

### 3.4 Schedule (Jadwal Ceramah)
```javascript
{
  id: string (UUID),
  speakerId: string,
  speakerName: string,
  title: string,
  type: "Khotbah Jum'at" | "Tausiah" | "Pengajian" | "Majelis Ta'lim" | "Lainnya",
  date: string (YYYY-MM-DD),
  time: string (HH:MM),
  createdAt: timestamp
}
```

---

## 4. Pages Needed

### 4.1 Dashboard (index.html)
- Quick stats: Current balance, this month's income/expense
- Recent transactions (last 5)
- Upcoming schedules (next 7 days)
- Quick action buttons

### 4.2 Transaksi (transactions.html)
- Add new transaction form (modal)
- Transactions table with filters
- Edit/Delete actions
- Summary cards

### 4.3 Laporan (reports.html)
- Month/Year selector
- Summary cards
- Category breakdown charts
- Detailed transaction table
- Export PDF button

### 4.4 Penceramah (speakers.html)
- Speaker list
- Add/Edit/Delete speaker
- Contact info management

### 4.5 Jadwal (schedule.html)
- Calendar view
- List view toggle
- Add/Edit/Delete schedule
- Link to speaker database

---

## 5. CRUD Operations

### 5.1 Transactions (Keuangan)
| Operation | Action |
|-----------|--------|
| Create | Add new income/expense record |
| Read | View all transactions, filter by date/category |
| Update | Edit transaction details |
| Delete | Remove transaction (with confirmation) |

### 5.2 Speakers (Penceramah)
| Operation | Action |
|-----------|--------|
| Create | Add new speaker profile |
| Read | View speaker list, search |
| Update | Edit speaker details |
| Delete | Remove speaker (cascade delete schedules or unlink) |

### 5.3 Schedule (Jadwal)
| Operation | Action |
|-----------|--------|
| Create | Add new schedule entry |
| Read | View calendar/list, filter by date |
| Update | Edit schedule details |
| Delete | Remove schedule entry |

---

## 6. Technical Implementation

### 6.1 Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Storage:** LocalStorage (for MVP), later IndexedDB
- **Charts:** Chart.js (CDN)
- **PDF Export:** jsPDF (CDN)
- **Icons:** Font Awesome (CDN)
- **Date Handling:** Native JS Date

### 6.2 File Structure
```
masjid-app/
├── index.html          # Dashboard
├── transactions.html   # Income/Expense management
├── reports.html        # Monthly reports
├── speakers.html       # Speaker management
├── schedule.html       # Schedule management
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── app.js          # Main app logic
│   ├── storage.js      # LocalStorage wrapper
│   ├── transactions.js # Transaction CRUD
│   ├── reports.js      # Report generation
│   ├── speakers.js     # Speaker CRUD
│   └── schedule.js     # Schedule CRUD
└── SPEC.md             # This specification
```

### 6.3 Color Scheme (Islamic Theme)
- **Primary:** #1E3A5F (Dark Blue)
- **Secondary:** #2E7D32 (Green - growth/Islamic)
- **Accent:** #FF9800 (Amber - highlights)
- **Background:** #F5F5F5 (Light Gray)
- **Card Background:** #FFFFFF
- **Text Primary:** #212121
- **Text Secondary:** #757575
- **Income:** #4CAF50 (Green)
- **Expense:** #F44336 (Red)

---

## 7. User Interface Guidelines

### 7.1 Navigation
- Sidebar or top navigation bar
- Clear section icons and labels
- Active state indicator

### 7.2 Forms
- Clean input fields with labels
- Form validation (required fields, number validation)
- Clear submit and cancel buttons

### 7.3 Tables
- Sortable columns
- Pagination (10/25/50 rows)
- Search functionality
- Action buttons (Edit, Delete)

### 7.4 Responsive
- Mobile-friendly (later mobile app)
- Collapse navigation on small screens

---

## 8. Future Enhancements (Phase 2)
- Multi-masjid support
- User authentication
- Cloud sync
- Mobile app (React Native/Flutter)
- Recurring transactions
- Budget planning
- SMS/WhatsApp notifications for schedules
- Donation QR code generation

---

## 9. Acceptance Criteria
- [ ] Dashboard displays current balance and recent activity
- [ ] Can add, edit, delete income transactions
- [ ] Can add, edit, delete expense transactions
- [ ] Monthly report shows accurate totals
- [ ] Can export report as PDF
- [ ] Can manage speaker database
- [ ] Can create and view schedule
- [ ] Calendar view displays scheduled events
- [ ] Data persists in LocalStorage
- [ ] Responsive on desktop and tablet
