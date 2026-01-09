import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Book } from 'src/app/models/book.model';

@Component({
  selector: 'app-book-dialog',
  templateUrl: './book-dialog.component.html',
  styleUrls: ['./book-dialog.component.css'],
})
export class BookDialogComponent {
  file: File | null = null;
  submitted = false;

  form = new FormGroup({
    title: new FormControl(this.data?.title || '', [Validators.required]),
    author: new FormControl(this.data?.author || '', Validators.required),
    price: new FormControl(this.data?.price || 0, [Validators.required, Validators.min(1)]),
    stock: new FormControl(this.data?.stock || 0, Validators.required),
    // image: new FormControl(this.data?.image || ''),
  });

  constructor(
    private dialogRef: MatDialogRef<BookDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Book
  ) {}

  onFileSelect(event: any) {
    this.file = event.target.files[0];
  }

  save() {
      this.submitted = true;
    if (this.form.invalid) return;

    if (!this.file && !this.data?.image) {
      alert('Please upload book image');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.form.value.title!);
    formData.append('author', this.form.value.author!);
    formData.append('price', this.form.value.price!.toString());
    formData.append('stock', this.form.value.stock!.toString());

    if (this.file) {
      formData.append('image', this.file);
    }

    this.dialogRef.close(formData);
  }
}
