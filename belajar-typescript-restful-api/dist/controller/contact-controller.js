"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactController = void 0;
const contact_service_1 = require("../service/contact-service");
class ContactController {
    static async create(req, res, next) {
        try {
            const request = req.body;
            const response = await contact_service_1.ContactService.create(req.user, request);
            res.status(201).json({
                data: response,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async get(req, res, next) {
        try {
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId)) {
                throw new Error('Contact ID must be a number');
            }
            const contactId = Number(paramsContactId);
            const response = await contact_service_1.ContactService.get(req.user, contactId);
            res.status(200).json({
                data: response,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async update(req, res, next) {
        try {
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId)) {
                throw new Error('Contact ID must be a number');
            }
            const request = req.body;
            request.id = Number(paramsContactId);
            const response = await contact_service_1.ContactService.update(req.user, request);
            res.status(200).json({
                data: response,
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async remove(req, res, next) {
        try {
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId)) {
                throw new Error('Contact ID must be a number');
            }
            const contactId = Number(paramsContactId);
            const response = await contact_service_1.ContactService.remove(req.user, contactId);
            res.status(200).json({
                data: "OK",
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async search(req, res, next) {
        try {
            const request = {
                name: req.query.name,
                email: req.query.email,
                phone: req.query.phone,
                page: req.query.page ? Number(req.query.page) : 1,
                size: req.query.size ? Number(req.query.size) : 10,
            };
            const response = await contact_service_1.ContactService.search(req.user, request);
            res.status(200).json(response);
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ContactController = ContactController;
