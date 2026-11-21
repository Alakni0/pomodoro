const pomodoroImage = document.getElementById('pomodoro-image');
const themeButtons = document.querySelectorAll('.theme-btn');

const themes = {
    tomato: {
        image: 'assets/test.png',
        bgColor: '#D98A5C'
    },
    autumn: {
        image: 'assets/autumn.png',
        bgColor: '#C37046'
    },
    night: {
        image: 'assets/night.png',
        bgColor: '#40475CFF'
    },
    cat: {
        image: 'assets/autumn.png',
        bgColor: '#8C7A6B'
    }
};

function applyTheme(themeName) {
    const selectedTheme = themes[themeName];
    if (!selectedTheme) return;

    if (pomodoroImage) {
        pomodoroImage.src = selectedTheme.image;
    }
    document.body.style.backgroundColor = selectedTheme.bgColor;

    themeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === themeName);
    });

    localStorage.setItem('pomodoroTheme', themeName);
}

themeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const themeName = button.dataset.theme;
        applyTheme(themeName);
    });
});

const savedTheme = localStorage.getItem('pomodoroTheme');
if (savedTheme) {
    applyTheme(savedTheme);
}