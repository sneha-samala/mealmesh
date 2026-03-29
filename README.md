# MealMeah

MealMeah is a production-style food delivery web application built with Vite, React, TypeScript, and Tailwind CSS.

It is designed as a complete frontend concept for a modern food ordering platform and includes the core screens and modules expected in a real-world delivery app.

## Features

- User authentication UI
  - Sign up
  - Sign in
  - Mobile number login
  - Gmail login
- Restaurant listings
- Menu browsing
- Cart management
- Order placement flow
- Delivery options
  - Priority delivery
  - Scheduled delivery
  - Self pickup
- Payment integration UI
  - Stripe-style flow
  - PayPal option
  - Cash on delivery
- Google Maps-style location and address section
- Live order tracking timeline
- Advertisements and promotional offers
- Privacy Policy section
- Terms & Conditions section
- Permissions section
  - Camera
  - Location
  - Microphone
- Multi-device support presentation
  - Android
  - iOS
  - Web
  - Desktop
- Custom icon ready branding

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Project Structure

```bash
src/
  App.tsx        # Main MealMeah application UI
  main.tsx       # React entry point
  index.css      # Global styles and Tailwind import

public/
  favicon.svg    # MealMeah app icon
Getting Started
Install dependencies:

npm install
Start development server:

npm run dev
Build for production:

npm run build
Preview production build:

npm run preview
Notes
This project currently provides a polished frontend prototype and interaction demo.
Authentication, payment gateway APIs, Google Maps APIs, and live tracking are represented in production-like UI form and can be connected to real backend services.
You can replace the current favicon with your own MealMeah icon by updating:
public/favicon.svg
Suggested Backend Integrations
To make MealMeah fully production-ready, you can connect it to:

Firebase Auth or Auth0 for sign in and sign up
Stripe / Razorpay / PayPal for payments
Google Maps JavaScript API and Places API for address search and map rendering
WebSockets or Firebase Realtime Database for live order tracking
Node.js, Express, and PostgreSQL or MongoDB for restaurant, menu, cart, and order data
Legal and Permissions Coverage
MealMeah includes UI sections for:

Privacy Policy
Terms & Conditions
Camera permission
Location permission
Microphone permission
Cross-platform usage across Android, iOS, web, and desktop
Branding
The app is prepared for custom branding, including:

App name: MealMeah
Custom favicon support
Space for your own icon and brand assets
License
This project is provided as a frontend application prototype for design and development use.
