let numberOfFilms = +prompt("How many films did you watched?", '');
console.log(numberOfFilms);

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: {},
  privat: false
};


for (let i = 0; i < 2; i++){
  let movie = prompt('One of last watched film?', '');
  let score = prompt('His score?', '');
  personalMovieDB.movies[movie] = score;
}

console.log(personalMovieDB);

let num = 40;

num == 40 ? console.log('hello') : console.log('suck');


switch(num){
  case 39:
    console.log('123');
    break;
  case 40:
    console.log('456');
    break;
  default:
    console.log('Error');
    
}


console.log( NaN || 2 || undefined ); // 2

console.log( NaN || undefined ); // undefined 

console.log( NaN && 2 && undefined ); // NaN


console.log( 1 && 2 && 3 ); // 3


console.log( !1 && 2 || !3 ); // false 


console.log( 25 || null && !3 ); // 25 


console.log( NaN || null || !3 || undefined || 5); // 5


console.log( NaN || null && !3 && undefined || 5); // 5


console.log( 5 === 5 && 3 > 1 || 5); // 5

// const hamburger = 3;
// const fries = 3;
// const cola = 0;
// const nuggets = 2;


// if (hamburger === 3 && cola || fries === 3 && nuggets) {
//    console.log('Done!')
// }


// let hamburger;
// const fries = NaN;
// const cola = 0;
// const nuggets = 2;


// if (hamburger || cola || fries === 3 || nuggets) {
//    console.log('Done!')
// }


let hamburger;
const fries = NaN;
const cola = 0;
const nuggets = 2;


if (hamburger && cola || fries === 3 && nuggets) {
   console.log('Done!')
}



console.log(null || 2 || undefined); // 2
console.log(1 && null && 2); // null 
console.log(null || 2 && 3 || 4); // 3

const a = 0;
const b = "0";
const c = false;

const result = a && b || c || b && 10; // 10
console.log(result);


console.log(!1 && 2 || !0 && "JS"); // "JS"
console.log(!!"false" === !!"true"); // false



const userVolume = 0;
const defaultVolume = 50;

const volumeWithOr = userVolume || defaultVolume; // 50
const volumeWithNullish = userVolume ?? defaultVolume; // 0

console.log(volumeWithOr, volumeWithNullish);


let count = 0;
const isReady = true;

isReady || count++; // true
console.log(count); // 0

!isReady && count++; // false
console.log(count); // 0