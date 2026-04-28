import { Component, OnInit, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { TransactionService } from '../services/transaction.service';
import { ToastService } from '../shared/toast/toast.service';
import { LoadingComponent } from '../shared/loading/loading.component';
import { ToastComponent } from '../shared/toast/toast.component';
import { AddTransactionFormComponent } from '../add-transaction-form/add-transaction-form.component';
import { Transaction } from '../shared/models/transaction.model';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss'],
  imports: [CommonModule, FormsModule, AddTransactionFormComponent, ToastComponent, LoadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransactionsComponent implements OnInit {
  private transactionService = inject(TransactionService);
  private toast = inject(ToastService);

  transaction = signal<Transaction>(new Transaction());
  transactions = signal<Transaction[]>([]);
  isLoading = signal<boolean>(true);
  isEditing = signal<boolean>(false);

  transactionsCount = computed(() => this.transactions().length);

  totalIncome = computed(() => {
    return this.transactions()
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + (t.amount || 0), 0);
  });

  totalExpense = computed(() => {
    return this.transactions()
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + (t.amount || 0), 0);
  });

  balance = computed(() => this.totalIncome() - this.totalExpense());

  ngOnInit(): void {
    this.getTransactions();
  }

  getTransactions(): void {
    this.isLoading.set(true);
    this.transactionService.getTransactions().subscribe({
      next: data => {
        this.transactions.set(data);
        this.isLoading.set(false);
      },
      error: error => {
        console.error(error);
        this.isLoading.set(false);
      }
    });
  }

  enableEditing(transaction: Transaction): void {
    this.isEditing.set(true);
    this.transaction.set({ ...transaction });
  }

  cancelEditing(event: Event): void {
    event.preventDefault(); // Prevent triggering submit
    this.isEditing.set(false);
    this.transaction.set(new Transaction());
    this.toast.setMessage('Item editing cancelled.', 'warning');
  }

  editTransaction(transaction: Transaction): void {
    this.transactionService.editTransaction(transaction).subscribe({
      next: () => {
        this.isEditing.set(false);
        this.transaction.set(transaction);
        this.toast.setMessage('Item edited successfully.', 'success');
        this.transactions.update(items => items.map(item => item._id === transaction._id ? transaction : item));
      },
      error: error => console.error(error)
    });
  }

  deleteTransaction(transaction: Transaction): void {
    if (window.confirm('Are you sure you want to permanently delete this item?')) {
      this.transactionService.deleteTransaction(transaction).subscribe({
        next: () => {
          this.transactions.update(list => list.filter(elem => elem._id !== transaction._id));
          this.toast.setMessage('Item deleted successfully.', 'success');
        },
        error: error => console.error(error)
      });
    }
  }

  onTransactionAdded(newTransaction: Transaction): void {
    this.transactions.update(list => [...list, newTransaction]);
  }

  updateTransactionField(field: keyof Transaction, value: string | number) {
    this.transaction.update(t => ({ ...t, [field]: value }));
  }

}
