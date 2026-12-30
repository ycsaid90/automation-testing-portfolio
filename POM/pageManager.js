import RegisterUser from './registerUser';
import LoginPage from "../POM/login";
import ContactUs from "./contactUs";
import ProductsPage from "./products";

export default class PageManager {
    constructor(page) {
        this.page = page;
    }

    get registerUser() {
        return new RegisterUser(this.page);
    }

    get loginPage() {
        return new LoginPage(this.page);
    }

    get contactUs() {
        return new ContactUs(this.page);
    }

    get productsPage() {
        return new ProductsPage(this.page);
    }
}