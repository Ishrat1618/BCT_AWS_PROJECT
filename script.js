document.addEventListener('DOMContentLoaded', () => {
    // Category Navigation Click Handler
    const catItems = document.querySelectorAll('.cat-item');
    
    catItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all
            catItems.forEach(cat => cat.classList.remove('active'));
            // Add active class to clicked
            item.classList.add('active');
        });
    });

    // Nav Links Click Handler
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active class from all
            navLinks.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked
            link.classList.add('active');
        });
    });
});
