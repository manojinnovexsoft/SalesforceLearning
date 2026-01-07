import { LightningElement } from 'lwc';
export default class ParentInputComp extends LightningElement {
    accountId;
    accountName;
    industry;

    // 🔹 Child → Parent
    handleAccountCreated(event) {
        const detail = event.detail;
        this.accountId = detail.accountId;
        this.accountName = detail.accountName;
        this.industry = detail.industry;
    }
}