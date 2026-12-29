// // let num = 5;

// // while (num < 6){
// //     console.log('123');
// //     num++
// // }

// // do {
// //     console.log('456');
// //     num++;
    
// // } while (num < 10)


// // for (num = 5; num < 10; num++){
// //     console.log('123');   
// // }


// let str = '';
// let strings = 5;
// for(let i = 0; i < strings; i++){
// //     *
// //    ***
// //   *****
// //  *******
// // *********
//     // console.log('i:', i);
    
//     for (let k = strings; k+1 > i; k--){
//         str+= " "
//     }


//     for (let j = 0; j < (i+1) * 2 - 1;  j++){
//         // console.log('j:', j);
        
//         str+='*'
//     }
//     console.log(str);
//     str='';
    
// }


// let num = 40;

// num == 40 ? console.log('hello') : console.log('suck');


// switch(num){
//   case 39:
//     console.log('123');
//     break;
//   case 40:
//     console.log('456');
//     break;
//   default:
//     console.log('Error');
    
// }


// console.log( NaN || 2 || undefined ); // 2

// console.log( NaN || undefined ); // undefined 

// console.log( NaN && 2 && undefined ); // NaN


// console.log( 1 && 2 && 3 ); // 3


// console.log( !1 && 2 || !3 ); // false 


// console.log( 25 || null && !3 ); // 25 


// console.log( NaN || null || !3 || undefined || 5); // 5


// console.log( NaN || null && !3 && undefined || 5); // 5


// console.log( 5 === 5 && 3 > 1 || 5); // 5

// // const hamburger = 3;
// // const fries = 3;
// // const cola = 0;
// // const nuggets = 2;


// // if (hamburger === 3 && cola || fries === 3 && nuggets) {
// //    console.log('Done!')
// // }


// // let hamburger;
// // const fries = NaN;
// // const cola = 0;
// // const nuggets = 2;


// // if (hamburger || cola || fries === 3 || nuggets) {
// //    console.log('Done!')
// // }


// let hamburger;
// const fries = NaN;
// const cola = 0;
// const nuggets = 2;


// if (hamburger && cola || fries === 3 && nuggets) {
//    console.log('Done!')
// }



// console.log(null || 2 || undefined); // 2
// console.log(1 && null && 2); // null 
// console.log(null || 2 && 3 || 4); // 3

// const a = 0;
// const b = "0";
// const c = false;

// const result = a && b || c || b && 10; // 10
// console.log(result);


// console.log(!1 && 2 || !0 && "JS"); // "JS"
// console.log(!!"false" === !!"true"); // false



// const userVolume = 0;
// const defaultVolume = 50;

// const volumeWithOr = userVolume || defaultVolume; // 50
// const volumeWithNullish = userVolume ?? defaultVolume; // 0

// console.log(volumeWithOr, volumeWithNullish);


// let count = 0;
// const isReady = true;

// isReady || count++; // true
// console.log(count); // 0

// isReady && count++; 
// console.log(count); // 0


// functions

// function sum(a,b){
//     return a+b;
// }

// console.log(sum(5,6));



// const click = function(text){
//     console.log(text);
//     return 1;
// };

// console.log(click('clock'));


// const foo = (a,b,c) => { return a*b*c }

// console.log(foo(4,6,7));



// let str = 'bla bla car';

// console.log(str.indexOf('car'));

// console.log(str.slice(5,8));
// console.log(str.substring(5,8));

// console.log(str.substr(5,5));


// let num = '12.2424p[xxfsffdsf'; 
// let numTest = '12123123f1231321'
// console.log(parseInt(numTest))

