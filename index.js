import 'dotenv/config.js';

import express from 'express';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
import connectMongo from 'connect-mongo';
const MongoStore = connectMongo.default || connectMongo;
import flash from 'connect-flash';
import connectDB from './config/db.js';
import fs from 'fs';

// Routes
import indexRoute from './routes/index.js';
import authRoute from './routes/auth.js';
import blogRoute from './routes/blogs.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize app
const app = express();

// Connect to database
connectDB();

// Body parser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Set EJS
app.set('view engine', 'ejs');

// Static folder
app.use(express.static(path.join(__dirname, 'public')));

// Ensure upload dir exists
const dir = './public/uploads';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

// Sessions
app.use(session({
    secret: process.env.SESSION_SECRET || 'keyboard cat',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog_app' }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// Connect flash
app.use(flash());

// Global variables middleware
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.isAuthenticated = !!req.session.userId;
    res.locals.currentUser = { id: req.session.userId, name: req.session.userName };
    next();
});

// Routes
app.use('/', indexRoute);
app.use('/auth', authRoute);
app.use('/blogs', blogRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));
