document.addEventListener('DOMContentLoaded', () => {
    const calendarDays = document.getElementById('calendar-days');
    const currentMonthYear = document.getElementById('currentMonthYear');
    const prevMonthButton = document.getElementById('prevMonth');
    const nextMonthButton = document.getElementById('nextMonth');
    const formContainer = document.getElementById('form-container');
    const scheduleForm = document.getElementById('scheduleForm');
    const selectedDateText = document.getElementById('selectedDateText');
    const modal = document.getElementById('confirmation-modal');
    const closeModal = document.querySelector('.close-button');

    let currentDate = new Date();
    let selectedDay = null;

    // --- Funções de Validação ---
    const validateCPF = (cpf) => {
        cpf = cpf.replace(/[^\d]+/g, '');
        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

        let sum;
        let rest;

        // Validação do primeiro dígito verificador
        sum = 0;
        for (let i = 1; i <= 9; i++) sum = sum + parseInt(cpf.substring(i - 1, i)) * (11 - i);
        rest = (sum * 10) % 11;
        if ((rest === 10) || (rest === 11)) rest = 0;
        if (rest !== parseInt(cpf.substring(9, 10))) return false;

        // Validação do segundo dígito verificador
        sum = 0;
        for (let i = 1; i <= 10; i++) sum = sum + parseInt(cpf.substring(i - 1, i)) * (12 - i);
        rest = (sum * 10) % 11;
        if ((rest === 10) || (rest === 11)) rest = 0;
        if (rest !== parseInt(cpf.substring(10, 11))) return false;

        return true;
    };

    const validatePhone = (phone) => {
        // Formato: (xx) xxxxx-xxxx
        const regex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return regex.test(phone);
    };
    
    // A validação de e-mail já é reforçada pelo input type="email" no HTML
    // e pela validação de padrão (regex) abaixo.
    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    // --- Funções de Calendário e Agendamento ---
    const getScheduledDates = () => {
        const data = localStorage.getItem('scheduledDates');
        return data ? JSON.parse(data) : {};
    };

    const saveScheduledDates = (data) => {
        localStorage.setItem('scheduledDates', JSON.stringify(data));
    };

    const renderCalendar = () => {
        const scheduledDates = getScheduledDates();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        currentMonthYear.textContent = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(currentDate);
        calendarDays.innerHTML = '';

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const lastDayOfMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDayOfMonth; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.classList.add('day', 'disabled');
            calendarDays.appendChild(emptyDay);
        }

        for (let day = 1; day <= lastDayOfMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day');
            dayElement.textContent = day;

            const fullDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dayElement.appendChild(dot);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const currentDay = new Date(year, month, day);

            if (currentDay < today) {
                dayElement.classList.add('disabled');
            } else if (scheduledDates[fullDate]) {
                dot.classList.add('red-dot');
                dayElement.classList.add('disabled');
            } else {
                dot.classList.add('green-dot');
                dayElement.classList.remove('disabled');
                dayElement.addEventListener('click', () => {
                    selectedDay = fullDate;
                    document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
                    dayElement.classList.add('selected');
                    showForm(selectedDay);
                });
            }
            
            if (currentDay.getTime() === today.getTime()) {
                 dayElement.classList.add('today');
            }

            calendarDays.appendChild(dayElement);
        }
    };

    const showForm = (date) => {
        const [year, month, day] = date.split('-');
        const formattedDate = new Intl.DateTimeFormat('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        }).format(new Date(year, month - 1, day));
        
        selectedDateText.textContent = `Data selecionada: ${formattedDate}`;
        formContainer.style.display = 'block';
        formContainer.scrollIntoView({ behavior: 'smooth' });
    };

    const scheduleAppointment = (event) => {
        event.preventDefault();
        
        const cpf = document.getElementById('cpf').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const time = document.getElementById('time').value;

        // Validações antes de agendar
        if (!validateCPF(cpf)) {
            alert('Por favor, insira um CPF válido.');
            return;
        }

        if (!validatePhone(phone)) {
            alert('Por favor, insira um telefone válido no formato (xx) xxxxx-xxxx.');
            return;
        }
        
        if (!validateEmail(email)) {
             alert('Por favor, insira um e-mail válido.');
             return;
        }

        if (!selectedDay) {
            alert('Por favor, selecione uma data no calendário.');
            return;
        }
        
        // Se as validações passarem, continua com o agendamento
        const scheduledDates = getScheduledDates();
        scheduledDates[selectedDay] = {
            cpf,
            phone,
            email,
            time
        };
        saveScheduledDates(scheduledDates);

        scheduleForm.reset();
        formContainer.style.display = 'none';
        selectedDay = null;

        renderCalendar();
        
        modal.style.display = 'block';
    };

    // --- Event Listeners ---
    prevMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthButton.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    scheduleForm.addEventListener('submit', scheduleAppointment);

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

    // --- Mascaras para os campos do formulário ---
    const maskCPF = (e) => {
        e.currentTarget.maxLength = 14;
        let value = e.currentTarget.value.replace(/\D/g, "");
        if (value.length > 11) {
            value = value.slice(0, 11);
        }
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d)/, "$1.$2");
        value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        e.currentTarget.value = value;
    };

    const maskPhone = (e) => {
        e.currentTarget.maxLength = 15;
        let value = e.currentTarget.value.replace(/\D/g, "");
        value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
        value = value.replace(/(\d)(\d{4})$/, "$1-$2");
        e.currentTarget.value = value;
    };

    document.getElementById('cpf').addEventListener('input', maskCPF);
    document.getElementById('phone').addEventListener('input', maskPhone);

    // Inicializa o calendário
    renderCalendar();
});