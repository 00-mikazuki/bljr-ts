"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactValidation = void 0;
const zod_1 = require("zod");
class ContactValidation {
    static CREATE = zod_1.z.object({
        first_name: zod_1.z.string().min(1).max(100),
        last_name: zod_1.z.string().max(100).optional(),
        email: zod_1.z.email().max(100).optional(),
        phone: zod_1.z.string().max(20).optional(),
    });
    static UPDATE = zod_1.z.object({
        id: zod_1.z.number().min(1),
        first_name: zod_1.z.string().min(1).max(100).optional(),
        last_name: zod_1.z.string().max(100).optional(),
        email: zod_1.z.email().max(100).optional(),
        phone: zod_1.z.string().max(20).optional(),
    }).refine((data) => {
        return data.first_name !== undefined ||
            data.last_name !== undefined ||
            data.email !== undefined ||
            data.phone !== undefined;
    }, { message: "At least one field must be provided to update" });
    static SEARCH = zod_1.z.object({
        name: zod_1.z.string().min(1).optional(),
        email: zod_1.z.string().min(1).optional(),
        phone: zod_1.z.string().min(1).optional(),
        page: zod_1.z.number().min(1).positive(),
        size: zod_1.z.number().min(1).max(100).positive(),
    });
}
exports.ContactValidation = ContactValidation;
