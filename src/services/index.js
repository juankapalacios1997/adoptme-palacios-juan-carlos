import Users from "../dao/Users.dao.js";
import Pet from "../dao/Pets.dao.js";
import Adoption from "../dao/Adoption.js";
import MockUsers from "../dao/MockUsers.dao.js";
import MockPets from "../dao/MockPets.dao.js";

import UserRepository from "../repository/UserRepository.js";
import PetRepository from "../repository/PetRepository.js";
import AdoptionRepository from "../repository/AdoptionRepository.js";

export const usersService = new UserRepository(new Users());
export const petsService = new PetRepository(new Pet());
export const adoptionsService = new AdoptionRepository(new Adoption());

import { generateMockUser } from "../utils/generateMockUser.js";
import { generateMockPet } from "../utils/generateMockPet.js";
import { createMultipleRegistries } from "../utils/createMultipleRegistries.js";

export class MockPetsService {
    constructor() {
        this.createMultipleRegistries = createMultipleRegistries;
        this.generateMockPet = generateMockPet;
        this.mockpetsdao = new MockPets();
    }

    async getMockPets({ totalPets = 50 } = {}) {
        return createMultipleRegistries(totalPets, "pets");
    }
}

export class MockUsersService {
    constructor() {
        this.createMultipleRegistries = createMultipleRegistries;
        this.generateMockUser = generateMockUser;
        this.generateMockPet = generateMockPet;
        this.mockusersdao = new MockUsers();
        this.mockpetsdao = new MockPets();
    }

    async getMockUsers({ totalUsers = 50 } = {}) {
        return createMultipleRegistries(totalUsers, "users");
    }

    async createMockUsers({ users = 50, pets = 50 } = {}) {
        for (let i = 0; i < users; i++) {
            await this.mockusersdao.create(this.generateMockUser());
        }
        for (let i = 0; i < pets; i++) {
            await this.mockpetsdao.create(this.generateMockPet());
        }

        return {
            users: await this.mockusersdao.get(),
            pets: await this.mockpetsdao.get(),
        }
    }
}