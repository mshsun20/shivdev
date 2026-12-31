import express from 'express';
const accountRouter = express.Router();
import accountController from '../controllers/account.controller.js';


accountRouter.post('/', accountController.create);
accountRouter.get('/', accountController.read);
accountRouter.get('/:id', accountController.readById);
accountRouter.get('/unique/:field', accountController.readByUniqueField);
accountRouter.patch('/:id', accountController.update);
accountRouter.delete('/:id', accountController.remove);

export default accountRouter;