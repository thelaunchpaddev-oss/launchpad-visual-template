document.addEventListener('DOMContentLoaded', () => {

    // 1. STANDARD MOBILE NAVIGATION TOGGLE
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = navMenu.querySelectorAll('a');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('open');
            });
        });
    }

    // 2. FRICTIONLESS MENU TAB SWITCHING ENGINE
    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentPanes = document.querySelectorAll('.menu-content-pane');

    if (tabButtons.length > 0 && contentPanes.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active classes from all current tabs
                tabButtons.forEach(btn => btn.classList.remove('active'));
                contentPanes.forEach(pane => pane.classList.remove('active'));

                // Activate the selected tab control
                button.classList.add('active');

                // Read target pane ID and open it instantly
                const targetId = button.getAttribute('data-target');
                const targetPane = document.getElementById(targetId);
                
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            });
        });
    }
});