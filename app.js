let daftarMenu = [];

const formMenu = document.getElementById('formMenu');
const inputNama = document.getElementById('nama');
const inputHarga = document.getElementById('harga');
const inputDeskripsi = document.getElementById('deskripsi');
const inputFoto = document.getElementById('foto');

formMenu.addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = inputNama.value.trim();
    const harga = parseInt(inputHarga.value);
    const deskripsi = inputDeskripsi.value.trim();
    const foto = inputFoto.value.trim() || 'https://via.placeholder.com/400x300?text=No+Image';

    if (!nama || isNaN(harga) || harga <= 0) {
        alert('Nama dan harga harus diisi dengan benar');
        return;
    }

    // Buat object makanan
    const makanan = {
        id: Date.now(),
        nama,
        harga,
        deskripsi,
        foto
    };

    // Tambahkan ke array
    daftarMenu.push(makanan);

    // Reset form
    formMenu.reset();

    // Render ulang menu
    renderMenu();
});

const menuList = document.getElementById('menuList');

function renderMenu() {
    menuList.innerHTML = '';

    daftarMenu.forEach(makanan => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow overflow-hidden flex flex-col';

        card.innerHTML = `
        <img src="${makanan.foto}" alt="${makanan.nama}" class="h-40 w-full object-cover">
        <div class="p-3 flex-1">
            <h3 class="font-semibold text-lg text-amber-900">${makanan.nama}</h3>
            <p class="text-sm text-gray-500">${makanan.deskripsi || '-'}</p>
            <p class="font-bold text-orange-600 mt-2">Rp ${makanan.harga.toLocaleString()}</p>
        </div>
        <button class="bg-amber-400 text-white py-2 hover:bg-amber-500 transition transform hover:scale-105">Tambah ke Pesanan</button>
`;


        const btn = card.querySelector('button');
        btn.addEventListener('click', () => tambahPesanan(makanan));

        menuList.appendChild(card);
    });
}

// === Bagian Pesanan ===
let daftarPesanan = [];
const orderList = document.getElementById('orderList');
const totalHarga = document.getElementById('totalHarga');

function tambahPesanan(makanan) {
    const found = daftarPesanan.find(item => item.id === makanan.id);
    if (found) {
        found.jumlah += 1;
    } else {
        daftarPesanan.push({ ...makanan, jumlah: 1 });
    }
    renderPesanan();
}

function renderPesanan() {
    orderList.innerHTML = '';
    let total = 0;

    daftarPesanan.forEach(item => {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-center py-2';

        li.innerHTML = `
            <div>
                <p class="font-semibold">${item.nama}</p>
                <p class="text-sm text-gray-500">Rp ${item.harga.toLocaleString()} × ${item.jumlah}</p>
            </div>
            <div class="flex gap-2">
                <button class="bg-amber-400 text-white px-2 rounded decrease">-</button>
                <button class="bg-amber-400 text-white px-2 rounded increase">+</button>
                <button class="bg-rose-500 text-white px-2 rounded delete">Hapus</button>

            </div>
        `;

        li.querySelector('.delete').addEventListener('click', () => hapusPesanan(item.id));
        li.querySelector('.increase').addEventListener('click', () => ubahJumlah(item.id, 1));
        li.querySelector('.decrease').addEventListener('click', () => ubahJumlah(item.id, -1));

        total += item.harga * item.jumlah;
        orderList.appendChild(li);
    });

    totalHarga.textContent = `Total: Rp ${total.toLocaleString()}`;
}

function hapusPesanan(id) {
    daftarPesanan = daftarPesanan.filter(item => item.id !== id);
    renderPesanan();
}

function ubahJumlah(id, delta) {
    const item = daftarPesanan.find(i => i.id === id);
    if (!item) return;

    item.jumlah += delta;
    if (item.jumlah <= 0) {
        hapusPesanan(id);
    } else {
        renderPesanan();
    }
}
