import { LightningElement, api } from 'lwc';

export default class ContactLogin extends LightningElement {

   email;
    password;

    @api errorMessage;

    handleEmail(e) {
        this.email = e.target.value;
    }

    handlePassword(e) {
        this.password = e.target.value;
    }

    loginClick() {
        this.dispatchEvent(new CustomEvent('login', {
            detail: {
                email: this.email,
                password: this.password
            }
        }));
    }

    

    signupClick() {
        this.dispatchEvent(new CustomEvent('signupclick'));
    }
}
