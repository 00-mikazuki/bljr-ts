"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressValidation = void 0;
const zod_1 = __importDefault(require("zod"));
class AddressValidation {
    static CREATE = zod_1.default.object({
        contact_id: zod_1.default.number().int().positive(),
        street: zod_1.default.string().min(1).max(255).optional().nullable(),
        city: zod_1.default.string().min(1).max(100).optional().nullable(),
        province: zod_1.default.string().min(1).max(100).optional().nullable(),
        country: zod_1.default.string().min(1).max(100),
        postal_code: zod_1.default.string().min(1).max(10)
    });
    static GET = zod_1.default.object({
        contact_id: zod_1.default.number().int().positive(),
        id: zod_1.default.number().int().positive()
    });
    static UPDATE = zod_1.default.object({
        id: zod_1.default.number().positive(),
        contact_id: zod_1.default.number().positive(),
        street: zod_1.default.string().min(1).max(255).optional().nullable(),
        city: zod_1.default.string().min(1).max(100).optional().nullable(),
        province: zod_1.default.string().min(1).max(100).optional().nullable(),
        country: zod_1.default.string().min(1).max(100),
        postal_code: zod_1.default.string().min(1).max(10)
    });
    static REMOVE = zod_1.default.object({
        contact_id: zod_1.default.number().int().positive(),
        id: zod_1.default.number().int().positive()
    });
}
exports.AddressValidation = AddressValidation;
