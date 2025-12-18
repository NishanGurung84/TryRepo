// ========== DUMMY CAR DATA ==========
const dummyCarData = [
    {
        _id: 1,
        name: "Tesla Model S",
        image: "assets/car1.jpg",
        price: 150,
        category: "Luxury",
        description: "Premium electric sedan with autopilot"
    },
    {
        _id: 2,
        name: "BMW X5",
        image: "assets/car2.jpg",
        price: 120,
        category: "SUV",
        description: "Spacious luxury SUV for families"
    },
    {
        _id: 3,
        name: "Mercedes-Benz C-Class",
        image: "assets/car3.jpg",
        price: 130,
        category: "Luxury",
        description: "Elegant and powerful luxury sedan"
    },
    {
        _id: 4,
        name: "Audi A6",
        image: "assets/car4.jpg",
        price: 140,
        category: "Luxury",
        description: "Sophisticated design with advanced tech"
    },
    {
        _id: 5,
        name: "Range Rover Sport",
        image: "assets/car5.jpg",
        price: 180,
        category: "SUV",
        description: "Ultimate luxury off-road vehicle"
    },
    {
        _id: 6,
        name: "Porsche 911",
        image: "assets/car6.jpg",
        price: 200,
        category: "Sports",
        description: "Iconic sports car with thrilling performance"
    }
];

// ========== MOBILE MENU TOGGLE ==========
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = document.getElementById('menuIcon');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');

            // Toggle menu icon
            if (navLinks.classList.contains('active')) {
                menuIcon.src = 'assets/close_icon.png';
            } else {
                menuIcon.src = 'assets/menu_icon.png';
            }
        });
    }

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 640) {
                navLinks.classList.remove('active');
                menuIcon.src = 'assets/menu_icon.png';
            }
        });
    });

    // Load featured cars
    loadFeaturedCars();

    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Set minimum date for pickup
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('pickup-date').setAttribute('min', today);
    document.getElementById('return-date').setAttribute('min', today);

    // Handle form submission
    const heroForm = document.querySelector('.hero-form');
    if (heroForm) {
        heroForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const pickupLocation = document.getElementById('pickup-location').value;
            const pickupDate = document.getElementById('pickup-date').value;
            const returnDate = document.getElementById('return-date').value;

            if (!pickupLocation || !pickupDate || !returnDate) {
                alert('Please fill in all fields');
                return;
            }

            // Check if return date is after pickup date
            if (new Date(returnDate) <= new Date(pickupDate)) {
                alert('Return date must be after pickup date');
                return;
            }

            // Redirect to cars page with search parameters
            window.location.href = `cars.jsp?location=${pickupLocation}&pickup=${pickupDate}&return=${returnDate}`;
        });
    }
});

// ========== LOAD FEATURED CARS ==========
function loadFeaturedCars() {
    const carGrid = document.getElementById('carGrid');

    if (!carGrid) return;

    // Load first 6 cars
    const featuredCars = dummyCarData.slice(0, 6);

    featuredCars.forEach(car => {
        const carCard = createCarCard(car);
        carGrid.appendChild(carCard);
    });
}

// ========== CREATE CAR CARD ==========
function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.onclick = () => {
        window.location.href = `car-details.jsp?id=${car._id}`;
    };

    card.innerHTML = `
        <img src="${car.image}" alt="${car.name}" onerror="this.src='assets/placeholder-car.jpg'">
        <div class="car-info">
            <h3>${car.name}</h3>
            <p>${car.description}</p>
            <div class="car-price">$${car.price}/day</div>
        </div>
    `;

    return card;
}

// ========== SHOW LOGIN MODAL ==========
function showLogin() {
    // You can implement a modal here or redirect to login page
    alert('Login functionality to be implemented!');
    // For now, redirect to login page
    // window.location.href = 'login.jsp';
}

// ========== SMOOTH SCROLL TO TOP ==========
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========== HANDLE WINDOW RESIZE ==========
window.addEventListener('resize', function() {
    const navLinks = document.getElementById('navLinks');
    const menuIcon = document.getElementById('menuIcon');

    if (window.innerWidth > 640 && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuIcon.src = 'assets/menu_icon.png';
    }
});