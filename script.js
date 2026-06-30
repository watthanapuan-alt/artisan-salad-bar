document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Motion that whispers: Premium Scroll Reveal
    function revealOnScroll() {
        const reveals = document.querySelectorAll(".reveal");
        const windowHeight = window.innerHeight;
        const elementVisible = 40; // ทำงานไวขึ้น ลื่นไหลขึ้น

        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Trigger immediately on load


    // 2. High-End Smooth Menu Filtering System
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Manage Active Button States
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const targetCategory = this.getAttribute('data-category');

            menuItems.forEach(item => {
                // ใช้ Cubic-bezier เพื่อความสมูทสูงสุดแบบแบรนด์ Apple / Luxury Web
                item.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
                
                if (targetCategory === 'all' || item.classList.contains(targetCategory)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.97) translateY(15px)'; // ย่อตัวลงเล็กน้อยตอนหายไป
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 500);
                }
            });
        });
    });

});