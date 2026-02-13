import { LightningElement, track } from 'lwc';
import sendEmailToUsers from '@salesforce/apex/MultiUserEmailController.sendEmailToUsers';
import searchUsers from '@salesforce/apex/MultiUserEmailController.searchUsers';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class MultiUserMessage extends LightningElement {

    @track isModalOpen = false;
    @track users = [];
    @track selectedUsers = [];
    subject = '';
    message = '';

    openModal() {
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    handleSearch(event) {
        const searchKey = event.target.value;

        searchUsers({ searchKey })
            .then(result => {
                this.users = result;
            });
    }

    get userOptions() {
        return this.users.map(user => {
            return { label: user.Name, value: user.Id };
        });
    }

    handleUserChange(event) {
        this.selectedUsers = event.detail.value;
    }

    handleSubject(event) {
        this.subject = event.target.value;
    }

    handleMessage(event) {
        this.message = event.target.value;
    }

    sendEmail() {
        sendEmailToUsers({
            userIds: this.selectedUsers,
            subject: this.subject,
            body: this.message
        })
        .then(() => {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Email sent successfully',
                    variant: 'success'
                })
            );
            this.closeModal();
        })
        .catch(error => {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: error.body.message,
                    variant: 'error'
                })
            );
        });
    }
}
