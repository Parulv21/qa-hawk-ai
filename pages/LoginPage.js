class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('#loginBtn');
        this.message = page.locator('#message');
    }

    async open() {
        await this.page.goto('file://' + process.cwd() + '/qa-login-lab/index.html');
    }

    async loginAsValidUser() {
        await this.login('admin', '1234');
    }

    async loginAsInvalidUser() {
        await this.login('wronguser', 'wrongpass');
    }

    async login(user, pass) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();
    }
}

module.exports = LoginPage;