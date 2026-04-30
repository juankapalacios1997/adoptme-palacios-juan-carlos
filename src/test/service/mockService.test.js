import { expect } from 'chai';
import sinon from 'sinon';
import { MockUsersService } from '../../services/index.js';

describe('MockUsersService Unit Test', () => {
    let mockUsersService;

    beforeEach(() => {
        mockUsersService = new MockUsersService();
    });

    afterEach(() => {
        sinon.restore();
    });

    describe('getMockUsers', () => {
        it('returns an array of 50 users by default', async () => {
            const users = await mockUsersService.getMockUsers();
            expect(users).to.be.an('array');
            expect(users.length).to.equal(50);
        });

        it('should return the specific amount of users requested', async () => {
            const users = await mockUsersService.getMockUsers({ totalUsers: 10 });
            expect(users.length).to.equal(10);
        });
    });

    describe('createMockUsers (Persistence Logic)', () => {
        it('calls create method for the specified number of users and pets', async () => {
            
            const userCreateStub = sinon.stub(mockUsersService.mockusersdao, 'create').resolves();
            const petCreateStub = sinon.stub(mockUsersService.mockpetsdao, 'create').resolves();
            
            sinon.stub(mockUsersService.mockusersdao, 'get').resolves([
                { 
                    name: 'Fake User',
                    email: 'user@email.com',
                    password: 'hashedpassword',
                    role: 'user',
                    pets: []
                }
            ]);
            sinon.stub(mockUsersService.mockpetsdao, 'get').resolves([
                { 
                    name: 'Fake Pet',
                    age: 3,
                    species: 'Dog',
                    type: 'Labrador' 
                }
            ]);

            const result = await mockUsersService.createMockUsers({ users: 3, pets: 2 });

            expect(userCreateStub.callCount).to.equal(3);

            expect(petCreateStub.callCount).to.equal(2);
            
            expect(result.users).to.have.lengthOf(1);
            expect(result.pets).to.have.lengthOf(1);
        });
    });
});