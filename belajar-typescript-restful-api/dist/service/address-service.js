"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressService = void 0;
const address_model_1 = require("../model/address-model");
const validation_1 = require("../validation/validation");
const address_validation_1 = require("../validation/address-validation");
const contact_service_1 = require("./contact-service");
const database_1 = require("../application/database");
const response_error_1 = require("../error/response-error");
class AddressService {
    static async create(user, request) {
        const createRequest = validation_1.Validation.validate(address_validation_1.AddressValidation.CREATE, request);
        await contact_service_1.ContactService.checkContactMustExist(user.username, createRequest.contact_id);
        const address = await database_1.prismaClient.address.create({
            data: createRequest
        });
        return (0, address_model_1.toAddressResponse)(address);
    }
    static async checkAddressMustExist(contactId, addressId) {
        const address = await database_1.prismaClient.address.findFirst({
            where: {
                id: addressId,
                contact_id: contactId
            }
        });
        if (!address) {
            throw new response_error_1.ResponseError(404, 'Address not found');
        }
        return address;
    }
    static async get(user, request) {
        const getRequest = validation_1.Validation.validate(address_validation_1.AddressValidation.GET, request);
        await contact_service_1.ContactService.checkContactMustExist(user.username, getRequest.contact_id);
        const address = await this.checkAddressMustExist(getRequest.contact_id, getRequest.id);
        return (0, address_model_1.toAddressResponse)(address);
    }
    static async update(user, request) {
        const updateRequest = validation_1.Validation.validate(address_validation_1.AddressValidation.UPDATE, request);
        await contact_service_1.ContactService.checkContactMustExist(user.username, updateRequest.contact_id);
        await this.checkAddressMustExist(updateRequest.contact_id, updateRequest.id);
        const address = await database_1.prismaClient.address.update({
            where: {
                id: updateRequest.id,
                contact_id: updateRequest.contact_id
            },
            data: updateRequest
        });
        return (0, address_model_1.toAddressResponse)(address);
    }
    static async remove(user, request) {
        const removeRequest = validation_1.Validation.validate(address_validation_1.AddressValidation.REMOVE, request);
        await contact_service_1.ContactService.checkContactMustExist(user.username, removeRequest.contact_id);
        await this.checkAddressMustExist(removeRequest.contact_id, removeRequest.id);
        const address = await database_1.prismaClient.address.delete({
            where: {
                id: removeRequest.id,
            }
        });
        return (0, address_model_1.toAddressResponse)(address);
    }
    static async list(user, contactId) {
        await contact_service_1.ContactService.checkContactMustExist(user.username, contactId);
        const addresses = await database_1.prismaClient.address.findMany({
            where: {
                contact_id: contactId
            }
        });
        return addresses.map(address_model_1.toAddressResponse);
    }
}
exports.AddressService = AddressService;
