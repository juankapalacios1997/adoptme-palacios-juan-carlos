import { Router } from 'express';
import { MockUsersService, MockPetsService } from '../../services/index.js';
import mockusersController from '../../controllers/mockusers.controller.js';
import mockpetsController from '../../controllers/mockpets.controller.js';
const router = Router();

const mockUsersService = new MockUsersService();
const mockPetsService = new MockPetsService();

/**
 * @swagger
 * /api/mocks/mockingPets:
 *  get:
 *    summary: Retrieve a list of mock information of pets
 *    description: Creates a list of mock pets. Default is 50.
 *    requestBody:
 *      required: false
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              totalUsers:
 *                type: integer
 *                description: The number of mocks to generate
 *                example: 5
 *    responses:
 *      200:
 *        description: Success
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                status:
 *                  type: string
 *                  example: success
 *                data:
 *                  type: array
 *                  items:
 *                    type: object
 *                    properties:
 *                      name:
 *                        type: string
 *                        example: Oreo
 *                      age:
 *                        type: integer
 *                        example: 10
 *                      species:
 *                        type: string
 *                        example: Cat
 *                      type:
 *                        type: string
 *                        example: Balinese            
 */
router.get('/mockingPets', mockpetsController.getMockPets(mockPetsService));

/**
 * @swagger
 * /api/mocks/mockingUsers:
 *  get:
 *    summary: Retrieve a list of mock information of users
 *    description: Creates a list of mock users. Default is 50.
 *    requestBody:
 *      required: false
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              totalUsers:
 *                type: integer
 *                description: The number of mocks to generate
 *                example: 5
 *    responses:
 *      200:
 *        description: Success
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                status:
 *                  type: string
 *                  example: success
 *                data:
 *                  type: array
 *                  items:
 *                    type: object
 *                    properties:
 *                      name:
 *                        type: string
 *                        example: Juan Palacios
 *                      email:
 *                        type: string
 *                        example: juan.palacios@email.com
 *                      password:
 *                        type: string
 *                        example: encrypted password
 *                      pets:
 *                        type: array
 *                        example: []
 */
router.get('/mockingUsers', mockusersController.getMockUsers(mockUsersService));

/**
 * @swagger
 * /api/mocks/generateData:
 *  post:
 *    summary: Create a list of mock users and users
 *    description: Creates records and sends them to the database.
 *    requestBody:
 *      required: false
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              users:
 *                type: integer
 *                description: The number of user mocks to create
 *                example: 5
 *              pets:
 *                type: integer
 *                description: The number of mocks to create
 *                example: 5
 *    responses:
 *      201:
 *        description: Created
 */
router.post('/generateData', mockusersController.createMockUsers(mockUsersService));

export default router;