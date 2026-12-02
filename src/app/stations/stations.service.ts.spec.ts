import { TestBed } from '@angular/core/testing';
import { StationsServiceTs } from './stations.service.ts';

describe('StationsServiceTs', () => {
  let service: StationsServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StationsServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
