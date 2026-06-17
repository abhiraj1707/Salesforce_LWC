import { LightningElement, wire } from 'lwc';
import getHighRevenueAccountRecords from '@salesforce/apex/AccountController.getHighRevenueAccountRecords';

export default class HighRevenueAccounts extends LightningElement {

    accountsToDisplay = [];
    countOfRecords = 5;

    @wire(getHighRevenueAccountRecords, { count: '$countOfRecords' })
    getAccountsHandler(response) {

        const { data, error } = response;

        if (error) {
            console.error(error);
            return;
        }

        if (data) {
            this.accountsToDisplay = data;
        }
    }
}