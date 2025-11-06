document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
    
    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navMenu.classList.remove('show');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    // <!-- Hero Section --> //
    
    
    // Product Data //
    const products = [
        {
            id: 1,
            title: 'iPhone 13 Pro Case',
            category: 'cases',
            price: 24.99,
            rating: 4,
            image: "https://plus.unsplash.com/premium_photo-1680985551022-ad298e8a5f82?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aVBob25lJTIwMTMlMjBQcm8lMjBDYXNlfGVufDB8fDB8fHww"
        },
        {
            id: 2,
            title: 'Samsung Galaxy S22 Ultra Case',
            category: 'cases',
            price: 22.99,
            rating: 5,
            image: 'https://m.media-amazon.com/images/I/51VUOfNKDYL._SX300_SY300_QL70_FMwebp_.jpg'
        },
        {
            id: 3,
            title: 'Tempered Glass Screen Protector',
            category: 'screen-protectors',
            price: 12.99,
            rating: 4,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0jUZOMDe7hAYmMKTdT7yx6tNM0vNMlMQoew&s'
        },
        {
            id: 4,
            title: 'Fast Wireless Charger',
            category: 'chargers',
            price: 29.99,
            rating: 5,
            image: 'https://images-na.ssl-images-amazon.com/images/I/61JpS70wtBL._AC_UL116_SR116,116_.jpg'
        },
        {
            id: 5,
            title: 'Bluetooth Earbuds',
            category: 'audio',
            price: 49.99,
            rating: 4,
            image: 'https://www.boat-lifestyle.com/cdn/shop/files/Artboard_2_1937e845-ba66-41dc-8576-2f25006686b7_1500x.png?v=1732786411'
        },
        {
            id: 6,
            title: 'USB-C Fast Charging Cable',
            category: 'chargers',
            price: 14.99,
            rating: 4,
            image: 'https://images.meesho.com/images/products/476485563/x9tof_1200.jpg'
        },
        {
            id: 7,
            title: 'Pixel 6 Pro Case',
            category: 'cases',
            price: 19.99,
            rating: 4,
            image: 'https://www.vopmart.com/media/catalog/product/cache/fba01159e823484c6e3d091a338cccb0/p/a/pa1019134.jpg'
        },
        {
            id: 8,
            title: 'Car Phone Mount',
            category: 'accessories',
            price: 15.99,
            rating: 4,
            image: 'https://www.hikerstore.in/cdn/shop/files/1_f6b4f87a-2053-43e8-9d31-d60081ee6aaf.jpg?v=1697192866'
        }
    ];
    
    // Display Products
    const productsGrid = document.querySelector('.products-grid');
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    function displayProducts(category = 'all') {
        productsGrid.innerHTML = '';
        
        const filteredProducts = category === 'all' 
            ? products 
            : products.filter(product => product.category === category);
        
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No products found in this category.</p>';
            return;
        }
        
        filteredProducts.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.dataset.category = product.category;
            
            // Generate star rating
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= product.rating) {
                    stars += '<i class="fas fa-star"></i>';
                } else if (i - 0.5 <= product.rating) {
                    stars += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    stars += '<i class="far fa-star"></i>';
                }
            }
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category.replace('-', ' ')}</span>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-rating">${stars}</div>
                    <button class="add-to-cart">Add to Cart</button>
                </div>
            `;
            
            productsGrid.appendChild(productCard);
        });
    }
    
    // Initialize with all products
    displayProducts();
    
    // Filter products by category
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter products
            const category = this.dataset.category;
            displayProducts(category);
        });
    });
    
    // Testimonial Slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonialSlides.forEach(slide => slide.classList.remove('active'));
        testimonialSlides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialSlides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
        showSlide(currentSlide);
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto-rotate testimonials
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const testimonialSlider = document.querySelector('.testimonial-slider');
    testimonialSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    testimonialSlider.addEventListener('mouseleave', () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Form Submission
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', { name, email, subject, message });
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input').value;
        
        // Here you would typically send the email to your newsletter service
        console.log('Newsletter subscription:', email);
        
        // Show success message
        alert('Thank you for subscribing to our newsletter!');
        this.reset();
    });
    
    // Add to Cart functionality
    productsGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productCard = e.target.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Here you would typically add the product to a shopping cart
            console.log('Added to cart:', productTitle, productPrice);
            
            // Show confirmation
            alert(`${productTitle} has been added to your cart!`);
        }
    });
    
    // Sticky Header on Scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        header.classList.toggle('sticky', window.scrollY > 50);
    });
    
    // Change hero image on mobile to a more vertical image
    function checkScreenSize() {
        const heroImg = document.getElementById('hero-img');
        if (window.innerWidth < 768) {
            heroImg.src = 'https://via.placeholder.com/300x400?text=Mobile+Repair';
        } else {
            heroImg.src = 'https://media.istockphoto.com/id/852728848/photo/computer-service.webp?a=1&b=1&s=612x612&w=0&k=20&c=C3a2p6dbhYHh4NxXfJKTGvML7i1D2eY86demWOxSrwg=';
        }
    }
    
    // Run on load and resize
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
 });
