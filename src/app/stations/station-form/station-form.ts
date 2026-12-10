import { Component, OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
  ChangeDetectorRef } from '@angular/core';
  import {
  FormBuilder,
  Validators,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { StationsServiceTs } from '../stations.service.ts';
import { Card } from '../../shared/card/card.js';
import { Station } from '../station.model.js';
import { Stationstore } from '../../station.store.js';
import { Autofocus } from '../../shared/autofocus.js';



@Component({
  imports: [ReactiveFormsModule, Card,Autofocus],
  selector: 'app-station-form',
  styleUrl: './station-form.scss',
  templateUrl: './station-form.html',
})
export class StationForm implements OnInit {
  
//  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;

  isEdit = false;
  loading = false;
  submitted = false;
  id = 0;
  error = '';

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: StationsServiceTs,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private store:Stationstore
  ) {

    this.form = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      city: ['', Validators.required],
      type: ['automatic', Validators.required],
      installedOn: ['', Validators.required],
      active: [true, Validators.required],
      lastReadingC: [0, [Validators.required, Validators.min(0)]],
      lastReadingAt: ['', Validators.required]
    });

  }
  // ngAfterViewInit(): void {
  //   this.nameInput.nativeElement.focus();
  // }

  async ngOnInit(): Promise<void> {

    const paramId = this.route.snapshot.paramMap.get('id');

    if (!paramId) return;

    this.id = Number(paramId);

    if (!Number.isInteger(this.id) || this.id <= 0) {
      this.error = 'Invalid station ID';
      return;
    }

    this.isEdit = true;
    this.loading = true;

    try {
      const station = await this.service.getById(this.id);

      if (!station) {
        this.error = 'Station not found';
        return;
      }

      this.form.patchValue({
        name: station.name,
        city: station.city,
        type: station.type,
        installedOn: station.installedOn,
        active: station.active,
        lastReadingC: station.lastReadingC,
        lastReadingAt: station.lastReadingAt
      });

    } catch {
      this.error = 'Could not load station';
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  
async save(){

  this.submitted = true;

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  try {
    const data = this.form.getRawValue();
   

    if (this.isEdit) {

      const station = {
        id: this.id,
        ...data
      };

      await this.store.update(station)

    } else {

      await this.store.create(data);

    }

    this.router.navigate(['/stations']);

  } catch {
    this.error = 'Could not save station. Try again.';
    this.cdr.markForCheck();
  }
}

}
