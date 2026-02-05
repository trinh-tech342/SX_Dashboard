const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxMSxJR39XmE0NQUOQ6eEedlG87A3RHVclR-1E7xGUnRBH3Za4WaEgFdS6QN-3Ca2y4/exec";

// --- QUẢN LÝ NGUYÊN LIỆU (Sửa lỗi nút xóa) ---
const container = document.getElementById('ingredient-container');

document.getElementById('add-ingredient').addEventListener('click', () => {
    const newRow = document.createElement('div');
    newRow.className = 'ingredient-row';
    newRow.innerHTML = `
        <input type="text" placeholder="Tên nguyên liệu" class="ing-name" required>
        <input type="number" placeholder="Số lượng" class="ing-qty" step="0.01" required>
        <button type="button" class="btn-remove">✕</button>
    `;
    container.appendChild(newRow);
});

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-remove')) {
        if (document.querySelectorAll('.ingredient-row').length > 1) {
            e.target.parentElement.remove();
        } else {
            alert("Phải có ít nhất một dòng!");
        }
    }
});

// --- LƯU DỮ LIỆU ---
document.getElementById('production-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btnSave = e.target.querySelector('.btn-save');
    btnSave.innerText = "Đang lưu...";
    btnSave.disabled = true;

    const commonData = {
        lot_no: document.getElementById('lot_no').value,
        recipe: document.getElementById('recipe').value,
        machine_value: document.getElementById('machine_value').value,
        date_start: document.getElementById('date_start').value,
        time_start: document.getElementById('time_start').value,
        date_finish: document.getElementById('date_finish').value,
        time_finish: document.getElementById('time_finish').value
    };

    const dataToSend = Array.from(document.querySelectorAll('.ingredient-row')).map(row => ({
        ...commonData,
        ingredient: row.querySelector('.ing-name').value,
        quantity: row.querySelector('.ing-qty').value
    }));

    try {
        await fetch(WEB_APP_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(dataToSend)
        });
        alert("Thành công!");
        location.reload(); // Làm mới trang để reset sạch sẽ
    } catch (err) {
        alert("Lỗi: " + err.message);
        btnSave.disabled = false;
        btnSave.innerText = "LƯU DỮ LIỆU";
    }
});

// --- TIỆN ÍCH ---
document.getElementById('btn-sheet').onclick = () => {
    window.open("https://docs.google.com/spreadsheets/d/1EqP_Uph6b7L-UPYcmmrQqVvUuGbhQaaCIbGPtm3LVJw/edit?gid=457318854#gid=457318854", "_blank");
};

document.getElementById('btn-pdf').onclick = async () => {
    const { jsPDF } = window.jspdf;
    const element = document.getElementById('report-content');
    document.querySelectorAll('button').forEach(b => b.style.display = 'none');
    
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    pdf.addImage(imgData, 'PNG', 0, 0, 210, (canvas.height * 210) / canvas.width);
    pdf.save("Bao-cao.pdf");
    
    document.querySelectorAll('button').forEach(b => b.style.display = 'block');
};
