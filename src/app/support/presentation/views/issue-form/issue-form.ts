import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';

import { TranslatePipe } from '@ngx-translate/core';

import { BaseForm } from '../../../../shared/presentation/components/base-form/base-form';
import { SupportStore } from '../../../application/support.store';
import { IssueType } from '../../../domain/model/issues.entity';

/**
 * Form view for registering a new issue.
 *
 * @author Victor Paredes Maza
 */
@Component({
  selector: 'app-issue-form',
  imports: [
    ReactiveFormsModule,
    TranslatePipe,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './issue-form.html',
  styleUrl: './issue-form.css'
})
export class IssueForm extends BaseForm {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  protected readonly store = inject(SupportStore);

  issueTypeOptions: IssueType[] = [
    'NoOperation',
    'SlowOperation',
    'WrongOperation'
  ];

  form = this.fb.group({
    equipmentId: new FormControl<number | null>(null, {
      validators: [Validators.required]
    }),
    issueType: new FormControl<IssueType | null>(null, {
      validators: [Validators.required]
    })
  });

  isInvalid(controlName: string): boolean {
    return this.isInvalidControl(this.form, controlName);
  }

  errorMessages(controlName: string): string {
    return this.errorMessagesForControl(this.form, controlName);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const equipmentId = this.form.value.equipmentId!;
    const issueType = this.form.value.issueType!;

    this.store.createIssue(equipmentId, issueType).subscribe((created) => {
      if (created) {
        this.router.navigate(['/home']).then();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/home']).then();
  }
}
