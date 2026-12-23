import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.emailInput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.errorMessage = page.getByText('Invalid email or password.');
  }

  async open(): Promise<void> {
    await this.goto('/login');
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  /** Submits the form without navigating — use when already on /login. */
  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.signInButton.click();
  }

  /**
   * Full happy-path sign-in including navigation.
   * Use this in specs that just need an authenticated session.
   */
  async loginAs(email: string, password: string): Promise<void> {
    await this.open();
    await this.login(email, password);
  }
}
