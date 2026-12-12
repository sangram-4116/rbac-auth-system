const express = require('express');
const User = require('../models/User');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Protect all routes in this router: must be authenticated AND have 'admin' role
router.use(authenticateToken, authorizeRoles('admin'));

// GET /api/admin/users — View all registered users
router.get('/users', (req, res) => {
    res.status(200).json({
        message: 'Admin access granted: Full user directory retrieved.',
        users: User.findAll()
    });
});

// DELETE /api/admin/users/:id — Delete a user account
router.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (id === req.user.id) {
        return res.status(400).json({ error: 'Admins cannot delete their own active account.' });
    }

    const deleted = User.deleteById(id);
    if (!deleted) {
        return res.status(404).json({ error: 'User not found.' });
    }

    res.status(200).json({ message: `User #${id} deleted by admin.` });
});

module.exports = router;
