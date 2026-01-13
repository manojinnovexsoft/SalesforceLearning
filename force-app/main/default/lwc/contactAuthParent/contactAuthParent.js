import { LightningElement } from 'lwc';
import signup from '@salesforce/apex/ContactAuthController.signup';
import login from '@salesforce/apex/ContactAuthController.login';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';

export default class ContactAuthParent extends NavigationMixin(LightningElement) {

    showLogin = true;
    showSignup = false;
    errorMessage;

    handleSignupClick() {
        this.errorMessage = null;
        this.showLogin = false;
        this.showSignup = true;
    }

    handleBackToLogin() {
        this.errorMessage = null;
        this.showSignup = false;
        this.showLogin = true;
    }

    // 🔥 SIGNUP HANDLER
    handleSignup(event) {
        const { firstName, lastName, email, password } = event.detail;

        // 🚨 Client-side validation
        if (!lastName || !email || !password) {
            this.errorMessage = 'Last Name, Email and Password are required';
            return;
        }

        signup({ firstName, lastName, email, password })
            .then(contact => {
                this.errorMessage = null;

                // ✅ SUCCESS TOAST
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Successfully signed up',
                        variant: 'success'
                    })
                );

                // ✅ Redirect to Contact Record
                this[NavigationMixin.Navigate]({
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: contact.Id,
                        objectApiName: 'Contact',
                        actionName: 'view'
                    }
                });
            })
            .catch(error => {
                this.errorMessage = error.body?.message || 'Signup failed';
            });
    }

    handleLogin(event) {
    const { email, password } = event.detail;

    login({ email, password })
        .then(contact => {
            this.errorMessage = null;
               // ✅ Redirect to Contact Record
                this[NavigationMixin.Navigate]({
                    type: 'standard__recordPage',
                    attributes: {
                        recordId: contact.Id,
                        objectApiName: 'Contact',
                        actionName: 'view'
                    }
                });
        })
        .catch(error => {
            this.errorMessage = this.getErrorMessage(error);
        });
}
getErrorMessage(error) {
    // Apex exception
    if (error && error.body && typeof error.body.message === 'string') {
        return error.body.message;
    }

    // JS exception
    if (error && error.message) {
        return error.message;
    }

    // Unknown error
    return 'Login failed. Please check email and password.';
}

}
