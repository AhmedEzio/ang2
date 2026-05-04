import { TestBed } from '@angular/core/testing';

import { StaticProd } from './static-prod';

describe('StaticProd', () => {
  let service: StaticProd;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StaticProd);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
