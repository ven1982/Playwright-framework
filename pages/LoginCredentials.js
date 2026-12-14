
export class LoginCredentials {

    constructor(page) {

        this.page = page;

        // Locators only
        this.username = page.locator('[data-test="username"]');
        this.password = page.locator('[data-test="password"]');
        this.loginbutton = page.locator('[data-test="login-button"]');

    }

}
