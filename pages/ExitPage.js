
export class ExitPage {

    constructor(page) {
        this.page = page;
        this.openmenu = page.getByRole('button', { name: 'Open Menu' });
        this.bmmenu = page.locator('.bm-menu');
        this.allitems = page.locator('[data-test="inventory-sidebar-link"]');
        this.catalog = page.locator('[data-test="dynamic-catalog-sidebar-link"]');
        this.about = page.locator('[data-test="about-sidebar-link"]');
        this.logout = page.locator('[data-test="logout-sidebar-link"]');
        this.reset = page.locator('[data-test="reset-sidebar-link"]');
    }

    /*   async gotoExitPage() {
      
                   await this.page.getByRole('button', { name: 'Open Menu' }).click();
                   await expect(this.page.locator('.bm-menu')).toBeVisible();
                   await this.page.locator('.bm-menu')
                       .screenshot({
                           path: 'screenshots/login.png',
                           //fullPage: true,
                           animations: 'disabled',
                           type: 'png'
                       });
                   await this.page.locator('[data-test="logout-sidebar-link"]').click();
         
       } */
}

