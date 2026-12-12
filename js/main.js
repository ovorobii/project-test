let numberOfFilms = +prompt("How many films did you watched?", '');
console.log(numberOfFilms);

const personalMovieDB = {
  count: numberOfFilms,
  movies: {},
  actors: {},
  genres: {},
  privat: false
};
