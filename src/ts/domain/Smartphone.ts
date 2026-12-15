import Buyable from './Buyable';

export default class Smartphone implements Buyable {
    readonly isMultiple = true;

    constructor(
        readonly id: number,
        readonly name: string,
        readonly price: number,
    ) { }
}