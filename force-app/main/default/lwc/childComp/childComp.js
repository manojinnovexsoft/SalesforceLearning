import { LightningElement ,api} from 'lwc';

export default class ChildComp extends LightningElement {
    @api message = '';

    handleChange(event) {
        this.message = event.target.value;
    }

    sendToParent() {
        const customEvent = new CustomEvent('senddata', {
            detail: this.message
        });
        this.dispatchEvent(customEvent);
    }
}