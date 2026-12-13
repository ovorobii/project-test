let num = 5;

while (num < 6){
    console.log('123');
    num++
}

do {
    console.log('456');
    num++;
    
} while (num < 10)


for (num = 5; num < 10; num++){
    console.log('123');   
}


let str = '';
let strings = 5;
for(let i = 0; i < strings; i++){
//     *
//    ***
//   *****
//  *******
// *********
    // console.log('i:', i);
    
    for (let k = strings; k+1 > i; k--){
        str+= " "
    }


    for (let j = 0; j < (i+1) * 2 - 1;  j++){
        // console.log('j:', j);
        
        str+='*'
    }
    console.log(str);
    str='';
    
}