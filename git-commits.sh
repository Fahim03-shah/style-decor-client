#!/usr/bin/env bash
# Creates the client history as small, meaningful commits.
# Run once inside this folder after setting your git name/email:
#   bash git-commits.sh
set -e
[ -d .git ] || git init -b main
c() { msg="$1"; shift; git add -- "$@"; git commit -q -m "$msg" && echo "✔ $msg"; }
S=src

c "chore: scaffold vite react project" package.json vite.config.js index.html eslint.config.js .gitignore public/favicon.svg
c "chore: add env example and SPA rewrite configs" .env.example public/_redirects vercel.json firebase.json
c "style: add tailwind + custom daisyUI StyleDecor theme" $S/index.css
c "feat: configure firebase and auth provider" $S/firebase $S/contexts $S/api
c "feat: add auth, secure axios, role and debounce hooks" $S/hooks
c "feat: add formatting helpers, constants and imgBB upload" $S/utils
c "feat: add shared UI (logo, spinner, skeletons, badges, pagination)" $S/components/shared/Logo.jsx $S/components/shared/LoadingSpinner.jsx $S/components/shared/Skeletons.jsx $S/components/shared/SectionTitle.jsx $S/components/shared/Pagination.jsx $S/components/shared/EmptyState.jsx $S/components/shared/StatusBadge.jsx $S/components/shared/Rating.jsx $S/components/shared/ScrollToTop.jsx
c "feat: build responsive navbar with profile dropdown and footer" $S/components/shared/Navbar.jsx $S/components/shared/Footer.jsx
c "feat: add root and role-based dashboard layouts" $S/layouts
c "feat: add service and decorator cards" $S/components/cards
c "feat: add React Leaflet coverage map with service areas" $S/data $S/components/map
c "feat: animated hero and dynamic home sections" $S/pages/Home
c "feat: services page with search, filters, sort and pagination" $S/pages/Services
c "feat: service details with booking modal and slot availability" $S/pages/ServiceDetails $S/components/booking
c "feat: login and register with Google and imgBB photo upload" $S/pages/Auth
c "feat: coverage, decorators, about, contact and error pages" $S/pages/Coverage.jsx $S/pages/Decorators.jsx $S/pages/About.jsx $S/pages/Contact.jsx $S/pages/ErrorPage.jsx
c "feat: Stripe payment page and payment success verification" $S/pages/Payment
c "feat: dashboard overview, profile and shared dashboard widgets" $S/components/dashboard $S/pages/Dashboard/DashboardHome.jsx $S/pages/Dashboard/Profile.jsx
c "feat: user bookings (update/cancel/track) and payment receipts" $S/pages/Dashboard/User
c "feat: admin bookings management with decorator assignment" $S/pages/Dashboard/Admin/ManageBookings.jsx $S/pages/Dashboard/Admin/AssignDecoratorModal.jsx
c "feat: admin services & packages CRUD" $S/pages/Dashboard/Admin/ManageServices.jsx $S/pages/Dashboard/Admin/ServiceFormModal.jsx
c "feat: admin decorator CRUD, approval and user role management" $S/pages/Dashboard/Admin/ManageDecorators.jsx $S/pages/Dashboard/Admin/DecoratorFormModal.jsx $S/pages/Dashboard/Admin/ManageUsers.jsx
c "feat: revenue monitoring and service demand analytics charts" $S/pages/Dashboard/Admin/Analytics.jsx
c "feat: decorator projects, today's schedule and earnings" $S/pages/Dashboard/Decorator
c "feat: add router with private, admin and decorator routes" $S/routes $S/main.jsx
c "docs: add README with features and packages" README.md
git add -A && git commit -q -m "chore: add commit helper script" && echo "✔ done"
git log --oneline | wc -l
