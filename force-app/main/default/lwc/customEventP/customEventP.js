import { LightningElement,track} from 'lwc';

export default class CustomEventP extends LightningElement {
@track parentAccounts = [];
@track receivedAccounts;

    sendToChild() {
        this.parentAccounts = [
            { id: 1, name: 'ABC Corp', type: 'Customer' },
            { id: 2, name: 'XYZ Ltd', type: 'Partner' }
        ];
    }

    handleChildData(event) {
        this.receivedAccounts = event.detail;
        console.log('Received from child:', JSON.stringify(this.receivedAccounts));
    }

}