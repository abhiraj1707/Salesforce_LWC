import { LightningElement } from 'lwc';

export default class LifecycleHooksExample extends LightningElement {

    isvisible = true;

    constructor(){

        super();

        console.log('Call received from Constructor');

    }
    connectedCallback(){

        console.log('Call received from connectedCallback');

    }
    renderedCallback(){

        console.log('Call received from renderedCallback');

    }
    handleClick(){

        if(this.isvisible == true){

            this.isvisible = false;

        } else {

            this.isvisible = true;
        }

    }

}