import { Response } from 'express';

import Transaction, { ITransaction } from '../models/transaction';
import BaseCtrl from './base';
import { AuthRequest } from '../middleware/auth';

class TransactionCtrl extends BaseCtrl<ITransaction> {
  model = Transaction;

  private getUserId(req: AuthRequest): string {
    if (!req.user?._id) {
      throw new Error('Authenticated user not found');
    }
    return req.user._id;
  }

  getAll = async (req: AuthRequest, res: Response) => {
    try {
      const docs = await this.model.find({ userId: this.getUserId(req) });
      return res.status(200).json(docs);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  count = async (req: AuthRequest, res: Response) => {
    try {
      const count = await this.model.countDocuments({ userId: this.getUserId(req) });
      return res.status(200).json(count);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  insert = async (req: AuthRequest, res: Response) => {
    try {
      req.body.userId = this.getUserId(req);
      const obj = await new this.model(req.body).save();
      return res.status(201).json(obj);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  update = async (req: AuthRequest, res: Response) => {
    try {
      await this.model.findOneAndUpdate({ _id: req.params.id, userId: this.getUserId(req) }, req.body);
      return res.sendStatus(200);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };

  delete = async (req: AuthRequest, res: Response) => {
    try {
      await this.model.findOneAndDelete({ _id: req.params.id, userId: this.getUserId(req) });
      return res.sendStatus(200);
    } catch (err) {
      return res.status(400).json({ error: (err as Error).message });
    }
  };
}

export default TransactionCtrl;
