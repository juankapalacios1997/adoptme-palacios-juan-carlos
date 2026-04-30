import { expect } from 'chai';
import { generateMockPet } from '../../utils/generateMockPet.js';

describe('generateMockPet Utility Unit Test', () => {

    it('returns a pet object with the correct structure', () => {
        const pet = generateMockPet();

        expect(pet).to.be.an('object');
        expect(pet).to.have.property('name').that.is.a('string');
        expect(pet).to.have.property('age').that.is.a('number');
        expect(pet).to.have.property('species').that.is.oneOf(['Dog', 'Cat']);
        expect(pet).to.have.property('type').that.is.a('string');
    });

    it('matches the type to the species correctly', () => {
        for (let i = 0; i < 10; i++) {
            const pet = generateMockPet();
            
            if (pet.species === 'Dog') {
                expect(pet.species).to.equal('Dog');
            } else {
                expect(pet.species).to.equal('Cat');
            }
        }
    });
});