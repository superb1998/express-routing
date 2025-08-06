const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
const checkWorkingHours = (req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours();
    
    // Check if it's Monday to Friday (1-5) and between 9 AM and 5 PM (17)
    const isWorkingDay = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;
    
    if (isWorkingDay && isWorkingHour) {
        next(); // Continue to the next middleware/route
    } else {
        res.render('closed', {
            title: 'Service Unavailable',
            currentTime: now.toLocaleString(),
            day: now.toLocaleDateString('en-US', { weekday: 'long' }),
            hour: hour
        });
    }
};

// Apply the middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get('/', (req, res) => {
    res.render('home', { 
        title: 'Home',
        currentPage: 'home'
    });
});

app.get('/services', (req, res) => {
    res.render('services', { 
        title: 'Our Services',
        currentPage: 'services'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact Us',
        currentPage: 'contact'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', { 
        title: '404 - Page Not Found',
        currentPage: ''
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Available during working hours: Monday-Friday, 9 AM - 5 PM');
});
