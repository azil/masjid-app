// Laporan Generator
function generateReport() {
    const bulan = document.getElementById('bulan').value;
    const transactions = getTransactions();
    
    // Filter by month
    const filtered = transactions.filter(t => {
        const date = new Date(t.tanggal);
        return date.getMonth() + 1 === parseInt(bulan);
    });
    
    let income = 0, expense = 0;
    const incomeDetails = [];
    const expenseDetails = [];
    
    filtered.forEach(t => {
        if (t.jenis === 'income') {
            income += parseInt(t.jumlah);
            incomeDetails.push(t);
        } else {
            expense += parseInt(t.jumlah);
            expenseDetails.push(t);
        }
    });
    
    const bulanNames = ['', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    let html = `
        <div class="report-header">
            <h2>Laporan Keuangan Masjid</h2>
            <p>Bulan: ${bulanNames[parseInt(bulan)]}</p>
        </div>
        <div class="report-summary">
            <div class="report-card income">
                <h3>Pemasukan</h3>
                <p class="amount">${formatCurrency(income)}</p>
            </div>
            <div class="report-card expense">
                <h3>Pengeluaran</h3>
                <p class="amount">${formatCurrency(expense)}</p>
            </div>
            <div class="report-card balance">
                <h3>Saldo</h3>
                <p class="amount">${formatCurrency(income - expense)}</p>
            </div>
        </div>
        <div class="report-details">
            <h3>Detail Pemasukan</h3>
            <table>
                <tr><th>Tanggal</th><th>Kategori</th><th>Jumlah</th><th>Deskripsi</th></tr>
                ${incomeDetails.map(t => `<tr><td>${t.tanggal}</td><td>${t.kategori}</td><td>${formatCurrency(t.jumlah)}</td><td>${t.deskripsi || '-'}</td></tr>`).join('')}
            </table>
            <h3>Detail Pengeluaran</h3>
            <table>
                <tr><th>Tanggal</th><th>Kategori</th><th>Jumlah</th><th>Deskripsi</th></tr>
                ${expenseDetails.map(t => `<tr><td>${t.tanggal}</td><td>${t.kategori}</td><td>${formatCurrency(t.jumlah)}</td><td>${t.deskripsi || '-'}</td></tr>`).join('')}
            </table>
        </div>
    `;
    
    document.getElementById('reportContent').innerHTML = html;
}
