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
        bgColor: '#37455e'
    },
    cat: {
        image: 'assets/cat.png',
        bgColor: '#B89F8D'
    },
    winter: {
        image: 'assets/winter.png',
        bgColor: '#728d9e'
    },
    cafe: {
        image: 'assets/cafe.png',
        bgColor: '#614539'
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