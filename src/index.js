require('./style.css');

const content = document.getElementById('content');
const renderHome = require('./pages/home');
const renderMenu = require('./pages/menu');
const renderAbout = require('./pages/about');

const navButtons = document.querySelectorAll('.navigation');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const page = btn.textContent.trim().toLowerCase();
        if (page === 'home') renderHome(content);
        else if (page === 'menu') renderMenu(content);
        else if (page === 'about us') renderAbout(content);
    });
});

renderHome(content);
document.querySelector('.navigation')?.classList.add('active');
