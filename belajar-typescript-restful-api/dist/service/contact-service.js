"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactService = void 0;
const contact_model_1 = require("../model/contact-model");
const contact_validation_1 = require("../validation/contact-validation");
const validation_1 = require("../validation/validation");
const database_1 = require("../application/database");
const response_error_1 = require("../error/response-error");
class ContactService {
    static async create(user, request) {
        const createRequest = validation_1.Validation.validate(contact_validation_1.ContactValidation.CREATE, request);
        const contact = await database_1.prismaClient.contact.create({
            data: {
                ...createRequest,
                username: user.username,
            },
        });
        return (0, contact_model_1.toContactResponse)(contact);
    }
    static async checkContactMustExist(username, id) {
        const contact = await database_1.prismaClient.contact.findUnique({
            where: {
                id,
                username
            },
        });
        if (!contact) {
            throw new response_error_1.ResponseError(404, "Contact not found");
        }
        return contact;
    }
    static async get(user, id) {
        const contact = await this.checkContactMustExist(user.username, id);
        return (0, contact_model_1.toContactResponse)(contact);
    }
    static async update(user, request) {
        const updateRequest = validation_1.Validation.validate(contact_validation_1.ContactValidation.UPDATE, request);
        await this.checkContactMustExist(user.username, updateRequest.id);
        const contact = await database_1.prismaClient.contact.update({
            where: {
                id: updateRequest.id,
                username: user.username
            },
            data: updateRequest,
        });
        return (0, contact_model_1.toContactResponse)(contact);
    }
    static async remove(user, id) {
        await this.checkContactMustExist(user.username, id);
        const contact = await database_1.prismaClient.contact.delete({
            where: {
                id,
                username: user.username
            },
        });
        return (0, contact_model_1.toContactResponse)(contact);
    }
    static async search(user, request) {
        const searchRequest = validation_1.Validation.validate(contact_validation_1.ContactValidation.SEARCH, request);
        const skip = (searchRequest.page - 1) * searchRequest.size;
        const filters = [];
        // check if name exist
        if (searchRequest.name) {
            filters.push({
                OR: [
                    { first_name: { contains: searchRequest.name } },
                    { last_name: { contains: searchRequest.name } },
                ]
            });
        }
        // check if email exist
        if (searchRequest.email) {
            filters.push({
                email: { contains: searchRequest.email }
            });
        }
        // check if phone exist
        if (searchRequest.phone) {
            filters.push({
                phone: { contains: searchRequest.phone }
            });
        }
        const contacts = await database_1.prismaClient.contact.findMany({
            where: {
                username: user.username,
                AND: filters
            },
            take: searchRequest.size,
            skip: skip,
        });
        const total = await database_1.prismaClient.contact.count({
            where: {
                username: user.username,
                AND: filters
            },
        });
        return {
            data: contacts.map(contact_model_1.toContactResponse),
            paging: {
                current_page: searchRequest.page,
                total_page: Math.ceil(total / searchRequest.size),
                size: searchRequest.size,
            }
        };
    }
}
exports.ContactService = ContactService;
