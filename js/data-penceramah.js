// Penceramah Data Management
const PENCERAMAH_KEY = 'masjid_penceramah';

function getPenceramah() {
    try {
        const data = localStorage.getItem(PENCERAMAH_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error parsing penceramah:', e);
        return [];
    }
}

function savePenceramah(list) {
    localStorage.setItem(PENCERAMAH_KEY, JSON.stringify(list));
}

function addPenceramah(data) {
    const list = getPenceramah();
    data.id = generateUUID();
    list.push(data);
    savePenceramah(list);
    return data;
}

function deletePenceramah(id) {
    let list = getPenceramah();
    list = list.filter(p => p.id !== id);
    savePenceramah(list);
}

function loadPenceramah() {
    const tbody = document.getElementById('penceramahList');
    if (!tbody) return;
    
    const list = getPenceramah();
    tbody.innerHTML = '';
    
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center">Belum ada penceramah</td></tr>';
        return;
    }
    
    list.forEach((p, i) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${p.nama}</td>
            <td>${p.nohp || '-'}</td>
            <td>${p.keahlian || '-'}</td>
            <td><button class="btn btn-danger" onclick="deletePenceramah('${p.id}')">Hapus</button></td>
        `;
        tbody.appendChild(row);
    });
    
    // Also populate select dropdowns
    const selects = document.querySelectorAll('#penceramahId');
    selects.forEach(sel => {
        sel.innerHTML = '<option value="">Pilih Penceramah</option>';
        list.forEach(p => {
            const option = document.createElement('option');
            option.value = p.id;
            option.textContent = p.nama;
            sel.appendChild(option);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('penceramahForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const penceramah = {
                nama: document.getElementById('nama').value,
                nohp: document.getElementById('nohp').value,
                keahlian: document.getElementById('keahlian').value
            };
            addPenceramah(penceramah);
            form.reset();
            alert('Penceramah saved!');
            loadPenceramah();
        });
    }
});
