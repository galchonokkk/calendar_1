let calendar = document.querySelector('#calendar');
let body     = calendar.querySelector('.body');
let prev     = calendar.querySelector('.prev');
let next     = calendar.querySelector('.next');
let info     = calendar.querySelector('.info');

let date  = new Date();
let year  = date.getFullYear();
let month = date.getMonth();

drawCalendar(year, month);

function drawCalendar(year, month) {
    const monthNames = [
        "ЯНВАРЬ", "ФЕВРАЛЬ", "МАРТ", "АПРЕЛЬ", "МАЙ", "ИЮНЬ",
        "ИЮЛЬ", "АВГУСТ", "СЕНТЯБРЬ", "ОКТЯБРЬ", "НОЯБРЬ", "ДЕКАБРЬ"
    ];
    info.textContent = monthNames[month] + " " + year;

    let lastDay       = getLastDay(year, month);
    let firstWeekDay  = getFirstWeekDay(year, month);
    let lastWeekDay   = getLastWeekDay(year, month);

    let arr = range(lastDay);
    let normalized = normalize(arr, firstWeekDay, 6 - lastWeekDay);
    let weeks = chunk(normalized, 7);

    createTable(body, weeks);
}

function createTable(parent, weeks) {
    parent.innerHTML = '';

    for (let week of weeks) {
        let tr = document.createElement('tr');

        for (let num of week) {
            let td = document.createElement('td');
            td.textContent = num;
            if (num === '') {
                td.classList.add('empty');
            }
            tr.appendChild(td);
        }

        parent.appendChild(tr);
    }
}

function getLastDay(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

function getFirstWeekDay(year, month) {
    let day = new Date(year, month, 1).getDay(); 
    return day === 0 ? 6 : day - 1;
}

function getLastWeekDay(year, month) {
    let day = new Date(year, month + 1, 0).getDay();
    return day === 0 ? 6 : day - 1;
}

function range(count) {
    return Array.from({ length: count }, (_, i) => i + 1);
}

function normalize(arr, leftEmpty, rightEmpty) {
    let result = [...arr];
    for (let i = 0; i < leftEmpty; i++)  result.unshift('');
    for (let i = 0; i < rightEmpty; i++) result.push('');
    return result;
}

function chunk(arr, size) {
    let result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}

next.addEventListener('click', () => {
    month++;
    if (month > 11) {
        month = 0;
        year++;
    }
    drawCalendar(year, month);
});

prev.addEventListener('click', () => {
    month--;
    if (month < 0) {
        month = 11;
        year--;
    }
    drawCalendar(year, month);
});