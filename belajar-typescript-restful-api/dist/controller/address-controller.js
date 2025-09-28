"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressController = void 0;
const address_service_1 = require("../service/address-service");
class AddressController {
    static async create(req, res, next) {
        try {
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId)) {
                throw new Error('Contact ID must be a number');
            }
            const request = req.body;
            request.contact_id = Number(paramsContactId);
            const response = await address_service_1.AddressService.create(req.user, request);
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
            const paramsAddressId = req.params.addressId;
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
                throw new Error('Contact ID and Address ID must be numbers');
            }
            const request = {
                id: Number(paramsAddressId),
                contact_id: Number(paramsContactId)
            };
            const response = await address_service_1.AddressService.get(req.user, request);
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
            const paramsAddressId = req.params.addressId;
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
                throw new Error('Contact ID and Address ID must be numbers');
            }
            const request = req.body;
            request.contact_id = Number(paramsContactId);
            request.id = Number(paramsAddressId);
            const response = await address_service_1.AddressService.update(req.user, request);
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
            const paramsAddressId = req.params.addressId;
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
                throw new Error('Contact ID and Address ID must be numbers');
            }
            const request = {
                id: Number(paramsAddressId),
                contact_id: Number(paramsContactId)
            };
            await address_service_1.AddressService.remove(req.user, request);
            res.status(200).json({
                data: "OK",
            });
        }
        catch (error) {
            next(error);
        }
    }
    static async list(req, res, next) {
        try {
            const paramsContactId = req.params.contactId;
            if (!/^\d+$/.test(paramsContactId)) {
                throw new Error('Contact ID must be a number');
            }
            const response = await address_service_1.AddressService.list(req.user, Number(paramsContactId));
            res.status(200).json({
                data: response,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AddressController = AddressController;
