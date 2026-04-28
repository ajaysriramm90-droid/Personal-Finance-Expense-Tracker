import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Transaction } from '../shared/models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private http = inject(HttpClient);

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>('/api/transactions');
  }

  countTransactions(): Observable<number> {
    return this.http.get<number>('/api/transactions/count');
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>('/api/transaction', transaction);
  }

  getTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.get<Transaction>(`/api/transaction/${transaction._id}`);
  }

  editTransaction(transaction: Transaction): Observable<string> {
    return this.http.put(`/api/transaction/${transaction._id}`, transaction, { responseType: 'text' });
  }

  deleteTransaction(transaction: Transaction): Observable<string> {
    return this.http.delete(`/api/transaction/${transaction._id}`, { responseType: 'text' });
  }

}
