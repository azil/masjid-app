// Transaction Data Management
const STORAGE_KEY = 'masjid_transactions';
const CATEGORIES = {
    income: ['Infaq', 'Shadaqah', 'Zakat', 'Donasi', 'Lainnya'],
    expense: ['Pemeliharaan Masjid', 'Listrik', 'Air', 'Konsumsi', 'Akademi', 'Lainnya']
};

// Get all transactions
function getTransactions() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error parsing transactions:', e);
        return [];
    }
}

// Save transactions
function saveTransactions(transactions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

// Add transaction
function addTransaction(transaction) {
    const transactions = getTransactions();
    transaction.id = generateUUID();
    transaction.createdAt = new Date().toISOString();
    transactions.push(transaction);
    saveTransactions(transactions);
    return transaction;
}

// Delete transaction
function deleteTransaction(id) {
    let transactions = getTransactions();
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions(transactions);
}

// Load transactions to table
function loadTransaksi() {
    const tbody = document.getElementById('transaksiList');
    if (!tbody) return;
    
    const transactions = getTransactions();
    tbody.innerHTML = '';
    
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center">Belum ada transaksi</td></tr>';
        return;
    }
    
    transactions.reverse().forEach((t, i) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${t.tanggal}</td>
            <td><span class="badge ${t.jenis}">${t.jenis === 'income' ? 'Pemasukan' : 'Pengeluaran'}</span></td>
            <td>${t.kategori}</td>
            <td>${formatCurrency(t.jumlah)}</td>
            <td>${t.deskripsi || '-'}</td>
            <td><button class="btn btn-danger" onclick="deleteTransaksi('${t.id}')">Hapus</button></td>
        `;
        tbody.appendChild(row);
    });
}

// Update dashboard
function updateDashboard() {
    const transactions = getTransactions();
    let income = 0, expense = 0;
    
    transactions.forEach(t => {
        if (t.jenis === 'income') income += parseInt(t.jumlah);
        else expense += parseInt(t.jumlah);
    });
    
    const incomeEl = document.getElementById('totalIncome');
    const expenseEl = document.getElementById('totalExpense');
    const balanceEl = document.getElementById('balance');
    
    if (incomeEl) incomeEl.textContent = formatCurrency(income);
    if (expenseEl) expenseEl.textContent = formatCurrency(expense);
    if (balanceEl) balanceEl.textContent = formatCurrency(income - expense);
    
    // Recent transactions
    const recentEl = document.getElementById('recentTransactions');
    if (recentEl) {
        recentEl.innerHTML = '';
        transactions.slice(-5).reverse().forEach(t => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${t.tanggal}</td>
                <td><span class="badge ${t.jenis}">${t.jenis === 'income' ? 'IN' : 'OUT'}</span></td>
                <td>${t.kategori}</td>
                <td>${formatCurrency(t.jumlah)}</td>
                <td>${t.deskripsi || '-'}</td>
            `;
            recentEl.appendChild(row);
        });
    }
}

// Delete transaction handler
function deleteTransaksi(id) {
    if (confirm('Yakin hapus transaksi ini?')) {
        deleteTransaction(id);
        loadTransaksi();
        if (typeof updateDashboard === 'function') updateDashboard();
    }
}

// Form handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('transaksiForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const transaction = {
                jenis: document.getElementById('jenis').value,
                kategori: document.getElementById('kategori').value,
                jumlah: document.getElementById('jumlah').value,
                tanggal: document.getElementById('tanggal').value,
                deskripsi: document.getElementById('deskripsi').value
            };
            
            addTransaction(transaction);
            form.reset();
            
            // Reset date
            document.getElementById('tanggal').value = new Date().toISOString().split('T')[0];
            
            alert('Transaksi saved!');
            loadTransaksi();
            if (typeof updateDashboard === 'function') updateDashboard();
        });
        
        // Category handler
        const jenisSelect = document.getElementById('jenis');
        const kategoriSelect = document.getElementById('kategori');
        
        if (jenisSelect && kategoriSelect) {
            jenisSelect.addEventListener('change', function() {
                const categories = CATEGORIES[this.value] || [];
                kategoriSelect.innerHTML = '<option value="">Pilih Kategori</option>';
                categories.forEach(cat => {
                    const option = document.createElement('option');
                    option.value = cat;
                    option.textContent = cat;
                    kategoriSelect.appendChild(option);
                });
            });
        }
    }
});
