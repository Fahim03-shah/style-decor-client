# StyleDecor – Smart Home & Ceremony Decoration Booking System

**Live site:** `https://your-site.web.app` _(replace after deployment)_
**Server repo:** `https://github.com/<your-username>/style-decor-server`

## Purpose
StyleDecor is an appointment and project management system for a local decoration company that offers in-studio consultations and on-site decoration for homes and ceremonies. Clients browse packages, check decorator availability, pick a date and time slot, choose a service mode, pay online and follow their project's status live. Admins manage services, decorators, bookings and revenue. Decorators manage their assigned projects step by step.

## Key Features
- **Role-based dashboards** for User, Admin and Decorator, with protected routes and Firebase JWT verification on the server
- **Authentication:** email/password and Google login, profile image upload to imgBB; sessions persist on reload
- **Services page:** card grid with search by name, filter by service type and budget range (min–max), sorting and pagination
- **Service details & booking:** a "Book Now" modal pre-filled with the user's name and email; date, time slot (live availability), mode (on-site / consultation), location, quantity and notes
- **Stripe payments (BDT)** with a payment page, success verification, stored transactions and printable receipts
- **On-site workflow:** Assigned → Planning Phase → Materials Prepared → On the Way to Venue → Setup in Progress → Completed, shown to the client as a progress stepper
- **Admin:** services & packages CRUD, decorator CRUD, make a user a decorator, approve/disable decorator accounts, check payment status, assign decorators to paid bookings (with clash detection), revenue monitoring, service demand histogram and category / status charts
- **Decorator:** assigned projects, today's schedule timeline, step-by-step status updates, earnings summary and payment history
- **User:** profile, my bookings (sort by date/status, update, cancel), payment history
- **Home page:** Framer Motion animated hero with a "Book Decoration Service" CTA, dynamic services grid, top decorators with ratings and specialties, a React Leaflet coverage map, how it works, testimonials
- **Coverage map page** with district/area search and fly-to
- **UX:** custom DaisyUI theme, skeleton loaders, spinners for every async action, toast notifications, SweetAlert confirmations, global loading and error pages, fully responsive

## NPM Packages
| Package | Use |
|---|---|
| react, react-dom | UI library |
| react-router | Routing, private and role routes |
| @tanstack/react-query | Server state, caching, pagination |
| axios | HTTP client with a secure interceptor (JWT) |
| firebase | Authentication |
| tailwindcss, @tailwindcss/vite | Styling |
| daisyui | Component library and theme |
| framer-motion | Hero and scroll animations |
| leaflet, react-leaflet | Service coverage map |
| recharts | Admin analytics and decorator earnings charts |
| react-hook-form | Forms and validation |
| react-hot-toast | Success and error toasts |
| sweetalert2 | Confirmation dialogs |
| react-icons | Icons |
| vite, @vitejs/plugin-react, eslint | Tooling |

## Run Locally
```bash
npm install
cp .env.example .env   # fill in Firebase, imgBB and API URL
npm run dev
```

## Environment Variables
All Firebase config values, the imgBB key and the API URL are read from `.env` (`VITE_*`), which is git-ignored.

## Deployment Checklist
- `public/_redirects` (Netlify), `vercel.json` and `firebase.json` rewrite every route to `index.html`, so reloading any route works
- Add the live domain to **Firebase → Authentication → Settings → Authorized domains**
- Add the live client URL to the server's `CLIENT_URLS` to avoid CORS errors
