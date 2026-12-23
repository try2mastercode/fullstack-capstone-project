const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const connectToDatabase = require('../models/db');
const logger = require('../logger');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

const createToken = (id) => jwt.sign({ user: { id } }, JWT_SECRET, { expiresIn: '2h' });

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        logger.error('Validation failed');
        return res.status(400).json({ error: errors.array()[0].msg });
    }
    next();
};

// Verifies the "Authorization: Bearer <token>" header
const requireAuth = (req, res, next) => {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    try {
        req.userId = jwt.verify(token, JWT_SECRET).user.id;
        next();
    } catch (e) {
        res.status(401).json({ error: 'Please log in again' });
    }
};

router.post('/register', [
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password needs at least 6 characters'),
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
], validate, async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const users = db.collection('users');
        const { email, password, firstName, lastName } = req.body;

        if (await users.findOne({ email })) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const hash = await bcryptjs.hash(password, await bcryptjs.genSalt(10));
        const newUser = await users.insertOne({
            email, firstName, lastName, password: hash, createdAt: new Date(),
        });

        logger.info('User registered successfully');
        res.status(201).json({ authtoken: createToken(newUser.insertedId.toString()), email, userName: firstName });
    } catch (e) {
        next(e);
    }
});

router.post('/login', [
    body('email').isEmail().withMessage('Enter a valid email'),
    body('password').isString().notEmpty().withMessage('Password is required'),
], validate, async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ email: req.body.email });

        if (!user || !(await bcryptjs.compare(req.body.password, user.password))) {
            logger.error('Login failed');
            return res.status(401).json({ error: 'Wrong email or password' });
        }

        logger.info('User logged in successfully');
        res.json({ authtoken: createToken(user._id.toString()), userName: user.firstName, userEmail: user.email });
    } catch (e) {
        next(e);
    }
});

router.put('/update', requireAuth, [
    body('name').trim().notEmpty().withMessage('Name is required'),
], validate, async (req, res, next) => {
    try {
        const email = req.headers.email;
        if (!email) {
            return res.status(400).json({ error: 'Email not found in the request headers' });
        }

        const db = await connectToDatabase();
        const users = db.collection('users');
        const user = await users.findOne({ email });

        // a user can only edit their own profile
        if (!user || user._id.toString() !== req.userId) {
            return res.status(403).json({ error: 'Not allowed' });
        }

        await users.updateOne({ _id: user._id }, { $set: { firstName: req.body.name, updatedAt: new Date() } });

        logger.info('User updated successfully');
        res.json({ authtoken: createToken(req.userId) });
    } catch (e) {
        next(e);
    }
});

module.exports = router;
