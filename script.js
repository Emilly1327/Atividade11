const monthYear = document.getElementById("month-year");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const months = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

let date = new Date();
let currentMonth = date.getMonth();
let currentYear = date.getFullYear();

function renderCalendar() {
    daysContainer.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const prevLastDay = new Date(currentYear, currentMonth, 0);

    const firstDayIndex = firstDay.getDay();
    const lastDayIndex = lastDay.getDay();
    const nextDays = 6 - lastDayIndex;

    monthYear.textContent = `${months[currentMonth]} ${currentYear}`;

    // Dias anteriores (cinza)
    for (let x = firstDayIndex; x > 0; x--) {
        const div = document.createElement("div");
        div.textContent = prevLastDay.getDate() - x + 1;
        div.classList.add("inactive");
        daysContainer.appendChild(div);
    }

    // Dias do mês atual
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const div = document.createElement("div");
        div.textContent = i;

        // Destaca o dia atual
        if (
            i === new Date().getDate() &&
            currentMonth === new Date().getMonth() &&
            currentYear === new Date().getFullYear()
        ) {
            div.classList.add("today");
        }

        daysContainer.appendChild(div);
    }

    // Dias seguintes (cinza)
    for (let j = 1; j <= nextDays; j++) {
        const div = document.createElement("div");
        div.textContent = j;
        div.classList.add("inactive");
        daysContainer.appendChild(div);
    }
}

// Navegar entre meses
prevBtn.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

nextBtn.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

renderCalendar();
