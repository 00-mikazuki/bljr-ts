"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const database_1 = require("../application/database");
const authMiddleware = async (req, res, next) => {
    const token = req.get('X-API-TOKEN');
    if (token) {
        const user = await database_1.prismaClient.user.findFirst({
            where: {
                token: token
            }
        });
        if (user) {
            req.user = user;
            next();
            return;
        }
    }
    res.status(401).json({ errors: 'Unauthorized' }).end();
};
exports.authMiddleware = authMiddleware;
