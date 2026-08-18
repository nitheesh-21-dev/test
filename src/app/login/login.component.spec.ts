import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { LoginComponent } from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let auth: AuthService;
  let router: Router;

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    auth = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show validation errors for an empty form', () => {
    component.onSubmit();
    fixture.detectChanges();

    expect(component.loginForm.invalid).toBeTrue();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Enter a valid email address.');
  });

  it('should navigate home after a successful login', () => {
    spyOn(auth, 'login').and.returnValue(true);
    spyOn(router, 'navigate').and.resolveTo(true);

    component.loginForm.setValue({
      email: 'admin@example.com',
      password: 'password123'
    });
    component.onSubmit();

    expect(router.navigate).toHaveBeenCalledWith(['/home']);
  });
});
