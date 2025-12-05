document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Fungsi Smooth Scrolling ---
    
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            const href = this.getAttribute('href');
            
            // Cek jika link tidak hanya '#'
            if (href === '#' || href === '') {
                return;
            }

            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                // Gulir mulus ke elemen tujuan
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 2. Fungsi Highlighting Section Aktif ---
    
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let currentSection = '';

        // Posisi scroll saat ini
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            // Offset disesuaikan menjadi -80px (atau -90px) 
            // untuk memperhitungkan tinggi sticky header
            const sectionTop = section.offsetTop - 90; 
            const sectionHeight = section.clientHeight;

            // Jika posisi scroll berada di dalam batas bagian
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Hapus kelas 'active' dari semua link
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Tambahkan kelas 'active' ke link yang sesuai
        // Hanya target link di dalam ul.nav-links
        const activeLink = document.querySelector(`header nav ul.nav-links li a[href="#${currentSection}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    });

    // Panggil event scroll sekali saat memuat halaman (untuk highlight awal)
    window.dispatchEvent(new Event('scroll'));
});