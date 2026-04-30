import request from 'supertest';
import { expect } from 'chai';
import mongoose from 'mongoose';
import app from '../../app.js';
// import "dotenv/config";
import * as dotenv from 'dotenv';
dotenv.config();

describe('Mocks Router Integration Tests', () => {
    before(async () => {
        const uri = process.env.MONGO_URL;
        console.log(process.env.MONGO_URL);
        if (mongoose.connection.readyState !== 1) {
            await mongoose.connect(uri);
        }
    });

    after(async () => {
        await mongoose.connection.close();
    });
    
    describe('GET /api/mocks/mockingPets', () => {
        it('returns a list of 50 pets by default', async () => {
            const { status, body } = await request(app).get('/api/mocks/mockingPets');

            expect(status).to.equal(200);
            expect(body).to.have.property('status', 'success');
            expect(body.data).to.be.an('array').with.lengthOf(50);
            
            const pet = body.data[0];
            expect(pet).to.have.all.keys('name', 'age', 'species', 'type');
        });
    });

    describe('GET /api/mocks/mockingUsers', () => {
        it('returns a list of 50 users by default', async () => {
            const { status, body } = await request(app).get('/api/mocks/mockingUsers');

            expect(status).to.equal(200);
            expect(body.data).to.be.an('array').with.lengthOf(50);
            
            const user = body.data[0];
            expect(user).to.have.property('name');
            expect(user).to.have.property('email');
            expect(user).to.have.property('password');
            expect(user).to.have.property('pets').that.is.an('array');
        });
    });

    describe('POST /api/mocks/generateData', () => {
        it('creates and returns the requested number of users and pets', async () => {
            const payload = { users: 5, pets: 10 };
            
            const { status, body } = await request(app)
                .post('/api/mocks/generateData')
                .send(payload);

            console.log('status:', status, 'body:', body);

            expect(status).to.equal(200);
            
            expect(body.data.users.length).to.be.at.least(5);
            expect(body.data.pets.length).to.be.at.least(10);
        });
    });
});