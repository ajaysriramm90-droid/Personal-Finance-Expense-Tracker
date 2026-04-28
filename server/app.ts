import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import { join as pathJoin } from 'path';

import { connectToMongo } from './mongo';
import setRoutes from './routes';

const feDir = 'public/browser';
const app = express();
app.set('port', (process.env.PORT || 3000));
app.use('/', express.static(pathJoin(__dirname, `../${feDir}`)));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

setRoutes(app);

import User from './models/user';

const main = async (): Promise<void> => {
  try {
    await connectToMongo();
    // Ensure default admin exists
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      const admin = new User({
        username: 'admin',
        email: 'admin@gmail.com',
        password: 'admin@123',
        role: 'admin'
      });
      await admin.save();
      console.log('Default admin created');
    }

    app.get('/*splat', (req, res) => {
      res.sendFile(pathJoin(__dirname, `../${feDir}/index.html`));
    });
    app.listen(app.get('port'), () => console.log(`Angular Full Stack listening on port ${app.get('port')}`));
  } catch (error) {
    console.error(error);
  }
};

if (process.env.NODE_ENV !== 'test') {
  main();
}

export { app };
