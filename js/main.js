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
  if (movie === null || movie.length > 50 || movie.trim() == ''){
    i--;
    continue;
  } 

  let score = prompt('His score?', '');
  while (score === null || !score || isNaN(score)) {
    score = prompt('His score?', '');
    console.log(typeof(score));
      
  }
  personalMovieDB.movies[movie] = +score;
  }

  
console.log(personalMovieDB);

