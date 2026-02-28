// ======================
// Vaillant Assistant PRO v8.0
// ФИНАЛЬНАЯ ИСПРАВЛЕННАЯ ВЕРСИЯ
// ======================

// ===== ДАННЫЕ =====
let users = JSON.parse(localStorage.getItem('vaillant_users')) || [];
let currentUser = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDay = null;
let currentLanguage = localStorage.getItem('vaillant_language') || 'ru';

// Константы из реальной зарплаты
const BASE_RATE = 5.80;
const LUNCH_COST_REAL = 1.41;
const SATURDAY_BONUS = 25;
const NIGHT_BONUS_PERCENT = 20;

// Налоги из реальной зарплаты
const SOCIAL_RATE = 0.094;
const HEALTH_RATE = 0.10;
const TAX_RATE = 0.19;
const NON_TAXABLE = 410;

// Глобальные переменные для графиков
let yearChart = null;
let statsChart = null;
let pieChart = null;

// ===== ПЕРЕВОДЫ =====
const translations = {
    ru: {
        dashboard: 'Дашборд',
        calendar: 'Календарь',
        stats: 'Статистика',
        profile: 'Профиль',
        finance: 'Финансы',
        netSalary: 'Чистая зарплата',
        grossSalary: 'Грязная',
        hours: 'Часов',
        lunches: 'Обеды',
        overtime: 'Переработки',
        extraBlocks: 'Экстра блоки',
        saturdays: 'Субботы',
        doctorVisits: 'Перепустки',
        quickSalary: 'Быстрый ввод зарплаты',
        gross: 'Брутто',
        net: 'Нетто',
        save: 'Сохранить',
        clear: 'Очистить',
        weekendsThisMonth: 'Выходные в этом месяце',
        accruedWeekends: 'Накоплено выходных',
        doctorLeft: 'Перепустки осталось',
        accompanyLeft: 'Сопровождение',
        monthlyIncome: 'Доход по месяцам',
        night: 'Ночь',
        saturday: 'Суббота',
        sunday: 'Воскресенье',
        doctor: 'Перепустка',
        dayOff: 'Выходной',
        totalStats: 'Общая статистика',
        totalEarned: 'Всего заработано',
        totalHours: 'Всего часов',
        totalLunch: 'Потрачено на обеды',
        bestMonth: 'Лучший месяц',
        employee: 'Сотрудник завода',
        personalData: 'Личные данные',
        fullName: 'Полное имя',
        employeeId: 'Табельный номер',
        cardId: 'Номер карты',
        email: 'Email',
        salarySettings: 'Настройки зарплаты',
        hourlyRate: 'Базовая ставка (€/час)',
        lunchCost: 'Стоимость обеда (€/день)',
        nightBonus: 'Ночная доплата (%)',
        saturdayBonus: 'Коэф. субботы',
        sundayBonus: 'Коэф. воскресенья',
        extraBonus: 'Бонус за экстра блок (€)',
        vacations: 'Отпуска и перепустки',
        accruedWeekendsLabel: 'Накоплено выходных (1.67/мес)',
        usedWeekends: 'Использовано выходных',
        personalDoctor: 'Перепустки (личные)',
        usedPersonalDoctor: 'Использовано личных',
        accompanyDoctor: 'Перепустки (сопровождение)',
        usedAccompanyDoctor: 'Использовано сопровождения',
        export: 'Экспорт данных',
        financeAnalytics: 'Финансовая аналитика',
        netIncome: 'Чистый доход',
        taxes: 'Налоги',
        savings: 'Сбережения',
        financialTip: 'Финансовый совет',
        selectDayType: 'Выберите тип дня',
        nightShift: 'Ночная смена',
        extraBlock: 'Экстра блок',
        sick: 'Больничный',
        vacation: 'Отпуск',
        cancel: 'Отмена',
        saveChanges: 'Сохранить изменения',
        clearAllData: 'Очистить все данные'
    },
    sk: {
        dashboard: 'Nástenka',
        calendar: 'Kalendár',
        stats: 'Štatistika',
        profile: 'Profil',
        finance: 'Financie',
        netSalary: 'Čistá mzda',
        grossSalary: 'Hrubá',
        hours: 'Hodiny',
        lunches: 'Obed',
        overtime: 'Nadčasy',
        extraBlocks: 'Extra bloky',
        saturdays: 'Soboty',
        doctorVisits: 'Lekár',
        quickSalary: 'Rýchly vstup mzdy',
        gross: 'Hrubá',
        net: 'Čistá',
        save: 'Uložiť',
        clear: 'Vymazať',
        weekendsThisMonth: 'Víkendy tento mesiac',
        accruedWeekends: 'Nahromadené víkendy',
        doctorLeft: 'Lekár zostáva',
        accompanyLeft: 'Sprievod',
        monthlyIncome: 'Príjem podľa mesiacov',
        night: 'Nočná',
        saturday: 'Sobota',
        sunday: 'Nedeľa',
        doctor: 'Lekár',
        dayOff: 'Voľno',
        totalStats: 'Celková štatistika',
        totalEarned: 'Celkový zárobok',
        totalHours: 'Celkom hodín',
        totalLunch: 'Mínus obedy',
        bestMonth: 'Najlepší mesiac',
        employee: 'Zamestnanec',
        personalData: 'Osobné údaje',
        fullName: 'Celé meno',
        employeeId: 'Osobné číslo',
        cardId: 'Číslo karty',
        email: 'Email',
        salarySettings: 'Nastavenia mzdy',
        hourlyRate: 'Základná sadzba (€/hod)',
        lunchCost: 'Cena obeda (€/deň)',
        nightBonus: 'Nočný príplatok (%)',
        saturdayBonus: 'Sobota koeficient',
        sundayBonus: 'Nedeľa koeficient',
        extraBonus: 'Extra blok bonus (€)',
        vacations: 'Dovolenka a lekár',
        accruedWeekendsLabel: 'Nahromadené víkendy (1.67/mes)',
        usedWeekends: 'Použité víkendy',
        personalDoctor: 'Lekár (osobné)',
        usedPersonalDoctor: 'Použité osobné',
        accompanyDoctor: 'Lekár (sprievod)',
        usedAccompanyDoctor: 'Použité sprievod',
        export: 'Export dát',
        financeAnalytics: 'Finančná analýza',
        netIncome: 'Čistý príjem',
        taxes: 'Dane',
        savings: 'Úspory',
        financialTip: 'Finančná rada',
        selectDayType: 'Vyberte typ dňa',
        nightShift: 'Nočná zmena',
        extraBlock: 'Extra blok',
        sick: 'PN',
        vacation: 'Dovolenka',
        cancel: 'Zrušiť',
        saveChanges: 'Uložiť zmeny'
    },
    en: {
        dashboard: 'Dashboard',
        calendar: 'Calendar',
        stats: 'Statistics',
        profile: 'Profile',
        finance: 'Finance',
        netSalary: 'Net Salary',
        grossSalary: 'Gross',
        hours: 'Hours',
        lunches: 'Lunches',
        overtime: 'Overtime',
        extraBlocks: 'Extra Blocks',
        saturdays: 'Saturdays',
        doctorVisits: 'Doctor',
        quickSalary: 'Quick Salary Input',
        gross: 'Gross',
        net: 'Net',
        save: 'Save',
        clear: 'Clear',
        weekendsThisMonth: 'Weekends this month',
        accruedWeekends: 'Accrued weekends',
        doctorLeft: 'Doctor left',
        accompanyLeft: 'Accompany',
        monthlyIncome: 'Monthly Income',
        night: 'Night',
        saturday: 'Saturday',
        sunday: 'Sunday',
        doctor: 'Doctor',
        dayOff: 'Day off',
        totalStats: 'Total Statistics',
        totalEarned: 'Total earned',
        totalHours: 'Total hours',
        totalLunch: 'Lunch cost',
        bestMonth: 'Best month',
        employee: 'Factory employee',
        personalData: 'Personal data',
        fullName: 'Full name',
        employeeId: 'Employee ID',
        cardId: 'Card ID',
        email: 'Email',
        salarySettings: 'Salary settings',
        hourlyRate: 'Hourly rate (€/hour)',
        lunchCost: 'Lunch cost (€/day)',
        nightBonus: 'Night bonus (%)',
        saturdayBonus: 'Saturday coeff',
        sundayBonus: 'Sunday coeff',
        extraBonus: 'Extra block bonus (€)',
        vacations: 'Vacations & doctor',
        accruedWeekendsLabel: 'Accrued weekends (1.67/month)',
        usedWeekends: 'Used weekends',
        personalDoctor: 'Doctor (personal)',
        usedPersonalDoctor: 'Used personal',
        accompanyDoctor: 'Doctor (accompany)',
        usedAccompanyDoctor: 'Used accompany',
        export: 'Export data',
        financeAnalytics: 'Finance analytics',
        netIncome: 'Net income',
        taxes: 'Taxes',
        savings: 'Savings',
        financialTip: 'Financial tip',
        selectDayType: 'Select day type',
        nightShift: 'Night shift',
        extraBlock: 'Extra block',
        sick: 'Sick',
        vacation: 'Vacation',
        cancel: 'Cancel',
        saveChanges: 'Save changes'
    },
    uk: {
        dashboard: 'Панель',
        calendar: 'Календар',
        stats: 'Статистика',
        profile: 'Профіль',
        finance: 'Фінанси',
        netSalary: 'Чиста зарплата',
        grossSalary: 'Брутто',
        hours: 'Годин',
        lunches: 'Обіди',
        overtime: 'Понаднормові',
        extraBlocks: 'Екстра блоки',
        saturdays: 'Суботи',
        doctorVisits: 'Перепустки',
        quickSalary: 'Швидке введення зарплати',
        gross: 'Брутто',
        net: 'Нетто',
        save: 'Зберегти',
        clear: 'Очистити',
        weekendsThisMonth: 'Вихідні цього місяця',
        accruedWeekends: 'Накопичено вихідних',
        doctorLeft: 'Перепустки залишилось',
        accompanyLeft: 'Супровід',
        monthlyIncome: 'Дохід по місяцях',
        night: 'Нічна',
        saturday: 'Субота',
        sunday: 'Неділя',
        doctor: 'Перепустка',
        dayOff: 'Вихідний',
        totalStats: 'Загальна статистика',
        totalEarned: 'Всього зароблено',
        totalHours: 'Всього годин',
        totalLunch: 'Витрати на обіди',
        bestMonth: 'Найкращий місяць',
        employee: 'Працівник заводу',
        personalData: 'Особисті дані',
        fullName: "Повне ім'я",
        employeeId: 'Табельний номер',
        cardId: 'Номер картки',
        email: 'Email',
        salarySettings: 'Налаштування зарплати',
        hourlyRate: 'Базова ставка (€/год)',
        lunchCost: 'Вартість обіду (€/день)',
        nightBonus: 'Нічна доплата (%)',
        saturdayBonus: 'Коеф. суботи',
        sundayBonus: 'Коеф. неділі',
        extraBonus: 'Бонус за екстра блок (€)',
        vacations: 'Відпустки та перепустки',
        accruedWeekendsLabel: 'Накопичено вихідних (1.67/міс)',
        usedWeekends: 'Використано вихідних',
        personalDoctor: 'Перепустки (особисті)',
        usedPersonalDoctor: 'Використано особистих',
        accompanyDoctor: 'Перепустки (супровід)',
        usedAccompanyDoctor: 'Використано супроводу',
        export: 'Експорт даних',
        financeAnalytics: 'Фінансова аналітика',
        netIncome: 'Чистий дохід',
        taxes: 'Податки',
        savings: 'Заощадження',
        financialTip: 'Фінансова порада',
        selectDayType: 'Виберіть тип дня',
        nightShift: 'Нічна зміна',
        extraBlock: 'Екстра блок',
        sick: 'Лікарняний',
        vacation: 'Відпустка',
        cancel: 'Скасувати',
        saveChanges: 'Зберегти зміни'
    }
};

// ===== УТИЛИТЫ =====
function showModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function hideModal(id) {
    document.getElementById(id).style.display = 'none';
}

function showMessage(msg, isError = false) {
    alert(isError ? '❌ ' + msg : '✅ ' + msg);
}

// ===== ЯЗЫКИ =====
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('vaillant_language', lang);
    
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.lang-btn[data-lang="${lang}"]`).classList.add('active');
    
    document.querySelectorAll('[data-lang]').forEach(el => {
        let key = el.getAttribute('data-lang');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// ===== АВАТАР =====
function getAvatarUrl(name) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00b060&color=fff&size=128`;
}

// ===== АВТОРИЗАЦИЯ =====
function showLoginForm() {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.getElementById('loginForm').classList.add('active');
}

function showRegisterForm() {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
    document.getElementById('registerForm').classList.add('active');
}

function register() {
    let name = document.getElementById('regName').value.trim();
    let pass = document.getElementById('regPass').value.trim();
    let confirm = document.getElementById('regConfirm').value.trim();
    
    if (!name || !pass || !confirm) {
        return showMessage('Заполни все поля!', true);
    }
    
    if (pass !== confirm) {
        return showMessage('Пароли не совпадают!', true);
    }
    
    if (pass.length < 3) {
        return showMessage('Пароль должен быть минимум 3 символа!', true);
    }
    
    if (users.find(u => u.name === name)) {
        return showMessage('Пользователь уже существует!', true);
    }
    
    let newUser = {
        name: name,
        password: pass,
        fullName: '',
        employeeId: '',
        cardId: '',
        email: '',
        avatar: getAvatarUrl(name),
        records: [],
        quickSalaries: [],
        settings: {
            hourlyRate: BASE_RATE,
            lunchCost: LUNCH_COST_REAL,
            nightBonus: NIGHT_BONUS_PERCENT,
            saturdayBonus: 1.5,
            sundayBonus: 2.0,
            extraBonus: 25,
            personalDoctorDays: 7,
            accompanyDoctorDays: 6,
            usedPersonalDoctor: 0,
            usedAccompanyDoctor: 0,
            usedWeekends: 0
        },
        joinDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('vaillant_users', JSON.stringify(users));
    
    showMessage('Регистрация успешна! Теперь войди.');
    
    document.getElementById('regName').value = '';
    document.getElementById('regPass').value = '';
    document.getElementById('regConfirm').value = '';
    
    showLoginForm();
}

function login() {
    let name = document.getElementById('loginName').value.trim();
    let pass = document.getElementById('loginPass').value.trim();
    
    if (!name || !pass) {
        return showMessage('Введи имя и пароль!', true);
    }
    
    let user = users.find(u => u.name === name);
    
    if (!user) {
        return showMessage('Пользователь не найден!', true);
    }
    
    if (user.password !== pass) {
        return showMessage('Неверный пароль!', true);
    }
    
    currentUser = user;
    localStorage.setItem('vaillant_current', user.name);
    
    hideModal('authModal');
    document.getElementById('app').classList.remove('hidden');
    
    updateUserInfo();
    updateMonthDisplay();
    buildCalendar();
    calculateAllStats();
}

function logout() {
    if (confirm('Вы уверены, что хотите выйти?')) {
        currentUser = null;
        localStorage.removeItem('vaillant_current');
        document.getElementById('app').classList.add('hidden');
        showModal('authModal');
    }
}

function updateUserInfo() {
    if (!currentUser) return;
    
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('profileName').textContent = currentUser.name;
    
    let avatarUrl = currentUser.avatar || getAvatarUrl(currentUser.name);
    document.getElementById('avatarPreview').src = avatarUrl;
    document.getElementById('profileAvatar').src = avatarUrl;
    
    document.getElementById('fullName').value = currentUser.fullName || '';
    document.getElementById('employeeId').value = currentUser.employeeId || '';
    document.getElementById('cardId').value = currentUser.cardId || '';
    document.getElementById('email').value = currentUser.email || '';
    
    if (currentUser.settings) {
        document.getElementById('hourlyRate').value = currentUser.settings.hourlyRate || BASE_RATE;
        document.getElementById('lunchCost').value = currentUser.settings.lunchCost || LUNCH_COST_REAL;
        document.getElementById('nightBonus').value = currentUser.settings.nightBonus || NIGHT_BONUS_PERCENT;
        document.getElementById('saturdayBonus').value = currentUser.settings.saturdayBonus || 1.5;
        document.getElementById('sundayBonus').value = currentUser.settings.sundayBonus || 2.0;
        document.getElementById('extraBonus').value = currentUser.settings.extraBonus || 25;
        document.getElementById('personalDoctorDays').value = currentUser.settings.personalDoctorDays || 7;
        document.getElementById('accompanyDoctorDays').value = currentUser.settings.accompanyDoctorDays || 6;
        document.getElementById('usedPersonalDoctor').value = currentUser.settings.usedPersonalDoctor || 0;
        document.getElementById('usedAccompanyDoctor').value = currentUser.settings.usedAccompanyDoctor || 0;
        document.getElementById('usedWeekends').value = currentUser.settings.usedWeekends || 0;
    }
}

function updateMonthDisplay() {
    const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                        'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    
    document.getElementById('currentMonth').innerText = monthNames[currentMonth] + ' ' + currentYear;
    document.getElementById('calendarMonth').innerText = monthNames[currentMonth] + ' ' + currentYear;
    document.getElementById('monthSelect').value = currentMonth;
    document.getElementById('yearSelect').value = currentYear;
}

// ===== НАВИГАЦИЯ =====
function setView(id) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    if (event) event.currentTarget.classList.add("active");
    
    if (id === 'calendar') buildCalendar();
    if (id === 'stats') loadYearStats();
    if (id === 'finance') updateFinanceStats();
}

// ===== КАЛЕНДАРЬ =====
function getMonthName(month) {
    const months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                   'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    return months[month];
}

function changeMonth(delta) {
    if (typeof delta === 'number') {
        currentMonth += delta;
    } else {
        currentMonth = parseInt(document.getElementById('monthSelect').value);
        currentYear = parseInt(document.getElementById('yearSelect').value);
    }
    
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    
    updateMonthDisplay();
    buildCalendar();
    calculateAllStats();
}

function buildCalendar() {
    if (!currentUser) return;
    
    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";
    
    let daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    let firstDay = new Date(currentYear, currentMonth, 1).getDay();
    firstDay = firstDay === 0 ? 6 : firstDay - 1;
    
    let today = new Date();
    today.setHours(0,0,0,0);
    
    // Пустые ячейки
    for (let i = 0; i < firstDay; i++) {
        let empty = document.createElement("div");
        empty.className = "day empty";
        grid.appendChild(empty);
    }
    
    for (let d = 1; d <= daysInMonth; d++) {
        let div = document.createElement("div");
        
        let date = new Date(currentYear, currentMonth, d);
        date.setHours(0,0,0,0);
        
        let dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
        let record = currentUser.records?.find(r => r.date === dateStr);
        
        let isPastDay = date <= today;
        let dayOfWeek = date.getDay(); // 0 - воскресенье, 6 - суббота
        
        // Определяем тип дня по умолчанию
        let defaultType = 'weekday';
        if (dayOfWeek === 6) defaultType = 'sat'; // Суббота - выходной
        else if (dayOfWeek === 0) defaultType = 'sun'; // Воскресенье - выходной
        
        if (record) {
            // Если есть запись - показываем её
            div.className = `day ${record.type}`;
            div.innerHTML = `<span class="day-number">${d}</span><span class="day-icon">${getDayIcon(record.type)}</span>`;
            if (isPastDay) {
                div.onclick = () => openDayModal(d);
            }
        } else {
            // Если нет записи
            if (!isPastDay) {
                // Будущие дни - неактивные
                div.className = `day future ${defaultType}`;
                div.innerHTML = `<span class="day-number">${d}</span><span class="day-icon">${getDayIcon(defaultType)}</span>`;
            } else {
                // Прошедшие дни - кликабельные, показываем тип по умолчанию
                div.className = `day ${defaultType}`;
                div.innerHTML = `<span class="day-number">${d}</span><span class="day-icon">${getDayIcon(defaultType)}</span>`;
                div.onclick = () => openDayModal(d);
            }
        }
        
        grid.appendChild(div);
    }
}

function getDayIcon(type) {
    const icons = {
        'night': '🌙',
        'overtime': '⏰',
        'sat': '📆',
        'sun': '☀️',
        'extra': '➕',
        'sick': '🤒',
        'vacation': '🏖️',
        'doctor': '🩺',
        'off': '❌',
        'weekday': '📅',
        'default': '📅'
    };
    return icons[type] || '📅';
}

function openDayModal(day) {
    let date = new Date(currentYear, currentMonth, day);
    let today = new Date();
    today.setHours(0,0,0,0);
    
    if (date > today) {
        return showMessage('Нельзя редактировать будущие дни!', true);
    }
    
    selectedDay = day;
    showModal('dayModal');
}

function closeModal() {
    hideModal('dayModal');
    selectedDay = null;
}

function addRecord(type) {
    if (!currentUser || !selectedDay) return;
    
    let date = new Date(currentYear, currentMonth, selectedDay);
    let dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,'0')}-${String(selectedDay).padStart(2,'0')}`;
    
    if (!currentUser.records) currentUser.records = [];
    
    // Удаляем старую запись
    currentUser.records = currentUser.records.filter(r => r.date !== dateStr);
    
    // Если не выходной - добавляем запись
    if (type !== 'off') {
        let hours = 7.5;
        
        currentUser.records.push({
            date: dateStr,
            type: type,
            hours: hours
        });
        
        if (type === 'doctor') {
            currentUser.settings.usedPersonalDoctor = (currentUser.settings.usedPersonalDoctor || 0) + 1;
        }
        if (type === 'sat' || type === 'sun') {
            currentUser.settings.usedWeekends = (currentUser.settings.usedWeekends || 0) + 1;
        }
    }
    
    localStorage.setItem('vaillant_users', JSON.stringify(users));
    
    closeModal();
    buildCalendar();
    calculateAllStats();
}

// ===== ОБЩИЙ РАСЧЕТ ВСЕХ СТАТИСТИК =====
function calculateAllStats() {
    calculateDashboardStats();
    updateWeekendStats();
    buildYearChart();
    updateFinanceStats();
}

// ===== РАСЧЕТ ДЛЯ ДАШБОРДА =====
function calculateDashboardStats() {
    if (!currentUser) return;
    
    let today = new Date();
    today.setHours(0,0,0,0);
    
    let monthly = currentUser.records?.filter(r => {
        let d = new Date(r.date);
        d.setHours(0,0,0,0);
        return d.getMonth() === currentMonth && 
               d.getFullYear() === currentYear && 
               d <= today;
    }) || [];
    
    // Считаем рабочие дни для обедов (только будни)
    let workDays = monthly.filter(r => {
        let d = new Date(r.date);
        let dayOfWeek = d.getDay();
        return dayOfWeek !== 0 && dayOfWeek !== 6 && 
               r.type !== 'off' && r.type !== 'sick' && r.type !== 'vacation';
    }).length;
    
    let rate = currentUser.settings?.hourlyRate || BASE_RATE;
    let lunchCost = (currentUser.settings?.lunchCost || LUNCH_COST_REAL) * workDays;
    
    let stats = {
        gross: 0,
        hours: 0,
        overtimeHours: 0,
        saturdays: 0,
        sundays: 0,
        extraBlocks: 0,
        doctorDays: 0
    };
    
    monthly.forEach(r => {
        if (r.type === 'off') return; // Выходные не считаем
        
        let hours = r.hours || 7.5;
        stats.hours += hours;
        
        switch(r.type) {
            case 'night':
                stats.gross += hours * rate * (1 + (currentUser.settings?.nightBonus || NIGHT_BONUS_PERCENT)/100);
                break;
            case 'overtime':
                stats.gross += hours * rate * 1.5;
                stats.overtimeHours += hours;
                break;
            case 'sat':
                stats.gross += hours * rate * 1.5 + SATURDAY_BONUS;
                stats.saturdays++;
                break;
            case 'sun':
                stats.gross += hours * rate * 2.0;
                stats.sundays++;
                break;
            case 'extra':
                stats.gross += (hours/2) * rate * 1.36;
                stats.extraBlocks++;
                break;
            case 'sick':
                stats.gross += hours * rate * 0.6;
                break;
            case 'vacation':
                stats.gross += hours * rate;
                break;
            case 'doctor':
                stats.gross += hours * rate;
                stats.doctorDays++;
                break;
            default:
                stats.gross += hours * rate;
        }
    });
    
    stats.gross += Math.floor(stats.extraBlocks / 2) * (currentUser.settings?.extraBonus || 25);
    stats.gross -= lunchCost;
    
    let social = stats.gross * SOCIAL_RATE;
    let health = stats.gross * HEALTH_RATE;
    let taxable = stats.gross - social - health - NON_TAXABLE;
    if (taxable < 0) taxable = 0;
    let tax = taxable * TAX_RATE;
    let net = stats.gross - social - health - tax;
    
    document.getElementById("gross").innerText = stats.gross.toFixed(2) + ' €';
    document.getElementById("net").innerText = net.toFixed(2) + ' €';
    document.getElementById("hoursWorked").innerText = stats.hours;
    document.getElementById("overtimeHours").innerText = stats.overtimeHours;
    document.getElementById("extraCount").innerText = stats.extraBlocks;
    document.getElementById("satCount").innerText = stats.saturdays + stats.sundays;
    document.getElementById("doctorCount").innerText = stats.doctorDays;
    document.getElementById("lunchCost").innerText = lunchCost.toFixed(2) + ' €';
}

// ===== СТАТИСТИКА ВЫХОДНЫХ =====
function updateWeekendStats() {
    if (!currentUser) return;
    
    let today = new Date();
    today.setHours(0,0,0,0);
    
    let daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    let weekendsThisMonth = 0;
    
    for (let d = 1; d <= daysInMonth; d++) {
        let date = new Date(currentYear, currentMonth, d);
        date.setHours(0,0,0,0);
        let dayOfWeek = date.getDay();
        if ((dayOfWeek === 0 || dayOfWeek === 6) && date <= today) {
            weekendsThisMonth++;
        }
    }
    
    document.getElementById('weekendsThisMonth').innerText = weekendsThisMonth;
    
    let joinDate = new Date(currentUser.joinDate || Date.now());
    joinDate.setHours(0,0,0,0);
    
    let monthsWorked = 0;
    let currentDate = new Date();
    for (let y = joinDate.getFullYear(); y <= currentDate.getFullYear(); y++) {
        for (let m = (y === joinDate.getFullYear() ? joinDate.getMonth() : 0); 
             m <= (y === currentDate.getFullYear() ? currentDate.getMonth() : 11); 
             m++) {
            monthsWorked++;
        }
    }
    
    let accruedWeekends = Math.floor(monthsWorked * 1.67);
    document.getElementById('accruedWeekends').innerText = accruedWeekends;
    document.getElementById('accruedWeekendsInput').value = accruedWeekends;
    
    let personalTotal = currentUser.settings?.personalDoctorDays || 7;
    let usedPersonal = currentUser.settings?.usedPersonalDoctor || 0;
    let accompanyTotal = currentUser.settings?.accompanyDoctorDays || 6;
    let usedAccompany = currentUser.settings?.usedAccompanyDoctor || 0;
    
    document.getElementById('doctorLeft').innerHTML = `${personalTotal - usedPersonal}/${personalTotal}`;
    document.getElementById('accompanyLeft').innerHTML = `${accompanyTotal - usedAccompany}/${accompanyTotal}`;
}

// ===== БЫСТРЫЙ ВВОД ЗАРПЛАТЫ =====
function quickAddSalary() {
    if (!currentUser) return;
    
    let gross = parseFloat(document.getElementById('quickGross').value);
    let net = parseFloat(document.getElementById('quickNet').value);
    
    if (isNaN(gross) || isNaN(net)) {
        return showMessage('Введите оба значения!', true);
    }
    
    if (!currentUser.quickSalaries) currentUser.quickSalaries = [];
    
    let existingIndex = currentUser.quickSalaries.findIndex(s => 
        s.month === currentMonth && s.year === currentYear
    );
    
    if (existingIndex !== -1) {
        currentUser.quickSalaries[existingIndex] = {
            month: currentMonth,
            year: currentYear,
            gross: gross,
            net: net,
            date: new Date().toISOString()
        };
        showMessage('Зарплата обновлена!');
    } else {
        currentUser.quickSalaries.push({
            month: currentMonth,
            year: currentYear,
            gross: gross,
            net: net,
            date: new Date().toISOString()
        });
        showMessage('Зарплата сохранена!');
    }
    
    localStorage.setItem('vaillant_users', JSON.stringify(users));
    
    document.getElementById('quickGross').value = '';
    document.getElementById('quickNet').value = '';
    
    updateFinanceStats();
}

function clearQuickSalary() {
    if (!currentUser) return;
    
    if (!currentUser.quickSalaries) currentUser.quickSalaries = [];
    
    currentUser.quickSalaries = currentUser.quickSalaries.filter(s => 
        !(s.month === currentMonth && s.year === currentYear)
    );
    
    localStorage.setItem('vaillant_users', JSON.stringify(users));
    showMessage('Зарплата за этот месяц удалена!');
    updateFinanceStats();
}

// ===== ФИНАНСОВАЯ АНАЛИТИКА =====
function updateFinanceStats() {
    if (!currentUser) return;
    
    let gross = 0;
    let net = 0;
    let lunchTotal = 0;
    
    let today = new Date();
    today.setHours(0,0,0,0);
    let rate = currentUser.settings?.hourlyRate || BASE_RATE;
    
    if (currentUser.records) {
        let workDays = currentUser.records.filter(r => {
            let d = new Date(r.date);
            d.setHours(0,0,0,0);
            let dayOfWeek = d.getDay();
            return d <= today && 
                   dayOfWeek !== 0 && dayOfWeek !== 6 &&
                   r.type !== 'off' && r.type !== 'sick' && r.type !== 'vacation';
        }).length;
        
        lunchTotal = (currentUser.settings?.lunchCost || LUNCH_COST_REAL) * workDays;
        
        currentUser.records.forEach(r => {
            let d = new Date(r.date);
            d.setHours(0,0,0,0);
            if (d > today || r.type === 'off') return;
            
            let hours = r.hours || 7.5;
            switch(r.type) {
                case 'night':
                    gross += hours * rate * (1 + (currentUser.settings?.nightBonus || NIGHT_BONUS_PERCENT)/100);
                    break;
                case 'overtime':
                    gross += hours * rate * 1.5;
                    break;
                case 'sat':
                    gross += hours * rate * 1.5 + SATURDAY_BONUS;
                    break;
                case 'sun':
                    gross += hours * rate * 2;
                    break;
                case 'extra':
                    gross += (hours/2) * rate * 1.36;
                    break;
                case 'sick':
                    gross += hours * rate * 0.6;
                    break;
                case 'vacation':
                    gross += hours * rate;
                    break;
                case 'doctor':
                    gross += hours * rate;
                    break;
                default:
                    gross += hours * rate;
            }
        });
        
        gross += Math.floor(currentUser.records.filter(r => r.type === 'extra').length / 2) * (currentUser.settings?.extraBonus || 25);
        gross -= lunchTotal;
    }
    
    if (currentUser.quickSalaries) {
        currentUser.quickSalaries.forEach(s => {
            gross += s.gross || 0;
            net += s.net || 0;
        });
    }
    
    let social = gross * SOCIAL_RATE;
    let health = gross * HEALTH_RATE;
    let taxable = gross - social - health - NON_TAXABLE;
    if (taxable < 0) taxable = 0;
    let tax = taxable * TAX_RATE;
    let totalTax = social + health + tax;
    let savings = net * 0.1;
    
    document.getElementById('financeGross').innerText = gross.toFixed(2) + ' €';
    document.getElementById('financeNet').innerText = net.toFixed(2) + ' €';
    document.getElementById('financeTax').innerText = totalTax.toFixed(2) + ' €';
    document.getElementById('financeLunch').innerText = lunchTotal.toFixed(2) + ' €';
    document.getElementById('financeSavings').innerText = savings.toFixed(2) + ' €';
    document.getElementById('pieTotal').innerText = net.toFixed(2) + ' €';
    
    buildPieChart(Math.max(net, 0.01), Math.max(totalTax, 0.01), Math.max(lunchTotal, 0.01), Math.max(savings, 0.01));
    
    let tips = [
        'Откладывай минимум 10% от зарплаты',
        'Используй экстра блоки для дополнительного дохода',
        'Субботние смены приносят +25€ бонуса',
        'Ночные смены оплачиваются на 20% выше',
        'Следи за количеством перепусток'
    ];
    document.getElementById('financeTip').innerText = tips[Math.floor(Math.random() * tips.length)];
}

function buildPieChart(net, tax, lunch, savings) {
    let canvas = document.getElementById('pieChart');
    if (!canvas) return;
    
    if (pieChart) {
        pieChart.destroy();
    }
    
    let ctx = canvas.getContext('2d');
    pieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Чистый доход', 'Налоги', 'Обеды', 'Сбережения'],
            datasets: [{
                data: [net, tax, lunch, savings],
                backgroundColor: [
                    '#00b060',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#fff' }
                }
            }
        }
    });
}

// ===== ГОДОВАЯ СТАТИСТИКА =====
function loadYearStats() {
    if (!currentUser) return;
    
    let year = parseInt(document.getElementById('yearSelectStats').value);
    let today = new Date();
    today.setHours(0,0,0,0);
    let rate = currentUser.settings?.hourlyRate || BASE_RATE;
    
    let yearRecords = currentUser.records?.filter(r => {
        let d = new Date(r.date);
        d.setHours(0,0,0,0);
        return d.getFullYear() === year && d <= today && r.type !== 'off';
    }) || [];
    
    let totalGross = 0;
    let totalHours = 0;
    let totalLunch = 0;
    let monthTotals = new Array(12).fill(0);
    let bestMonth = { value: 0, name: '' };
    
    yearRecords.forEach(r => {
        let d = new Date(r.date);
        let hours = r.hours || 7.5;
        let amount = 0;
        
        totalHours += hours;
        
        switch(r.type) {
            case 'night':
                amount = hours * rate * (1 + (currentUser.settings?.nightBonus || NIGHT_BONUS_PERCENT)/100);
                break;
            case 'overtime':
                amount = hours * rate * 1.5;
                break;
            case 'sat':
                amount = hours * rate * 1.5 + SATURDAY_BONUS;
                break;
            case 'sun':
                amount = hours * rate * 2.0;
                break;
            case 'extra':
                amount = (hours/2) * rate * 1.36;
                break;
            case 'sick':
                amount = hours * rate * 0.6;
                break;
            case 'vacation':
                amount = hours * rate;
                break;
            case 'doctor':
                amount = hours * rate;
                break;
            default:
                amount = hours * rate;
        }
        
        totalGross += amount;
        monthTotals[d.getMonth()] += amount;
        
        let dayOfWeek = d.getDay();
        if (dayOfWeek !== 0 && dayOfWeek !== 6 && r.type !== 'sick' && r.type !== 'vacation') {
            totalLunch += currentUser.settings?.lunchCost || LUNCH_COST_REAL;
        }
    });
    
    totalGross += Math.floor(yearRecords.filter(r => r.type === 'extra').length / 2) * (currentUser.settings?.extraBonus || 25);
    totalGross -= totalLunch;
    
    monthTotals.forEach((total, index) => {
        if (total > bestMonth.value) {
            bestMonth.value = total;
            bestMonth.name = getMonthName(index);
        }
    });
    
    document.getElementById('totalEarned').innerText = totalGross.toFixed(2) + ' €';
    document.getElementById('totalHours').innerText = totalHours;
    document.getElementById('totalLunch').innerText = totalLunch.toFixed(2) + ' €';
    document.getElementById('bestMonth').innerText = bestMonth.name + ' ' + bestMonth.value.toFixed(0) + '€';
    
    buildStatsChart(monthTotals);
}

function buildStatsChart(monthTotals) {
    let canvas = document.getElementById("statsChart");
    if (!canvas) return;
    
    if (statsChart) {
        statsChart.destroy();
    }
    
    statsChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
            datasets: [{
                label: "Доход €",
                data: monthTotals,
                backgroundColor: "rgba(0, 176, 96, 0.7)",
                borderColor: "#00b060",
                borderWidth: 1,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: '#fff' } }
            },
            scales: {
                y: { 
                    grid: { color: '#334155' }, 
                    ticks: { color: '#94a3b8' }
                },
                x: { 
                    grid: { display: false }, 
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });
}

// ===== ПРОФИЛЬ =====
function previewAvatar(input) {
    if (input.files && input.files[0]) {
        let reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('avatarPreview').src = e.target.result;
            document.getElementById('profileAvatar').src = e.target.result;
            if (currentUser) currentUser.avatar = e.target.result;
            localStorage.setItem('vaillant_users', JSON.stringify(users));
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function saveProfile() {
    if (!currentUser) return;
    
    currentUser.fullName = document.getElementById("fullName").value;
    currentUser.employeeId = document.getElementById("employeeId").value;
    currentUser.cardId = document.getElementById("cardId").value;
    currentUser.email = document.getElementById("email").value;
    
    if (!currentUser.settings) currentUser.settings = {};
    currentUser.settings.hourlyRate = parseFloat(document.getElementById("hourlyRate").value) || BASE_RATE;
    currentUser.settings.lunchCost = parseFloat(document.getElementById("lunchCost").value) || LUNCH_COST_REAL;
    currentUser.settings.nightBonus = parseFloat(document.getElementById("nightBonus").value) || NIGHT_BONUS_PERCENT;
    currentUser.settings.saturdayBonus = parseFloat(document.getElementById("saturdayBonus").value) || 1.5;
    currentUser.settings.sundayBonus = parseFloat(document.getElementById("sundayBonus").value) || 2.0;
    currentUser.settings.extraBonus = parseFloat(document.getElementById("extraBonus").value) || 25;
    currentUser.settings.personalDoctorDays = parseInt(document.getElementById("personalDoctorDays").value) || 7;
    currentUser.settings.accompanyDoctorDays = parseInt(document.getElementById("accompanyDoctorDays").value) || 6;
    currentUser.settings.usedPersonalDoctor = parseInt(document.getElementById("usedPersonalDoctor").value) || 0;
    currentUser.settings.usedAccompanyDoctor = parseInt(document.getElementById("usedAccompanyDoctor").value) || 0;
    currentUser.settings.usedWeekends = parseInt(document.getElementById("usedWeekends").value) || 0;
    
    localStorage.setItem('vaillant_users', JSON.stringify(users));
    showMessage('Профиль сохранен!');
    calculateAllStats();
}

// ===== ЭКСПОРТ =====
function exportData() {
    if (!currentUser) return;
    
    let data = {
        user: currentUser.name,
        records: currentUser.records,
        quickSalaries: currentUser.quickSalaries,
        settings: currentUser.settings,
        exported: new Date().toISOString()
    };
    
    let blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = `vaillant_${currentUser.name}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
}

// ===== ГРАФИК НА ДАШБОРДЕ =====
function buildYearChart() {
    let canvas = document.getElementById("yearChart");
    if (!canvas || !currentUser) return;
    
    let months = new Array(12).fill(0);
    let today = new Date();
    today.setHours(0,0,0,0);
    let rate = currentUser.settings?.hourlyRate || BASE_RATE;
    
    currentUser.records?.forEach(r => {
        if (r.type === 'off') return;
        
        let d = new Date(r.date);
        d.setHours(0,0,0,0);
        if (d > today) return;
        
        let hours = r.hours || 7.5;
        
        switch(r.type) {
            case 'night':
                months[d.getMonth()] += hours * rate * (1 + (currentUser.settings?.nightBonus || NIGHT_BONUS_PERCENT)/100);
                break;
            case 'overtime':
                months[d.getMonth()] += hours * rate * 1.5;
                break;
            case 'sat':
                months[d.getMonth()] += hours * rate * 1.5 + SATURDAY_BONUS;
                break;
            case 'sun':
                months[d.getMonth()] += hours * rate * 2;
                break;
            case 'extra':
                months[d.getMonth()] += (hours/2) * rate * 1.36;
                break;
            case 'doctor':
                months[d.getMonth()] += hours * rate;
                break;
            default:
                months[d.getMonth()] += hours * rate;
        }
    });
    
    let extraCount = currentUser.records?.filter(r => r.type === 'extra').length || 0;
    let bonus = Math.floor(extraCount / 2) * (currentUser.settings?.extraBonus || 25);
    
    if (yearChart) {
        yearChart.destroy();
    }
    
    yearChart = new Chart(document.getElementById("yearChart"), {
        type: "line",
        data: {
            labels: ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"],
            datasets: [{
                label: "Доход €",
                data: months,
                borderColor: "#00b060",
                backgroundColor: "rgba(0,176,96,0.15)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#00b060",
                pointBorderColor: "#fff",
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: '#fff' } },
                tooltip: { mode: 'index', intersect: false }
            },
            scales: {
                y: { 
                    grid: { color: '#334155' }, 
                    ticks: { color: '#94a3b8' }
                },
                x: { 
                    grid: { display: false }, 
                    ticks: { color: '#94a3b8' }
                }
            }
        }
    });
}

// ===== ОЧИСТКА ВСЕХ ДАННЫХ =====
function clearAllData() {
    if (!currentUser) return;
    
    if (confirm('⚠️ Это удалит ВСЕ записи о работе и зарплате! Продолжить?')) {
        currentUser.records = [];
        currentUser.quickSalaries = [];
        currentUser.settings.usedPersonalDoctor = 0;
        currentUser.settings.usedAccompanyDoctor = 0;
        currentUser.settings.usedWeekends = 0;
        
        localStorage.setItem('vaillant_users', JSON.stringify(users));
        
        buildCalendar();
        calculateAllStats();
        
        showMessage('Все данные очищены! Можно начинать заново.');
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
window.onload = function() {
    hideModal('dayModal');
    hideModal('authModal');
    
    setLanguage(currentLanguage);
    
    setTimeout(() => {
        let profileActions = document.querySelector('.profile-actions');
        if (profileActions && !document.getElementById('clearAllDataBtn')) {
            let clearBtn = document.createElement('button');
            clearBtn.id = 'clearAllDataBtn';
            clearBtn.className = 'btn-danger';
            clearBtn.innerHTML = '<i class="fas fa-trash"></i> Очистить все данные';
            clearBtn.onclick = clearAllData;
            profileActions.appendChild(clearBtn);
        }
    }, 500);
    
    let lastUser = localStorage.getItem('vaillant_current');
    if (lastUser) {
        currentUser = users.find(u => u.name === lastUser);
        if (currentUser) {
            hideModal('authModal');
            document.getElementById('app').classList.remove('hidden');
            updateUserInfo();
            updateMonthDisplay();
            buildCalendar();
            calculateAllStats();
            return;
        }
    }
    
    showModal('authModal');
    showLoginForm();
}