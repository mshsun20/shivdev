import express from 'express';
const accountRouter = express.Router();
import AccountController from '../controllers/account.controller.js';


accountRouter.post('/', AccountController.create);
accountRouter.get('/', AccountController.read);
accountRouter.get('/:id', AccountController.readById);
accountRouter.get('/unique/:field', AccountController.readByUniqueField);
accountRouter.patch('/:id', AccountController.update);
accountRouter.delete('/:id', AccountController.remove);

export default accountRouter;