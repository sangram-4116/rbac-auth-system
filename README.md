# Role-Based Access Control (RBAC) & Authorization

A full-stack Node.js and Express authentication system implementing JWT verification, role-based authorization middleware (`admin` vs. `user`), protected administrative routes, and conditional frontend rendering.

## Project Structure
```text
rbac-auth-system/
├── middleware/
│   └── authMiddleware.js
├── models/
│   └── User.js
├── public/
│   └── index.html
├── routes/
│   ├── adminRoutes.js
│   └── authRoutes.js
├── .gitignore
├── package.json
├── README.md
└── server.js
