import express from 'express';
const router = express.Router();
import User from '../models/User.js';


const forwardAuthenticated = (req, res, next) => {
    if (!req.session.userId) {
        return next();
    }
    res.redirect('/');
};

const ensureAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    req.flash('error_msg', 'Please log in to view that resource');
    res.redirect('/auth/login');
};


router.get('/login', forwardAuthenticated, (req, res) => {
    res.render('auth/login', { title: 'Login' });
});


router.get('/signup', forwardAuthenticated, (req, res) => {
    res.render('auth/signup', { title: 'Sign Up' });
});


router.post('/signup', forwardAuthenticated, async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        let errors = [];
        if (!name || !email || !password) {
            errors.push('Please fill in all fields');
        }
        if (password && password.length < 6) {
            errors.push('Password must be at least 6 characters');
        }
        if (errors.length > 0) {
            return res.render('auth/signup', {
                title: 'Sign Up',
                errors,
                name,
                email
            });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            req.flash('error_msg', 'Email is already registered');
            return res.redirect('/auth/signup');
        }

        const user = await User.create({ name, email, password });
        req.flash('success_msg', 'You are now registered and can log in');
        res.redirect('/auth/login');
    } catch (error) {
        console.error(error);
        req.flash('error_msg', 'An error occurred during registration.');
        res.redirect('/auth/signup');
    }
});


router.post('/login', forwardAuthenticated, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            req.flash('error_msg', 'Please provide email and password');
            return res.redirect('/auth/login');
        }

        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await user.matchPassword(password))) {
            req.flash('error_msg', 'Invalid credentials');
            return res.redirect('/auth/login');
        }

        req.session.userId = user._id;
        req.session.userName = user.name;
        req.isAuthenticated = true; 
        
        req.flash('success_msg', 'You are logged in');
        res.redirect('/');
    } catch (error) {
        console.error(error);
        req.flash('error_msg', 'Server error during login.');
        res.redirect('/auth/login');
    }
});


router.get('/logout', ensureAuthenticated, (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error(err);
            return res.redirect('/');
        }
        res.clearCookie('connect.sid');
        res.redirect('/auth/login');
    });
});

export default router;
