import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {

    setValue() {
        let inputValue = this.template.querySelector('lightning-input').value;
        this.template.querySelector('c-child-component').childProperty2 = inputValue;
    }

    emptyChildProperty() {
        this.template.querySelector('c-child-component').callChildMethod();
    }

    childMessage = 'No message received yet';

    storeMessage(event){
        console.log(event.detail);
        this.childMessage = event.detail;
    }

}