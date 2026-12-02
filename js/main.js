// Menú móvil
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    if(toggle) {
        toggle.addEventListener('click', () => nav.classList.toggle('active'));
    }

    // Filtros de Cursos
    const filterBtns = document.querySelectorAll('.filter-btn');
    const courses = document.querySelectorAll('.course-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('btn-primary'));
            btn.classList.add('btn-primary');
            const filter = btn.dataset.filter;
            
            courses.forEach(course => {
                if(filter === 'all' || course.dataset.category === filter) {
                    course.style.display = 'block';
                } else {
                    course.style.display = 'none';
                }
            });
        });
    });
});