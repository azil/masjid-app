// Data Export/Import Module
const EXPORT_KEY = 'masjid_app_data';

// Export all app data
function exportData() {
    const data = {
        transactions: JSON.parse(localStorage.getItem('masjid_transactions') || '[]'),
        penceramah: JSON.parse(localStorage.getItem('masjid_penceramah') || '[]'),
        jadwal: JSON.parse(localStorage.getItem('masjid_jadwal') || '[]'),
        exportedAt: new Date().toISOString(),
        version: '1.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'masjid-backup-' + new Date().toISOString().split('T')[0] + '.json';
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Data berhasil di-export!');
}

// Import data from file
function importData(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.transactions) {
                localStorage.setItem('masjid_transactions', JSON.stringify(data.transactions));
            }
            if (data.penceramah) {
                localStorage.setItem('masjid_penceramah', JSON.stringify(data.penceramah));
            }
            if (data.jadwal) {
                localStorage.setItem('masjid_jadwal', JSON.stringify(data.jadwal));
            }
            
            alert('Data berhasil di-import! Refresh halaman untuk melihat perubahan.');
            location.reload();
        } catch (err) {
            alert('Error: File tidak valid!');
        }
    };
    reader.readAsText(file);
}

// Clear all data
function clearAllData() {
    if (confirm('Yakin hapus SEMUA data? Tindakan ini tidak bisa di-undo!')) {
        if (confirm('Anda yakin? Semua transaksi, penceramah, dan jadwal akan dihapus permanen.')) {
            localStorage.removeItem('masjid_transactions');
            localStorage.removeItem('masjid_penceramah');
            localStorage.removeItem('masjid_jadwal');
            alert('Semua data telah dihapus.');
            location.reload();
        }
    }
}
