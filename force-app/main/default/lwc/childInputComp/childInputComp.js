import { LightningElement } from 'lwc';
import createAccount from '@salesforce/apex/AccountController.createAccount';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
export default class ChildInputComp extends LightningElement {
   accountName = '';
    industry = '';

    handleNameChange(event) {
        this.accountName = event.target.value;
    }

    handleIndustryChange(event) {
        this.industry = event.target.value;
    }

    createAccount() {
        createAccount({
            accountName: this.accountName,
            industry: this.industry
        })
        .then(accountId => {

            // ✅ SUCCESS TOAST
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Account created successfully',
                    variant: 'success'
                })
            );

            // 🔹 Send data to Parent
            this.dispatchEvent(
                new CustomEvent('accountcreated', {
                    detail: {
                        accountId,
                        accountName: this.accountName,
                        industry: this.industry
                    }
                })
            );

            // reset fields
            this.accountName = '';
            this.industry = '';
        })
        .catch(error => {

            // ❌ ERROR TOAST
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: error.body ? error.body.message : 'Something went wrong',
                    variant: 'error'
                })
            );
        });
    }
}