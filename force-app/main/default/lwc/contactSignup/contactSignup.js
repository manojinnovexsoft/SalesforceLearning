import { LightningElement, api } from 'lwc';

export default class ContactSignup extends LightningElement {

    firstName;
    lastName;
    email;
    password;

    @api errorMessage;

    handleChange(event) {
        this[event.target.dataset.field] = event.target.value;
    }

    signupClick() {
        this.dispatchEvent(new CustomEvent('signup', {
            detail: {
                firstName: this.firstName,
                lastName: this.lastName,
                email: this.email,
                password: this.password
            }
        }));
    }

    backClick() {
        this.dispatchEvent(new CustomEvent('back'));
    }
}
