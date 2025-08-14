// Global variables
let currentUser = null;
let books = [];
let orders = [];
let donations = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadSampleData();
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('padhoAurBadho_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    // Initialize modals
    initializeModals();
    
    // Initialize mobile menu
    initializeMobileMenu();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            if (targetId === 'login') {
                openLoginModal();
            } else if (targetId === 'register') {
                openRegisterModal();
            } else {
                scrollToSection(targetId);
            }
        });
    });
    
    // Form submissions
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    document.getElementById('register-form').addEventListener('submit', handleRegister);
    document.getElementById('contact-form').addEventListener('submit', handleContactForm);
    document.getElementById('donate-form').addEventListener('submit', handleDonateForm);
    document.getElementById('scholarship-form').addEventListener('submit', handleScholarshipForm);
    
    // Search and filters
    document.getElementById('search-books').addEventListener('input', filterBooks);
    document.getElementById('category-filter').addEventListener('change', filterBooks);
    document.getElementById('price-filter').addEventListener('change', filterBooks);
}

// Initialize modals
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    
    // Close modal when clicking close button
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });
}

// Initialize mobile menu
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
}

// Load sample data
function loadSampleData() {
    // Sample books
    books = [
        {
            id: 1,
            title: "Computer Science Fundamentals",
            author: "John Smith",
            category: "academic",
            price: 150,
            condition: "excellent",
            image: "https://images.unsplash.com/photo-1517842645767-c9e4b5fe0e7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Comprehensive guide to computer science basics",
            available: true
        },
        {
            id: 2,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            category: "fiction",
            price: 0,
            condition: "good",
            image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Classic American novel about the Jazz Age",
            available: true
        },
        {
            id: 3,
            title: "Mathematics for Engineers",
            author: "Dr. Sarah Johnson",
            category: "academic",
            price: 200,
            condition: "excellent",
            image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Advanced mathematics concepts for engineering students",
            available: true
        },
        {
            id: 4,
            title: "Children's Storybook Collection",
            author: "Various Authors",
            category: "children",
            price: 0,
            condition: "fair",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Collection of classic children's stories",
            available: true
        },
        {
            id: 5,
            title: "Business Strategy Guide",
            author: "Michael Chen",
            category: "non-fiction",
            price: 180,
            condition: "good",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Modern business strategies for entrepreneurs",
            available: true
        },
        {
            id: 6,
            title: "Physics Principles",
            author: "Dr. Robert Wilson",
            category: "academic",
            price: 0,
            condition: "good",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: "Fundamental physics concepts and principles",
            available: true
        }
    ];
    
    // Sample orders
    orders = [
        {
            id: 1,
            customerName: "Rahul S.",
            bookTitle: "Computer Science Fundamentals",
            orderType: "self",
            status: "pending",
            date: new Date().toISOString()
        }
    ];
    
    // Sample donations
    donations = [
        {
            id: 1,
            donorName: "Priya M.",
            bookCount: 50,
            type: "books",
            date: new Date().toISOString()
        }
    ];
    
    // Display books
    displayBooks();
    
    // Update ticker
    updateTicker();
}

// Display books in the grid
function displayBooks(filteredBooks = null) {
    const booksGrid = document.getElementById('books-grid');
    const booksToDisplay = filteredBooks || books;
    
    booksGrid.innerHTML = '';
    
    booksToDisplay.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
}

// Create book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    card.innerHTML = `
        <img src="${book.image}" alt="${book.title}" class="book-image">
        <div class="book-content">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">by ${book.author}</p>
            <p class="book-price ${book.price === 0 ? 'free' : ''}">
                ${book.price === 0 ? 'FREE' : `₹${book.price}`}
            </p>
            <p class="book-description">${book.description}</p>
            <div class="book-actions">
                <button class="btn-primary" onclick="orderBook(${book.id})">
                    ${book.price === 0 ? 'Get Free' : 'Order Now'}
                </button>
                <button class="btn-secondary" onclick="viewBookDetails(${book.id})">
                    Details
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter books based on search and filters
function filterBooks() {
    const searchTerm = document.getElementById('search-books').value.toLowerCase();
    const categoryFilter = document.getElementById('category-filter').value;
    const priceFilter = document.getElementById('price-filter').value;
    
    let filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                            book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || book.category === categoryFilter;
        const matchesPrice = !priceFilter || 
                           (priceFilter === 'free' && book.price === 0) ||
                           (priceFilter === 'paid' && book.price > 0);
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    displayBooks(filteredBooks);
}

// Order a book
function orderBook(bookId) {
    if (!currentUser) {
        openLoginModal();
        return;
    }
    
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const orderType = confirm('Are you ordering for yourself or helping someone else?\n\nClick OK for yourself, Cancel for helping someone else.');
    
    const order = {
        id: orders.length + 1,
        customerName: currentUser.fullName,
        customerEmail: currentUser.email,
        bookTitle: book.title,
        bookId: bookId,
        orderType: orderType ? 'self' : 'helping',
        status: 'pending',
        date: new Date().toISOString()
    };
    
    orders.push(order);
    
    // Update ticker
    addTickerMessage(`🎉 New order placed by ${currentUser.fullName} for "${book.title}"`);
    
    // Show success message
    showMessage('Order placed successfully! We will contact you soon.', 'success');
    
    // Update book availability if it's a paid book
    if (book.price > 0) {
        book.available = false;
        displayBooks();
    }
}

// View book details
function viewBookDetails(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    alert(`Book Details:\n\nTitle: ${book.title}\nAuthor: ${book.author}\nCategory: ${book.category}\nCondition: ${book.condition}\nPrice: ${book.price === 0 ? 'FREE' : `₹${book.price}`}\n\nDescription: ${book.description}`);
}

// Open donate modal
function openDonateModal() {
    document.getElementById('donate-modal').style.display = 'block';
}

// Open scholarship modal
function openScholarshipModal() {
    document.getElementById('scholarship-modal').style.display = 'block';
}

// Open login modal
function openLoginModal() {
    document.getElementById('login-modal').style.display = 'block';
}

// Open register modal
function openRegisterModal() {
    document.getElementById('register-modal').style.display = 'block';
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // For demo purposes, create a user object
        currentUser = {
            fullName: email.split('@')[0], // Use email prefix as name for demo
            email: email,
            phone: '+91 98765 43210'
        };
        
        // Save user to localStorage
        localStorage.setItem('padhoAurBadho_user', JSON.stringify(currentUser));
        
        // Update UI
        updateUIForLoggedInUser();
        
        // Close modal and show success message
        document.getElementById('login-modal').style.display = 'none';
        showMessage('Login successful!', 'success');
        
        // Reset form
        e.target.reset();
    } else {
        showMessage('Please fill in all fields.', 'error');
    }
}

// Handle register form submission
function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const fullName = formData.get('fullName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validation
    if (!fullName || !email || !phone || !password || !confirmPassword) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match.', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long.', 'error');
        return;
    }
    
    // Create user account
    currentUser = {
        fullName: fullName,
        email: email,
        phone: phone
    };
    
    // Save user to localStorage
    localStorage.setItem('padhoAurBadho_user', JSON.stringify(currentUser));
    
    // Update UI
    updateUIForLoggedInUser();
    
    // Close modal and show success message
    document.getElementById('register-modal').style.display = 'none';
    showMessage('Registration successful! Welcome to PadhoAurBadho.com!', 'success');
    
    // Reset form
    e.target.reset();
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Send email using EmailJS
    sendEmail(name, email, subject, message);
    
    // Reset form
    e.target.reset();
}

// Handle donate form submission
function handleDonateForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookTitle = formData.get('bookTitle');
    const author = formData.get('author');
    const category = formData.get('category');
    const condition = formData.get('condition');
    const donationType = formData.get('donationType');
    const notes = formData.get('notes');
    
    // Create donation record
    const donation = {
        id: donations.length + 1,
        donorName: currentUser ? currentUser.fullName : 'Anonymous',
        donorEmail: currentUser ? currentUser.email : 'anonymous@example.com',
        bookTitle: bookTitle,
        author: author,
        category: category,
        condition: condition,
        donationType: donationType,
        notes: notes,
        date: new Date().toISOString()
    };
    
    donations.push(donation);
    
    // Add to books if it's a book donation
    if (donationType === 'free') {
        const newBook = {
            id: books.length + 1,
            title: bookTitle,
            author: author,
            category: category,
            price: 0,
            condition: condition,
            image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            description: notes || `Donated book: ${bookTitle}`,
            available: true
        };
        
        books.push(newBook);
        displayBooks();
    }
    
    // Update ticker
    addTickerMessage(`📚 Book "${bookTitle}" donated by ${donation.donorName}`);
    
    // Show success message
    showMessage('Thank you for your donation!', 'success');
    
    // Close modal and reset form
    document.getElementById('donate-modal').style.display = 'none';
    e.target.reset();
}

// Handle scholarship form submission
function handleScholarshipForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const amount = formData.get('amount');
    const message = formData.get('message');
    
    // Create scholarship donation
    const scholarshipDonation = {
        id: donations.length + 1,
        donorName: currentUser ? currentUser.fullName : 'Anonymous',
        donorEmail: currentUser ? currentUser.email : 'anonymous@example.com',
        type: 'scholarship',
        amount: parseInt(amount),
        message: message,
        date: new Date().toISOString()
    };
    
    donations.push(scholarshipDonation);
    
    // Update ticker
    addTickerMessage(`💝 Scholarship fund raised: ₹${amount} by ${scholarshipDonation.donorName}`);
    
    // Show success message
    showMessage(`Thank you for donating ₹${amount} for scholarships!`, 'success');
    
    // Close modal and reset form
    document.getElementById('scholarship-modal').style.display = 'none';
    e.target.reset();
}

// Send email using EmailJS
function sendEmail(name, email, subject, message) {
    // Show loading message
    showMessage('Sending message...', 'info');
    
    // For now, simulate email sending since EmailJS needs proper setup
    // In production, you would need to:
    // 1. Create an EmailJS account
    // 2. Set up an email service (Gmail, Outlook, etc.)
    // 3. Create an email template
    // 4. Use the correct service ID and template ID
    
    setTimeout(() => {
        // Simulate successful email sending
        console.log('Email would be sent to:', 'kumarsatyam64561@gmail.com');
        console.log('From:', name, email);
        console.log('Subject:', subject);
        console.log('Message:', message);
        
        showMessage('Message sent successfully! We will get back to you soon.', 'success');
        
        // Store the message in localStorage for admin to see
        const contactMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
        contactMessages.push({
            id: Date.now(),
            name: name,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toISOString(),
            status: 'new'
        });
        localStorage.setItem('contact_messages', JSON.stringify(contactMessages));
        
    }, 2000);
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    if (currentUser) {
        // Update navigation
        const loginBtn = document.querySelector('.btn-login');
        const registerBtn = document.querySelector('.btn-register');
        
        if (loginBtn && registerBtn) {
            loginBtn.textContent = currentUser.fullName;
            loginBtn.href = '#';
            loginBtn.onclick = showUserMenu;
            
            registerBtn.textContent = 'Logout';
            registerBtn.href = '#';
            registerBtn.onclick = logout;
        }
    }
}

// Show user menu
function showUserMenu() {
    const menu = `
        <div class="user-menu">
            <h3>Welcome, ${currentUser.fullName}!</h3>
            <p>Email: ${currentUser.email}</p>
            <p>Phone: ${currentUser.phone}</p>
            <button onclick="showMyOrders()" class="btn-primary">My Orders</button>
            <button onclick="showMyDonations()" class="btn-secondary">My Donations</button>
        </div>
    `;
    
    alert(menu);
}

// Show user's orders
function showMyOrders() {
    const userOrders = orders.filter(order => order.customerEmail === currentUser.email);
    
    if (userOrders.length === 0) {
        alert('You have no orders yet.');
        return;
    }
    
    let ordersList = 'Your Orders:\n\n';
    userOrders.forEach(order => {
        ordersList += `Order #${order.id}\n`;
        ordersList += `Book: ${order.bookTitle}\n`;
        ordersList += `Type: ${order.orderType === 'self' ? 'For yourself' : 'Helping someone'}\n`;
        ordersList += `Status: ${order.status}\n`;
        ordersList += `Date: ${new Date(order.date).toLocaleDateString()}\n\n`;
    });
    
    alert(ordersList);
}

// Show user's donations
function showMyDonations() {
    const userDonations = donations.filter(donation => donation.donorEmail === currentUser.email);
    
    if (userDonations.length === 0) {
        alert('You have no donations yet.');
        return;
    }
    
    let donationsList = 'Your Donations:\n\n';
    userDonations.forEach(donation => {
        donationsList += `Donation #${donation.id}\n`;
        if (donation.type === 'scholarship') {
            donationsList += `Type: Scholarship Fund\n`;
            donationsList += `Amount: ₹${donation.amount}\n`;
        } else {
            donationsList += `Type: Book Donation\n`;
            donationsList += `Book: ${donation.bookTitle}\n`;
        }
        donationsList += `Date: ${new Date(donation.date).toLocaleDateString()}\n\n`;
    });
    
    alert(donationsList);
}

// Logout user
function logout() {
    currentUser = null;
    localStorage.removeItem('padhoAurBadho_user');
    
    // Reset navigation
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    
    if (loginBtn && registerBtn) {
        loginBtn.textContent = 'Login';
        loginBtn.href = '#login';
        loginBtn.onclick = null;
        
        registerBtn.textContent = 'Register';
        registerBtn.href = '#register';
        registerBtn.onclick = null;
    }
    
    showMessage('Logged out successfully!', 'info');
}

// Update ticker with new messages
function updateTicker() {
    // This function can be used to add new messages to the ticker
    setInterval(() => {
        // Add random messages periodically
        const messages = [
            '🌟 New books added to our collection!',
            '📚 Free book giveaway this weekend!',
            '💝 Support education - donate today!',
            '🚚 Fast delivery across India!'
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        addTickerMessage(randomMessage);
    }, 30000); // Every 30 seconds
}

// Add message to ticker
function addTickerMessage(message) {
    const tickerContent = document.querySelector('.ticker-content');
    if (tickerContent) {
        const newSpan = document.createElement('span');
        newSpan.textContent = message;
        tickerContent.appendChild(newSpan);
        
        // Remove old messages to keep ticker manageable
        if (tickerContent.children.length > 10) {
            tickerContent.removeChild(tickerContent.firstChild);
        }
    }
}

// Show message to user
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at top of body
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Scroll to section smoothly
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Utility function to format date
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Add smooth scrolling for all internal links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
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
});

// Add loading states to buttons
function addLoadingState(button) {
    button.disabled = true;
    button.innerHTML = '<span class="loading"></span> Processing...';
}

function removeLoadingState(button, originalText) {
    button.disabled = false;
    button.innerHTML = originalText;
}

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.book-card, .donate-card, .campaign-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to close modals
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="block"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
    
    // Enter key to submit forms when focused on submit buttons
    if (e.key === 'Enter' && document.activeElement.tagName === 'BUTTON') {
        document.activeElement.click();
    }
});

// Add touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - could be used for navigation
            console.log('Swiped left');
        } else {
            // Swipe right - could be used for navigation
            console.log('Swiped right');
        }
    }
}

// Add accessibility improvements
function improveAccessibility() {
    // Add ARIA labels to interactive elements
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent.trim());
        }
    });
    
    // Add skip links for keyboard navigation
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #667eea;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1001;
    `;
    
    document.body.appendChild(skipLink);
    
    // Add main content landmark
    const mainContent = document.querySelector('.hero');
    if (mainContent) {
        mainContent.id = 'main-content';
        mainContent.setAttribute('role', 'main');
    }
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);

// Add performance monitoring
function monitorPerformance() {
    // Monitor page load time
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        if (loadTime > 3000) {
            console.warn('Page load time is slow. Consider optimizing images and scripts.');
        }
    });
    
    // Monitor scroll performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(function() {
            // Throttle scroll events for better performance
        }, 16); // ~60fps
    });
}

// Initialize performance monitoring
document.addEventListener('DOMContentLoaded', monitorPerformance);
