import { TestBed } from '@angular/core/testing';
import { NotiServices } from './noti-services';

describe('NotiServices', () => {
  let service: NotiServices;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NotiServices],
    });

    service = TestBed.inject(NotiServices);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});