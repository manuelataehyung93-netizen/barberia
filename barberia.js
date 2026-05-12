 const months = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

let selection = {
    barber: '',
    month: '',
    day: ''
};

// Generar botones de meses al cargar
window.onload = () => {
    const monthGrid = document.getElementById('month-grid');
    months.forEach(month => {
        const btn = document.createElement('button');
        btn.innerText = month;
        btn.onclick = () => {
            selection.month = month;
            document.getElementById('selected-month').innerText = month;
            generateDays();
            nextStep(3);
        };
        monthGrid.appendChild(btn);
    });
};

function nextStep(stepNumber, info = null) {
    if (info) selection.barber = info;
    
    // Ocultar todos los pasos
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    
    // Mostrar el paso actual
    document.getElementById(`step${stepNumber}`).classList.add('active');
}

function prevStep(stepNumber) {
    nextStep(stepNumber);
}

function generateDays() {
    const tbody = document.getElementById('days-body');
    tbody.innerHTML = '';
    let dayCounter = 1;

    // Generamos una grilla simple de 4 semanas para el ejemplo
    for (let i = 0; i < 4; i++) {
        let row = document.createElement('tr');
        for (let j = 0; j < 7; j++) {
            let cell = document.createElement('td');
            if (dayCounter <= 30) {
                let btn = document.createElement('button');
                btn.className = 'day-btn';
                btn.innerText = dayCounter;
                btn.onclick = (e) => selectDay(e, btn.innerText);
                cell.appendChild(btn);
                dayCounter++;
            }
            row.appendChild(cell);
        }
        tbody.appendChild(row);
    }
}

function selectDay(e, day) {
    // Deseleccionar anteriores
    document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('selected'));
    // Seleccionar actual
    e.target.classList.add('selected');
    selection.day = day;
    // Mostrar botón de sacar turno
    document.getElementById('btn-book').style.display = 'block';
}