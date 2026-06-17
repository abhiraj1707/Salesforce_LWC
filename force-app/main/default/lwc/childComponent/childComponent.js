import { api, LightningElement } from 'lwc';

export default class ChildComponent extends LightningElement {

    @api childProperty1;
    @api childProperty2;

    @api callChildMethod() {
        console.log('Child method got called');
        this.childProperty2 = '';
    }

    sendToParent(){
        console.log('Parent Method got called');

        const inputValue = this.template.querySelector('lightning-input').value;
        let evt = new CustomEvent('send', {detail: inputValue});
        this.dispatchEvent(evt);
    }
}