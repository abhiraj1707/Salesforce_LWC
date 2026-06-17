import { LightningElement } from 'lwc';

export default class LifeCycleChildComponent extends LightningElement {

    constructor() {
        super();
        console.log('Called from Child Constructor');
    }

    connectedCallback() {
        console.log('Called received from Child Connected Callback');
    }

    renderedCallback() {
        console.log('Called received from Child Rendered Callback');
    }
    
    disconnectedCallback() {
        console.log('Called received from Child Disconnected Callback');
    }

    errorCallback() {
        console.log('Called received from Child Error Callback');
    }

}