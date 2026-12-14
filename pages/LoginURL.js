
export class LoginURL {

    constructor(page) {
        this.page = page;

    }

    async gotoLoginURL(URL) {
            
        await this.page.goto(URL);
        
    }
}

