
# Full Amazon Clone

This project is a shopping website that looks like Amazon website


##login seed credentials

id:admin@gmail.com
password:admin@123

#live link
https://amazon-clone2-phi.vercel.app/


## ✅ What You Can Do

- Browse products with categories, filters, and search
- View product details (sizes, colors, images, reviews)
- Add items to cart and complete checkout flow
- Place orders and view orders in the profile section
- Manage shipping addresses
- Admin dashboard to manage products/categories





## 🖥️ Technologies

 - [Next.js](https://nextjs.org/)
 - [React](https://react.dev/)
 - [Redux Toolkit](https://redux-toolkit.js.org/)
 - [Tailwind CSS](https://tailwindcss.com/)
 - [Cloudinary](https://cloudinary.com/)

 - [Prisma + PostgreSQL](https://www.prisma.io/)
 


## 🚀 Features

- Home Page with Swiper
- Product Page includes Sizes, Colors...
- Add Comment with images For Product
- Cart Page
- Checkout Page with Coupon section
- Order Page with Payment
- Profile page (address, list orders, reset password,...)
- Login/Signup User Account

- Search Page
- Browse Page (Filter By Category, Size, Color, ...)
- Admin Dashboard (add prodcut, category, sub category,...)
- New Features... (coming soon)

## ▶️ Getting Started (Local)

```bash
npm install
npm run dev
```

Open:
- http://localhost:3000

If you face Next.js cache issues, use:

```bash
npm run dev:clean
```

## 🔐 Environment Variables

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `JWT_SECRET`
- OAuth (Google/Github) if you want social login
- `RESEND_API_KEY` + `RESEND_FROM_EMAIL` if you want order confirmation emails


## 📦 Scripts

```bash
npm run dev        # start dev server
npm run build      # production build
npm run start      # start production server
npm run dev:clean  # clean Next cache and start dev
```

## 🗂️ Project Structure (High Level)

- `pages/` Next.js routes (UI + API routes)
- `components/` UI components
- `redux/` Redux Toolkit store + slices
- `prisma/` Prisma schema + migrations (PostgreSQL)
- `public/` static assets


 




    


