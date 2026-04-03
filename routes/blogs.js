import express from 'express';
const router = express.Router();
import Blog from '../models/Blog.js';
import upload from '../middleware/multer.js';

const ensureAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    req.flash('error_msg', 'Please log in to view that resource');
    res.redirect('/auth/login');
};

const isAuthor = async (req, res, next) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            req.flash('error_msg', 'Blog not found');
            return res.redirect('/');
        }
        if (blog.author.toString() !== req.session.userId) {
            req.flash('error_msg', 'You are not authorized to perform this action');
            return res.redirect(`/blogs/${req.params.id}`);
        }
        next();
    } catch (error) {
        console.error(error);
        res.redirect('/');
    }
};


router.get('/new', ensureAuthenticated, (req, res) => {
    res.render('blogs/new', { title: 'Create Blog' });
});

router.post('/', ensureAuthenticated, upload.single('image'), async (req, res) => {
    try {
        const { title, content } = req.body;
        let errors = [];

        if (!title || !content) {
            errors.push('Please enter a title and content');
        }

        if (errors.length > 0) {
            return res.render('blogs/new', {
                title: 'Create Blog',
                errors,
                blogData: { title, content }
            });
        }

        const newBlog = {
            title,
            content,
            author: req.session.userId,
            image: req.file ? req.file.filename : 'no-photo.jpg'
        };

        await Blog.create(newBlog);
        req.flash('success_msg', 'Blog created successfully');
        res.redirect('/');
    } catch (error) {
        console.error(error);
        req.flash('error_msg', 'Server error while creating blog');
        res.redirect('/blogs/new');
    }
});


router.get('/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('author', 'name');
        if (!blog) {
            req.flash('error_msg', 'Blog not found');
            return res.redirect('/');
        }
        res.render('blogs/show', {
            title: blog.title,
            blog
        });
    } catch (error) {
        console.error(error);
        res.redirect('/');
    }
});

router.get('/:id/edit', ensureAuthenticated, isAuthor, async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        res.render('blogs/edit', {
            title: 'Edit Blog',
            blog
        });
    } catch (error) {
        console.error(error);
        res.redirect('/');
    }
});

router.post('/:id/edit', ensureAuthenticated, isAuthor, upload.single('image'), async (req, res) => {
    try {
        let blog = await Blog.findById(req.params.id);

        const { title, content } = req.body;
        
        let updateData = { title, content };

        if (req.file) {
            updateData.image = req.file.filename;
        }

        blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true
        });

        req.flash('success_msg', 'Blog updated successfully');
        res.redirect(`/blogs/${req.params.id}`);
    } catch (error) {
        console.error(error);
        req.flash('error_msg', 'There was an error updating the blog');
        res.redirect(`/blogs/${req.params.id}/edit`);
    }
});


router.post('/:id/delete', ensureAuthenticated, isAuthor, async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        req.flash('success_msg', 'Blog removed successfully');
        res.redirect('/');
    } catch (error) {
        console.error(error);
        req.flash('error_msg', 'Error deleting blog');
        res.redirect('/');
    }
});

export default router;
