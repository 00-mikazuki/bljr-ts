"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const uuid_1 = require("uuid");
const database_1 = require("../application/database");
const response_error_1 = require("../error/response-error");
const user_model_1 = require("../model/user-model");
const user_validation_1 = require("../validation/user-validation");
const validation_1 = require("../validation/validation");
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserService {
    static async register(request) {
        const registerRequest = validation_1.Validation.validate(user_validation_1.UserValidation.REGISTER, request);
        const totalUserWithUsername = await database_1.prismaClient.user.count({
            where: {
                username: registerRequest.username,
            },
        });
        if (totalUserWithUsername > 0) {
            throw new response_error_1.ResponseError(400, "Username already exists");
        }
        registerRequest.password = await bcrypt_1.default.hash(registerRequest.password, 10);
        const user = await database_1.prismaClient.user.create({
            data: registerRequest,
        });
        return (0, user_model_1.toUserResponse)(user);
    }
    static async login(request) {
        const loginRequest = validation_1.Validation.validate(user_validation_1.UserValidation.LOGIN, request);
        let user = await database_1.prismaClient.user.findUnique({
            where: {
                username: loginRequest.username,
            },
        });
        if (!user) {
            throw new response_error_1.ResponseError(401, "Invalid username or password");
        }
        const isPasswordValid = await bcrypt_1.default.compare(loginRequest.password, user.password);
        if (!isPasswordValid) {
            throw new response_error_1.ResponseError(401, "Invalid username or password");
        }
        user = await database_1.prismaClient.user.update({
            where: {
                username: loginRequest.username,
            },
            data: {
                token: (0, uuid_1.v4)()
            },
        });
        const response = (0, user_model_1.toUserResponse)(user);
        response.token = user.token;
        return response;
    }
    static async get(user) {
        return (0, user_model_1.toUserResponse)(user);
    }
    static async update(user, request) {
        const updateRequest = validation_1.Validation.validate(user_validation_1.UserValidation.UPDATE, request);
        if (updateRequest.name) {
            user.name = updateRequest.name;
        }
        if (updateRequest.password) {
            user.password = await bcrypt_1.default.hash(updateRequest.password, 10);
        }
        const result = await database_1.prismaClient.user.update({
            where: {
                username: user.username,
            },
            data: user,
        });
        return (0, user_model_1.toUserResponse)(result);
    }
    static async logout(user) {
        const result = await database_1.prismaClient.user.update({
            where: {
                username: user.username,
            },
            data: {
                token: null,
            },
        });
        return (0, user_model_1.toUserResponse)(result);
    }
}
exports.UserService = UserService;
