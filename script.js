document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');

            // 1. Cập nhật trạng thái Active của Menu
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // 2. Chuyển trang
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetId) {
                    page.classList.add('active');
                    window.scrollTo(0, 0); // Cuộn lên đầu trang mỗi khi chuyển
                }
            });
        });
    });

    // Xử lý Form Liên hệ
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Cảm ơn Lâm Anh đã nhận được tin nhắn của bạn!');
            contactForm.reset();
        });
    }
});