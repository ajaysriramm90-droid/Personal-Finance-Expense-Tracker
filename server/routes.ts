import { Router, Application } from 'express';

import TransactionCtrl from './controllers/transaction';
import UserCtrl from './controllers/user';
import { authMiddleware } from './middleware/auth';

const setRoutes = (app: Application): void => {
  const router = Router();
  const transactionCtrl = new TransactionCtrl();
  const userCtrl = new UserCtrl();

  // Transactions (Protected)
  router.route('/transactions').get(authMiddleware, transactionCtrl.getAll);
  router.route('/transactions/count').get(authMiddleware, transactionCtrl.count);
  router.route('/transaction').post(authMiddleware, transactionCtrl.insert);
  router.route('/transaction/:id').get(authMiddleware, transactionCtrl.get);
  router.route('/transaction/:id').put(authMiddleware, transactionCtrl.update);
  router.route('/transaction/:id').delete(authMiddleware, transactionCtrl.delete);

  // Users
  router.route('/login').post(userCtrl.login);
  router.route('/users').get(userCtrl.getAll);
  router.route('/users/count').get(userCtrl.count);
  router.route('/user').post(userCtrl.insert);
  router.route('/user/:id').get(userCtrl.get);
  router.route('/user/:id').put(authMiddleware, userCtrl.update);
  router.route('/user/:id').delete(userCtrl.delete);

  // Test routes
  if (process.env.NODE_ENV === 'test') {
    router.route('/transactions/delete').delete(transactionCtrl.deleteAll);
    router.route('/users/delete').delete(userCtrl.deleteAll);
  }

  // Apply the routes to our application with the prefix /api
  app.use('/api', router);

};

export default setRoutes;
