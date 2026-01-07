import { LightningElement } from 'lwc';

export default class ParentComp extends LightningElement {
    
    receivedMessage;

    handleChildData(event) {
        this.receivedMessage = event.detail;
    }

}