import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import { updateRecord } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
const COLUMNS = [
    { label: 'Account Name', fieldName: 'Name', type: 'text' , editable: true},
    { label: 'Industry', fieldName: 'Industry', type: 'text', editable: true },
    { label: 'Type', fieldName: 'Type', type: 'text' , editable: true},
    { label: 'Phone', fieldName: 'Phone', type: 'phone' , editable: true}
];

export default class AccountDatatable extends LightningElement {
    columns = COLUMNS;
    data;
    error;

    wiredResult;
   draftValues = [];
    @wire(getAccounts)
    wiredAccounts(result) {
        this.wiredResult = result;
        console.log('Wired result:', this.wiredResult );
        if (result.data) {
            this.data = result.data;
        }
    }
    async handleSave(event) {
           // Convert datatable draft values into record objects
         const records = event.detail.draftValues.slice().map((draftValue) => {
         const fields = Object.assign({}, draftValue);
         return { fields };
        });

   

        try {
            
           const recordUpdatePromises = records.map((record) => updateRecord(record));
           await Promise.all(recordUpdatePromises);


            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Accounts updated successfully',
                    variant: 'success'
                })
            );

            this.draftValues = [];
            await refreshApex(this.wiredResult);
        } catch (error) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error updating records',
                    message: error.body.message,
                    variant: 'error'
                })
            );
        }
    }
}
