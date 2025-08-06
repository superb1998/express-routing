# Express Routing Web Application

A Node.js web application built with Express that demonstrates routing, middleware, and time-based access control.

## Features

- **Three main pages**: Home, Our Services, Contact Us
- **Navigation bar** with active page highlighting
- **Time-based access control**: Only available during working hours (Monday-Friday, 9 AM - 5 PM)
- **Custom middleware** to verify request time
- **Responsive design** with modern CSS styling
- **EJS templating** for dynamic content
- **404 error handling**

## Project Structure

```
expressRouting/
├── app.js              # Main Express application
├── package.json        # Project dependencies
├── public/
│   └── style.css      # CSS styling
└── views/
    ├── home.ejs       # Home page template
    ├── services.ejs   # Services page template
    ├── contact.ejs    # Contact page template
    ├── closed.ejs     # Closed hours page
    └── 404.ejs        # 404 error page
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the application:
   ```bash
   npm start
   ```

   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## How It Works

### Time-Based Access Control

The application uses a custom middleware function `checkWorkingHours` that:

1. Gets the current date and time
2. Checks if it's a weekday (Monday-Friday)
3. Checks if the current hour is between 9 AM and 5 PM
4. If both conditions are met, allows access to the website
5. Otherwise, displays a "closed" page with current time information

### Routes

- `/` - Home page
- `/services` - Our Services page
- `/contact` - Contact Us page
- `*` - 404 error page for any other routes

### Middleware

The `checkWorkingHours` middleware is applied globally to all routes, ensuring the time restriction applies to the entire application.

## Testing the Time Restriction

To test the time-based access control:

1. **During working hours** (Monday-Friday, 9 AM - 5 PM): You'll see the normal website
2. **Outside working hours**: You'll see the "closed" page with current time information

To simulate different times for testing, you can temporarily modify the time checking logic in `app.js`.

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **EJS** - Template engine
- **CSS3** - Styling with modern features
- **HTML5** - Markup

## Customization

You can easily customize:

- **Working hours**: Modify the time checking logic in the `checkWorkingHours` middleware
- **Content**: Edit the EJS templates in the `views/` folder
- **Styling**: Modify the CSS in `public/style.css`
- **Routes**: Add new routes in `app.js`
