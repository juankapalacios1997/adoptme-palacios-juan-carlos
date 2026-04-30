import { expect } from 'chai';
import { generateMockUser } from '../../utils/generateMockUser.js'

describe('generateMockUser Unit Test', () => {
    
    it('returns an object with the correct properties', () => {
        const user = generateMockUser();

        expect(user).to.be.an('object');
        expect(user).to.have.property('name').that.is.a('string');
        expect(user).to.have.property('email').that.includes('@');
        expect(user).to.have.property('password').to.equal('password123');
        expect(user).to.have.property('pets').that.is.an('array').and.is.empty;
    });

    it('assigns a valid role', () => {
        const user = generateMockUser();
        
        expect(['user', 'admin']).to.include(user.role);
    });

    it('generates unique data on each call', () => {
        const user1 = generateMockUser();
        const user2 = generateMockUser();

        expect(user1.name).to.not.equal(user2.name);
        expect(user1.email).to.not.equal(user2.email);
    });
});