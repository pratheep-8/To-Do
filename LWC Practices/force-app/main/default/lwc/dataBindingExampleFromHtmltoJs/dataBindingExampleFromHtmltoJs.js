import { LightningElement } from 'lwc';

export default class DataBindingExampleFromHtmltoJs extends LightningElement {
    userName = '';
    handleChange(event){
        this.userName = event.target.value;
    }
}