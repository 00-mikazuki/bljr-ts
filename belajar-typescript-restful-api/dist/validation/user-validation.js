"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
class UserValidation {
    static REGISTER = zod_1.z.object({
        username: zod_1.z.string().min(1).max(100),
        name: zod_1.z.string().min(1).max(100),
        password: zod_1.z.string().min(1).max(100),
    });
    static LOGIN = zod_1.z.object({
        username: zod_1.z.string().min(1).max(100),
        password: zod_1.z.string().min(1).max(100),
    });
    static UPDATE = zod_1.z.object({
        name: zod_1.z.string().min(1).max(100).optional(),
        password: zod_1.z.string().min(1).max(100).optional(),
    }).refine((data) => data.name !== undefined || data.password !== undefined, {
        message: "At least one of 'name' or 'password' must be provided",
    });
}
exports.UserValidation = UserValidation;
