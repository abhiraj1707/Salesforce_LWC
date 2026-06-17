import { api, LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {

    @api childProperty1;
    @api childProperty2;

    @api callChildMethod() {
        console.log('Child method got called');
        this.childProperty2 = '';
    }

}