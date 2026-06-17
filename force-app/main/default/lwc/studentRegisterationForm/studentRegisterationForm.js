import { LightningElement, track } from 'lwc';

export default class StudentRegisterationForm extends LightningElement {

    firstName = '';
    lastName = '';
    email = '';

    studentData = {};

    @track reactiveStudentData = {};

    handleFirstNameChange(event) {

        console.log('First Name is updating.');
        this.firstName = event.target.value;

        // this.studentData.firstName = event.target.value;
        // this.reactiveStudentData.firstName = event.target.value;
    }

    handleLastNameChange(event) {

        console.log('Last Name is updating.');
        this.lastName = event.target.value;

        // this.studentData.lastName = event.target.value;
        // this.reactiveStudentData.lastName = event.target.value;
    }

    handleEmailChange(event) {

        console.log('Email is updating.');
        this.email = event.target.value;

        // this.studentData.email = event.target.value;
        // this.reactiveStudentData.email = event.target.value;
    }
}