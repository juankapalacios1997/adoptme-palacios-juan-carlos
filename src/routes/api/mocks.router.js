import { Router } from 'express';
import { MockUsersService, MockPetsService } from '../../services/index.js';
import mockusersController from '../../controllers/mockusers.controller.js';
import mockpetsController from '../../controllers/mockpets.controller.js';
const router = Router();

const mockUsersService = new MockUsersService();
const mockPetsService = new MockPetsService();

router.get('/mockingPets', mockpetsController.getMockPets(mockPetsService));
router.get('/mockingUsers', mockusersController.getMockUsers(mockUsersService));
router.post('/generateData', mockusersController.createMockUsers (mockUsersService));

export default router;