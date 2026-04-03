# Blog Web Application 📝

A modern, full-stack Blog Web Application built specifically to showcase clean design principles, robust backend architecture, and seamless user experience. 

## Features
- **Modern UI/UX**: Custom CSS utilizing CSS variables, responsive layouts, hover interactive states, flexbox, and CSS Grids. 
- **Authentication**: Secure user login and signup with `bcryptjs` for password hashing and `express-session` backed by MongoDB.
- **Blog Management**: Authenticated users can create, read, update, and delete their own blogs. Authorization rules prevent unauthorized edits.
- **Image Uploads**: Integration with `multer` to handle parsing multi-part form data and locally storing images.

## Technology Stack
- **Backend**: Node.js & Express.js
- **Database**: MongoDB (Mongoose ORM)
- **Frontend**: EJS Templating Engine, Vanilla CSS
- **Authentication**: express-session, connect-mongo, connect-flash

---

## 🚀 Setup Instructions

Follow these step-by-step instructions to get the application running on your local machine.

### Prerequisites
- [Node.js](https://nodejs.org/en/) installed.
- [MongoDB Compass](https://www.mongodb.com/products/compass) (or MongoDB server) installed and running locally on port `27017`.

### Step 1: Install Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

### Step 2: Configure Environment
The file `.env.example` has been provided. 
1. Make sure you have a `.env` file in the root directory.
2. Ensure the variables look like this:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/blog_app
SESSION_SECRET=my_super_secret_blog_session_key
```

### Step 3: Run MongoDB
Ensure your local MongoDB is running. If you are using MongoDB Compass, connect to your local default connection (`mongodb://localhost:27017`). The database `blog_app` will be created automatically.

### Step 4: Start the Server
Start the development server using node:
```bash
node app.js
```
*(Or use `nodemon app.js` if you have nodemon installed globally).*

### Step 5: Access the Application
Open your browser and navigate to:
[http://localhost:3000](http://localhost:3000)

## Folder Structure
- `/models`: Defines Mongoose database schemas (`User.js`, `Blog.js`).
- `/routes`: Express route definitions (`auth.js`, `blogs.js`, `index.js`).
- `/controllers`: Logic logic handlers (simplified into route handlers directly in this project).
- `/middleware`: Reusable middleware components (`auth.js`, `upload.js`).
- `/views`: EJS view templates including partials for header/footer.
- `/public`: Static assets (CSS, Uploaded images).
