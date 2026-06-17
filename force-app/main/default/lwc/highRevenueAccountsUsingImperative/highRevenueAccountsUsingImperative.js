import { LightningElement } from 'lwc';
import getHighRevenueAccountRecords from '@salesforce/apex/AccountController.getHighRevenueAccountRecords';

export default class HighRevenueAccountsUsingImperative extends LightningElement {
    accountsToDisplay = [];
    countOfRecords = 5;

    connectedCallback() {

        // Imperative approach to call Apex method
        getHighRevenueAccountRecords({ count: this.countOfRecords }).then(response => {
            console.log('Response using Imperative approach: ', response);
            this.accountsToDisplay = response;
        }).catch(error => {
            console.error('Error using Imperative approach: ', error);
        })
    }

    setCount(event) {
        console.log('Value', event.target.value);
        let inputValue = event.target.value;
        if (inputValue == '') return;
        this.countOfRecords = inputValue;
        getHighRevenueAccountRecords({ count: this.countOfRecords }).then(response => {
            console.log('Response using Imperative approach: ', response);
            this.accountsToDisplay = response;
        }).catch(error => {
            console.error('Error using Imperative approach: ', error);
        })
    }
}