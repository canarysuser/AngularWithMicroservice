//FILE:  product.ts 
export class Product {
    //Fields 
    //Constructor 

    //Fields+Constructor 
    constructor(
        public productId:number, 
        public productName:string, 
        public unitsInStock:number, 
        public unitPrice: number,
        public discontinued: boolean, 
        public categoryId: number
    ) { }

}