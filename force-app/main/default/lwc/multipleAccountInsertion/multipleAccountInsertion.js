import { LightningElement, track } from 'lwc';
import accountCreation from '@salesforce/apex/MultipleAccountCreatioin.createAccounts';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class MultipleAccountInsertion extends LightningElement {

    @track accountRecordList = [
        { rowId: this.generateRowId(), Name: '', Phone: '' }
    ];

    generateRowId() {
        return Date.now() + '_' + Math.random().toString(16).slice(2);
    }

    handleChange(event) {
        const { name, value } = event.target;
        const rowId = event.target.dataset.id;

        const index = this.accountRecordList.findIndex(r => r.rowId === rowId);
        if (index === -1) return;

        if (name === 'accName') {
            this.accountRecordList[index].Name = value;
        } else if (name === 'accPhone') {
            this.accountRecordList[index].Phone = value;
        }

        console.log('accountRecordList:', JSON.stringify(this.accountRecordList));
    }

    addRow() {
        this.accountRecordList = [
            ...this.accountRecordList,
            { rowId: this.generateRowId(), Name: '', Phone: '' }
        ];
        console.log('Add accountRecordList:', JSON.stringify(this.accountRecordList));
    }

    removeRow(event) {
        const rowId = event.target.dataset.id;

        this.accountRecordList = this.accountRecordList.filter(r => r.rowId !== rowId);
        console.log('Remove accountRecordList:', JSON.stringify(this.accountRecordList));
    }

    get btnDisabled(){
        return this.accountRecordList.length<=1;
    }

    saveRow() {
        if (this.validateInput()) {
            this.accountSaver();
        }
    }

    validateInput() {
        let isValid = true;
        this.template.querySelectorAll('lightning-input').forEach((item) => {
            if (!item.checkValidity()) {
                item.reportValidity();
                isValid = false;
            }
        });
        return isValid;
    }

    async accountSaver() {
        try {
            await accountCreation({ accountList: this.accountRecordList });
            this.showMessage('Success', 'Accounts Created Successfully!', 'success');
        } catch (error) {
            this.showMessage('Error', error?.body?.message || error.message, 'error');
        }
    }

    showMessage(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant,
                mode: 'dismissable'
            })
        );
    }
}