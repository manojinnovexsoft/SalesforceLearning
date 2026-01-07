import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
export default class ButtonAccount extends LightningElement {

    accountName = '';
    accountId;
    handleAccountNameChange(event) {
        this.accountName = event.target.value;
    }

    createAccount() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.accountName;

        const recordInput = {
            apiName: ACCOUNT_OBJECT.objectApiName,
            fields
        };

        createRecord(recordInput)
            .then(account => {
                this.accountId = account.id;
                console.log('Account Created Id:', this.accountId);
            })
            .catch(error => {
                console.error('Error creating account:', error);
            });
    }

   // handleViewAccounts() {
        // Logic to navigate to the accounts list view
        //console.log('Navigating to accounts list view');
    //}
}