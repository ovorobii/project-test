
let numberOfFilms;
const personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false
};


function start() {
  numberOfFilms = prompt("How many films did you watched?", '');
 
  while (numberOfFilms === null || numberOfFilms.trim() === '' || isNaN(numberOfFilms) || numberOfFilms < 0){
    numberOfFilms = prompt("How many films did you watched?", '');
  }

  personalMovieDB.count = +numberOfFilms;
  console.log(numberOfFilms);

 
}



// if (numberOfFilms === null || numberOfFilms.trim() === '' || isNaN(numberOfFilms) || numberOfFilms < 0){
//   personalMovieDB.count = null;
// } else {
//   personalMovieDB.count = +numberOfFilms;
// }



function rememberMyFilms() {
  for (let i = 0; i < 2; i++){
  let movie = prompt('One of last watched film?', '');
  if (movie === null || movie.length > 50 || movie.trim() === ''){
    i--;
    continue;
  } 

  let score = prompt('His score?', '');
  while (score === null ||  isNaN(score) || score.trim() === '' || score < 0) {
    score = prompt('His score?', '');
    console.log(typeof(score));
      
  }
  personalMovieDB.movies[movie] = +score;
  }
}



function detectMyLevel() {
  if (personalMovieDB.count === null) {console.log('Something went wrong');}
  else if (personalMovieDB.count < 10){ console.log('Watched a little number of films'); } 
  else if (personalMovieDB.count <= 30){ console.log("You are a casual viewer"); } 
  else if (personalMovieDB.count > 30){ console.log('You are a king of movies'); } 
  console.log(personalMovieDB.count);
}



function showMyDB() {
  if (!personalMovieDB.privat){
    console.log(personalMovieDB)
  }
}

function writeYourGenres(){
  for(let i = 0; i < 3; i++){
    let answer = prompt(`Your favourite genre by number ${i+1}`)
    while(answer === null || answer.trim() === '' || !isNaN(answer)){
      answer = prompt(`Your favourite genre by number ${i+1}`)
    }
    personalMovieDB.genres.push(answer)
  }
}

start();
rememberMyFilms();
detectMyLevel();
writeYourGenres();
showMyDB();