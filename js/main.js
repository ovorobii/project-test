let numberOfFilms = prompt("How many films did you watched?", '');
console.log(numberOfFilms);

const personalMovieDB = {
  count: null,
  movies: {},
  actors: {},
  genres: {},
  privat: false
};

if (numberOfFilms === null || numberOfFilms.trim() === '' || isNaN(numberOfFilms) || numberOfFilms < 0){
  personalMovieDB.count = null;
} else {
  personalMovieDB.count = +numberOfFilms;
}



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

  if (personalMovieDB.count === null) {console.log('Something went wrong');}
  else if (personalMovieDB.count < 10){ console.log('Watched a little number of films'); } 
  else if (personalMovieDB.count <= 30){ console.log("You are a casual viewer"); } 
  else if (personalMovieDB.count > 30){ console.log('You are a king of movies'); } 
console.log(personalMovieDB.count);

