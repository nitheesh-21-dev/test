import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should authenticate the demo account', () => {
    expect(service.login('admin@example.com', 'password123')).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.user()?.email).toBe('admin@example.com');
  });

  it('should reject invalid credentials', () => {
    expect(service.login('user@example.com', 'wrongpass')).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should clear the session on logout', () => {
    service.login('admin@example.com', 'password123');
    service.logout();
    expect(service.isAuthenticated()).toBeFalse();
  });
});
