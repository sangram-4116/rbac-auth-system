const bcrypt = require('bcryptjs');

const users = [];
let nextId = 1;

// Seed default Admin and User testing accounts
(async () => {
    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const userPassword = await bcrypt.hash('User@123', 10);

    users.push(
        { id: nextId++, name: 'Default Admin', email: 'admin@example.com', password: adminPassword, role: 'admin' },
        { id: nextId++, name: 'Default User', email: 'user@example.com', password: userPassword, role: 'user' }
    );
})();

class User {
    static findAll() {
        return users.map(({ password, ...safeUser }) => safeUser);
    }

    static findByEmail(email) {
        return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    }

    static findById(id) {
        return users.find((u) => u.id === id);
    }

    static async create({ name, email, password, role }) {
        const validRoles = ['user', 'admin'];
        const assignedRole = validRoles.includes(role) ? role : 'user';
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: nextId++,
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: assignedRole
        };

        users.push(newUser);
        const { password: _, ...safeUser } = newUser;
        return safeUser;
    }

    static deleteById(id) {
        const index = users.findIndex((u) => u.id === id);
        if (index === -1) return false;
        users.splice(index, 1);
        return true;
    }
}

module.exports = User;
