import { sign, Secret } from 'jsonwebtoken';
import { Request, Response } from 'express';

import User, { IUser } from '../models/user';
import BaseCtrl from './base';
import { AuthRequest } from '../middleware/auth';

const secret: Secret = process.env.SECRET_TOKEN as string;

class UserCtrl extends BaseCtrl<IUser> {
  model = User;

  insert = async (req: Request, res: Response) => {
    try {
      req.body.role = 'user';
      const obj = await new this.model(req.body).save();
      return res.status(201).json(obj);
    } catch (err) {
      console.error('Insert error:', err);
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const user = await this.model.findOne({ email: req.body.email });
      if (!user) {
        return res.sendStatus(403);
      }
      return user.comparePassword(req.body.password, (error, isMatch: boolean) => {
        if (error || !isMatch) {
          return res.sendStatus(403);
        }
        const token = sign({ user }, secret, { expiresIn: '24h' });
        return res.status(200).json({ token });
      });
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  update = async (req: AuthRequest, res: Response) => {
    try {
      const requester = req.user;
      if (!requester) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      if (req.body.role !== undefined && requester.role !== 'admin') {
        return res.status(403).json({ message: 'Only admins can change roles' });
      }

      const user = await this.model.findOneAndUpdate({ _id: req.params.id }, req.body, { new: true });
      if (!user) {
        return res.sendStatus(404);
      }
      const token = sign({ user }, secret, { expiresIn: '24h' });
      return res.status(200).json({ token });
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

}

export default UserCtrl;
