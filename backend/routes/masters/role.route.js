import express from 'express';
const roleRouter = express.Router();
import roleController from '../../controllers/masters/role.controller.js';


roleRouter.post('/', roleController.create);
roleRouter.get('/', roleController.read);
roleRouter.get('/:id', roleController.readById);
roleRouter.get('/unique/:field', roleController.readByUniqueField);
roleRouter.patch('/:id', roleController.update);
roleRouter.delete('/:id', roleController.remove);

export default roleRouter;