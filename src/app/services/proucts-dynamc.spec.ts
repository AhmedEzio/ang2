import { TestBed } from '@angular/core/testing';

import { ProuctsDynamc } from './proucts-dynamc';

describe('ProuctsDynamc', () => {
  let service: ProuctsDynamc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProuctsDynamc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
