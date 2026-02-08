
    // Carousel functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-image');
    const indicators = document.querySelectorAll('.indicator');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function changeSlide(direction) {
        currentSlide = (currentSlide + direction + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    function goToSlide(index) {
        currentSlide = index;
        showSlide(currentSlide);
    }

    // Auto-advance carousel
    setInterval(() => {
        changeSlide(1);
    }, 5000);

    // Room selection
    function selectRoom(roomName, price) {
        const infoDiv = document.getElementById('selectedRoomInfo');
        infoDiv.innerHTML = `Selected: <strong>${roomName}</strong> - $${price}/night`;
        infoDiv.classList.add('show');
        
        // Smooth scroll to booking form
        document.getElementById('booking-form').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }

    // Form submission
    function handleSubmit(event) {
        event.preventDefault();
        alert('Thank you for your booking! We will contact you shortly to confirm your reservation.');
        event.target.reset();
        document.getElementById('selectedRoomInfo').classList.remove('show');
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });