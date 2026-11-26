const VARIANT = 7;
const TABLE_SIZE = 6;

const fields = [
    { id: 'full-name', label: 'ПІБ', pattern: /^[А-ЯІЇЄҐ][а-яіїєґ'’]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/ },
    { id: 'variant', label: 'Варіант', pattern: /^\d{2}$/ },
    { id: 'phone', label: 'Телефон', pattern: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/ },
    { id: 'faculty', label: 'Факультет', pattern: /^[А-ЯІЇЄҐ]{4}$/ },
    { id: 'address', label: 'Адреса', pattern: /^м\. [А-ЯІЇЄҐ][а-яіїєґ'’]+([ -][А-ЯІЇЄҐа-яіїєґ'’]+)*$/ }
];

function showResult(data) {
    const resultWindow = window.open('', 'result', 'width=420,height=330');
    if (!resultWindow) {
        alert(data.map((item) => `${item.label}: ${item.value}`).join('\n'));
        return;
    }
    const doc = resultWindow.document;
    doc.title = 'Введені дані';
    doc.body.innerHTML = '';
    const heading = doc.createElement('h2');
    heading.textContent = 'Введені дані';
    doc.body.appendChild(heading);
    data.forEach((item) => {
        const paragraph = doc.createElement('p');
        const label = doc.createElement('b');
        label.textContent = `${item.label}: `;
        paragraph.append(label, item.value);
        doc.body.appendChild(paragraph);
    });
}

document.getElementById('info-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = [];
    let isValid = true;
    fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const value = input.value.trim();
        const fieldValid = field.pattern.test(value);
        input.closest('.form-row').classList.toggle('invalid', !fieldValid);
        isValid = isValid && fieldValid;
        data.push({ label: field.label, value });
    });
    if (isValid) {
        showResult(data);
    }
});

function randomColor() {
    return '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
}

const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

for (let row = 0; row < TABLE_SIZE; row++) {
    const tr = grid.insertRow();
    for (let col = 0; col < TABLE_SIZE; col++) {
        const td = tr.insertCell();
        td.textContent = row * TABLE_SIZE + col + 1;
    }
}

const variantCell = grid.rows[Math.floor((VARIANT - 1) / TABLE_SIZE)].cells[(VARIANT - 1) % TABLE_SIZE];
variantCell.classList.add('variant-cell');

variantCell.addEventListener('mouseover', () => {
    variantCell.style.backgroundColor = randomColor();
});

variantCell.addEventListener('click', () => {
    variantCell.style.backgroundColor = palette.value;
});

variantCell.addEventListener('dblclick', () => {
    const startRow = variantCell.parentElement.rowIndex;
    for (let i = startRow; i < grid.rows.length; i += 2) {
        for (const cell of grid.rows[i].cells) {
            cell.style.backgroundColor = palette.value;
        }
    }
});
