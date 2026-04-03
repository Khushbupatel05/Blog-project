import express from 'express';
import Blog from '../models/Blog.js';
const router = express.Router();

// @desc    Home/Landing page
// @route   GET /
router.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find().limit(3).populate('author', 'name').sort({ createdAt: -1 });
        res.render('home', {
            title: 'Modern Blog - Home',
            blogs
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
});



export default router;
