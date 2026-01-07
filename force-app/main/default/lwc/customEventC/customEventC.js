import { LightningElement ,api} from 'lwc';

export default class CustomEventC extends LightningElement {
 @api accountList; // Parent → Child

    sendToParent() {
        // modify data before sending back
        const updatedAccounts = this.accountList.map(acc => {
            return { ...acc, type: 'Updated-' + acc.type };
        });

        const customEvent = new CustomEvent('sendaccounts', {
            detail: updatedAccounts
        });

        this.dispatchEvent(customEvent);
    }
}