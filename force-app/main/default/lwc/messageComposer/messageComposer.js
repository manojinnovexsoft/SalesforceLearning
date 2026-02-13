import { LightningElement, track } from 'lwc';
import searchUsers from '@salesforce/apex/MessageController.searchUsers';
import sendMessage from '@salesforce/apex/MessageController.sendMessage';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class MessageComposer extends LightningElement {

    @track showModal = false;
    @track selectedUsers = [];
    @track files = [];

    subject = '';
    message = '';
    isSending = false;

    formats = [
        'bold','italic','underline',
        'strike','list','link',
        'color','background'
    ];

    openModal() {
        this.showModal = true;
    }

    closeModal() {
        this.resetForm();
        this.showModal = false;
    }

    resetForm(){
        this.selectedUsers = [];
        this.files = [];
        this.subject = '';
        this.message = '';
    }

    handleSearch(event) {

        const keyword = event.target.value;

        if(keyword.length < 2) return;

        searchUsers({ keyword })
            .then(result => {
                if(result.length > 0){

                    const user = result[0];

                    if(!this.selectedUsers.some(u => u.Id === user.Id)){
                        this.selectedUsers = [...this.selectedUsers, user];
                    }
                }
            });
    }

    get selectedPills(){
        return this.selectedUsers.map(user => {
            return {
                label: user.Name,
                name: user.Id
            };
        });
    }

    removeUser(event){
        const id = event.detail.item.name;
        this.selectedUsers =
            this.selectedUsers.filter(u => u.Id !== id);
    }

    handleSubject(event){
        this.subject = event.target.value;
    }

    handleMessage(event){
        this.message = event.target.value;
    }

    // FIXED FILE HANDLING
    handleFileChange(event){

        const fileList = event.target.files;

        const promises = [];

        Array.from(fileList).forEach(file => {

            if(file.size > 5000000){
                this.showToast(
                    'Error',
                    'Each file must be less than 5MB',
                    'error'
                );
                return;
            }

            promises.push(this.readFile(file));
        });

        Promise.all(promises)
            .then(results => {
                this.files = [...this.files, ...results];
            })
            .catch(error => {
                console.error(error);
            });
    }

    readFile(file){

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => {
                const base64 = reader.result.split(',')[1];

                resolve({
                    fileName: file.name,
                    base64Data: base64
                });
            };

            reader.onerror = error => reject(error);

            reader.readAsDataURL(file);
        });
    }

    removeFile(event){
        const name = event.target.dataset.name;
        this.files =
            this.files.filter(f => f.fileName !== name);
    }

    sendEmail(){

        if(this.selectedUsers.length === 0){
            this.showToast('Error',
                'Select at least one recipient',
                'error');
            return;
        }

        if(this.files.some(f => !f.base64Data)){
            this.showToast('Error',
                'Please wait for files to finish loading',
                'error');
            return;
        }

        this.isSending = true;

        const userIds =
            this.selectedUsers.map(u => u.Id);

        sendMessage({
            userIds: userIds,
            subject: this.subject,
            body: this.message,
            files: this.files
        })
        .then(() => {
            this.showToast(
                'Success',
                'Message sent successfully',
                'success'
            );
            this.closeModal();
        })
        .catch(error => {
            this.showToast(
                'Error',
                error?.body?.message || 'Unknown error',
                'error'
            );
        })
        .finally(() => {
            this.isSending = false;
        });
    }

    showToast(title, message, variant){
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }
}
