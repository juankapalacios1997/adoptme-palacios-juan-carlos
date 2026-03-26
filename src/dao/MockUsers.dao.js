import { mockUsersModel } from "./models/MockUsers.js";

export default class MockUsers {
    constructor() {
        this.mockUsersModel = mockUsersModel;
    }

    async get() {
        return await this.mockUsersModel.find().lean();
    }

    async getBy(filter) {
        return await this.mockUsersModel.findOne(filter).lean();
    }

    async create(mockpet) {
        return await this.mockUsersModel.create(mockpet);
    }
}