# India Tourist Platform - A Comprehensive Tourism Website

A fully functional React-based tourist platform showcasing popular destinations across India with features like destination browsing, booking, user profiles, and more.

## 🌟 Features

### Core Features
- **Destination Browsing**: Explore 12+ curated Indian destinations
- **Search & Filter**: Search by name or filter by category (Beach, Mountain, Historical, Spiritual, Adventure, Wildlife)
- **Destination Details**: Comprehensive information about each destination including:
  - High-quality images
  - Ratings and reviews count
  - Attractions and activities
  - Best time to visit
  - Distance and pricing information

### User Features
- **User Authentication**: Sign up and login system
- **Booking System**: Book destinations with date selection and guest count
- **Booking Management**: View and manage your bookings
- **User Profile**: Personalized user dashboard with booking history

### Content Pages
- **Home Page**: Featured destinations and hero section
- **Destinations Page**: Complete catalog with advanced search
- **Destination Details**: Detailed information and booking interface
- **About Page**: Information about the platform
- **Contact Page**: Contact form and support information

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Footer.tsx           # Footer component
│   ├── DestinationCard.tsx  # Destination preview card
│   └── SearchFilter.tsx     # Search and filter component
├── pages/
│   ├── Home.tsx             # Homepage
│   ├── Destinations.tsx     # Destinations listing page
│   ├── DestinationDetail.tsx# Destination details page
│   ├── Bookings.tsx         # User bookings page
│   ├── Profile.tsx          # User profile page
│   ├── Login.tsx            # Login/Sign-up page
│   ├── About.tsx            # About page
│   └── Contact.tsx          # Contact page
├── context/
│   └── TourismContext.tsx   # Global state management
├── data/
│   └── destinations.ts      # Destination data
├── types/
│   └── index.ts             # TypeScript type definitions
├── App.tsx                  # Main app component
├── App.css                  # App styles
├── index.css                # Global styles (Tailwind)
└── index.tsx                # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd india-tourist-platform
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

**Development Mode:**
```bash
npm start
```

The application will open at `http://localhost:3000`

**Production Build:**
```bash
npm run build
```

**Testing:**
```bash
npm test
```

## 📱 Responsive Design

The platform is fully responsive and works seamlessly on:
- Desktop browsers
- Tablets
- Mobile devices

## 🎨 Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Routing**: React Router v7
- **Styling**: Tailwind CSS 4
- **Icons**: React Icons
- **State Management**: Context API
- **HTTP Client**: Axios (ready for integration)
- **Package Manager**: npm

## 🗺️ Featured Indian Destinations

1. **Taj Mahal** - Uttar Pradesh (Historical)
2. **Kerala Backwaters** - Kerala (Beach)
3. **Varanasi** - Uttar Pradesh (Spiritual)
4. **Jaipur** - Rajasthan (Historical)
5. **Manali** - Himachal Pradesh (Adventure)
6. **Goa** - Goa (Beach)
7. **Khajuraho Temples** - Madhya Pradesh (Historical)
8. **Ranthambore National Park** - Rajasthan (Wildlife)
9. **Shimla** - Himachal Pradesh (Mountain)
10. **Udaipur** - Rajasthan (Historical)
11. **Darjeeling** - West Bengal (Mountain)
12. **Hampi** - Karnataka (Historical)

## 💡 Features Explained

### Search & Filter
- Real-time search across destination names, states, and descriptions
- Category-based filtering for organized browsing
- Combined search and filter functionality

### Booking System
- Select number of guests
- Choose check-in and check-out dates
- Real-time price calculation
- Booking confirmation

### User Management
- Secure login/signup
- Profile dashboard
- Booking history
- User statistics

## 🎯 Future Enhancements

- Payment gateway integration
- Advanced booking calendar
- User reviews and ratings system
- Hotel and accommodation listings
- Guided tour packages
- Weather information
- Travel tips and blog section
- Multi-language support

## 📞 Contact & Support

For support, contact:
- Email: support@indiatour.com
- Phone: +91 (800) TOUR-INDIA

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Images sourced from Unsplash
- Icon library: React Icons
- UI Framework: Tailwind CSS
- State management inspired by best React practices

---

**Happy Traveling! 🇮🇳✈️**

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
