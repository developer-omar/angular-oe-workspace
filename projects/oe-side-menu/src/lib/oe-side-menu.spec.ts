import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OeSideMenu } from './oe-side-menu';
import { provideRouter } from '@angular/router';

describe('OeSideMenu', () => {
  let component: OeSideMenu;
  let fixture: ComponentFixture<OeSideMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OeSideMenu],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(OeSideMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should call onSingIn when button is clicked', () => {
    vi.spyOn(component.onSignIn, 'emit');
    fixture.componentRef.setInput('isAuthenticated', false);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('[data-login]') as HTMLButtonElement;
    expect(button).toBeTruthy();

    button.click();
    expect(component.onSignIn.emit).toHaveBeenCalled();
  });

  it('Should call onSingOut when button is clicked', () => {
    vi.spyOn(component.onSignOut, 'emit');
    fixture.componentRef.setInput('isAuthenticated', true);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('[data-logout]') as HTMLButtonElement;
    expect(button).toBeTruthy();

    button.click();
    expect(component.onSignOut.emit).toHaveBeenCalled();
  });
});
