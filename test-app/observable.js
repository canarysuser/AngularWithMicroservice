import {filter, map, Observable, of, pipe, reduce } from "rxjs";

let numbers = of(1,2,3,4,5,6,7,8,9,10); 
numbers.subscribe(
    (value)=>{console.log(value); console.log('Next item:')}, 
    (err) => console.log(err), 
    ()=>console.log('done')
);

let result = numbers.pipe(
    filter((value,index)=>value%2==0),
    map((value,index)=>value+10),
    reduce((acc, value)=>acc+=value)
);
