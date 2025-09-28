import { NextFunction, Response } from "express";
import { UserRequest } from "../type/user-request";
import { CreateAddressRequest, GetAddressRequest, RemoveAddressRequest, UpdateAddressRequest } from "../model/address-model";
import { AddressService } from "../service/address-service";

export class AddressController {
  static async create(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const paramsContactId = req.params.contactId;

      if (!/^\d+$/.test(paramsContactId)) {
        throw new Error('Contact ID must be a number');
      }

      const request: CreateAddressRequest = req.body as CreateAddressRequest;
      request.contact_id = Number(paramsContactId);

      const response = await AddressService.create(req.user!, request);

      res.status(201).json({
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }
  
  static async get(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const paramsAddressId = req.params.addressId;
      const paramsContactId = req.params.contactId;

      if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
        throw new Error('Contact ID and Address ID must be numbers');
      }

      const request: GetAddressRequest = {
        id: Number(paramsAddressId),
        contact_id: Number(paramsContactId)
      };

      const response = await AddressService.get(req.user!, request);

      res.status(200).json({
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const paramsAddressId = req.params.addressId;
      const paramsContactId = req.params.contactId;

      if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
        throw new Error('Contact ID and Address ID must be numbers');
      }

      const request: UpdateAddressRequest = req.body as UpdateAddressRequest;
      request.contact_id = Number(paramsContactId);
      request.id = Number(paramsAddressId);

      const response = await AddressService.update(req.user!, request);

      res.status(200).json({
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }

  static async remove(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const paramsAddressId = req.params.addressId;
      const paramsContactId = req.params.contactId;

      if (!/^\d+$/.test(paramsContactId) || !/^\d+$/.test(paramsAddressId)) {
        throw new Error('Contact ID and Address ID must be numbers');
      }

      const request: RemoveAddressRequest = {
        id: Number(paramsAddressId),
        contact_id: Number(paramsContactId)
      };

      await AddressService.remove(req.user!, request);

      res.status(200).json({
        data: "OK",
      });
    } catch (error) {
      next(error);
    }
  }
  
  static async list(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const paramsContactId = req.params.contactId;

      if (!/^\d+$/.test(paramsContactId)) {
        throw new Error('Contact ID must be a number');
      }

      const response = await AddressService.list(req.user!, Number(paramsContactId));

      res.status(200).json({
        data: response,
      });
    } catch (error) {
      next(error);
    }
  }
  
}