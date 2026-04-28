import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { TransactionService } from '../services/transaction.service';
import { ToastService } from '../shared/toast/toast.service';
import { Transaction } from '../shared/models/transaction.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-transaction-form',
  templateUrl: './add-transaction-form.component.html',
  styleUrls: ['./add-transaction-form.component.scss'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class AddTransactionFormComponent {
  @Output() addTransaction = new EventEmitter<Transaction>();

  private transactionService = inject(TransactionService);
  private formBuilder = inject(FormBuilder);
  private toast = inject(ToastService);

  addTransactionForm: FormGroup = this.formBuilder.group({
    title: ['', Validators.required],
    amount: ['', [Validators.required, Validators.min(0.01)]],
    category: ['Food', Validators.required],
    type: ['expense', Validators.required]
  });

  add(): void {
    console.log('Attempting to add transaction:', this.addTransactionForm.value);
    if (this.addTransactionForm.invalid) {
      console.warn('Form is invalid:', this.addTransactionForm.errors);
      return;
    }

    this.transactionService.addTransaction(this.addTransactionForm.value).subscribe({
      next: res => {
        this.addTransaction.emit(res);
        this.addTransactionForm.reset({
          title: '',
          amount: '',
          category: 'Food',
          type: 'expense'
        });
        this.toast.setMessage('Transaction successfully added.', 'success');
      },
      error: error => console.error(error)
    });
  }

}
