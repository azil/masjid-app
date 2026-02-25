// Jadwal Data Management
const JADWAL_KEY = 'masjid_jadwal';

function getJadwal() {
    const data = localStorage.getItem(JADWAL_KEY);
    return data ? JSON.parse(data) : [];
}

function saveJadwal(list) {
    localStorage.setItem(JADWAL_KEY, JSON.stringify(list));
}

function addJadwal(data) {
    const list = getJadwal();
    data.id = generateUUID();
    list.push(data);
    saveJadwal(list);
    return data;
}

function deleteJadwal(id) {
    let list = getJadwal();
    list = list.filter(j => j.id !== id);
    saveJadwal(list);
}

function loadJadwal() {
    const tbody = document.getElementById('jadwalList');
    if (!tbody) return;
    
    const list = getJadwal();
    const penceramah = getPenceramah();
    
    tbody.innerHTML = '';
    
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">Belum ada jadwal</td></tr>';
        return;
    }
    
    list.forEach((j, i) => {
        const p = penceramah.find(p => p.id === j.penceramah);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${p ? p.nama : 'Unknown'}</td>
            <td>${j.tanggal}</td>
            <td>${j.waktu}</td>
            <td>${j.mosque || '-'}</td>
            <td><button class="btn btn-danger" onclick="deleteJadwal('${j.id}')">Hapus</button></td>
        `;
        tbody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    loadPenceramah(); // Load penceramah first
    
    const form = document.getElementById('jadwalForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const jadwal = {
                penceramah: document.getElementById('penceramah').value,
                tanggal: document.getElementById('tanggal').value,
                waktu: document.getElementById('waktu').value,
                mosque: document.getElementById('mosque').value
            };
            addJadwal(jadwal);
            form.reset();
            alert('Jadwal saved!');
            loadJadwal();
        });
    }
});
