import { model, Schema } from 'mongoose';

interface ITransaction {
  title: string;
  amount: number;
  type: string; // 'income' or 'expense'
  category: string;
  date: Date;
  userId: string;
}

const transactionSchema = new Schema<ITransaction>({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  category: { type: String, required: true },
  date: { type: Date, default: Date.now },
  userId: { type: String, required: true }
});

const Transaction = model<ITransaction>('Transaction', transactionSchema);

export type { ITransaction };
export default Transaction;
