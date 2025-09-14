const bannerElem = document.querySelector(".banner__wrapper");
let moviesWithBanner = [];
const buttonPrevElem = document.querySelector(".banner .arrow-prev");
const buttonNextElem = document.querySelector(".banner .arrow-next");

let bannerI = 0;
let interval;

const setBanner = () => {
  if (moviesWithBanner.length)
    bannerElem.style.backgroundImage = `url(${moviesWithBanner[bannerI].bannerImage})`;
};

const slideNext = () => {
  if (bannerI < moviesWithBanner.length - 1) bannerI++;
  else bannerI = 0;

  setBanner();
};

const autoSlide = () => {
  interval = setInterval(slideNext, 3000);
};

buttonNextElem.addEventListener("click", () => {
  clearInterval(interval);
  autoSlide();
  slideNext();
});

buttonPrevElem.addEventListener("click", () => {
  clearInterval(interval);
  autoSlide();
  if (bannerI <= 0) bannerI = moviesWithBanner.length - 1;
  else bannerI--;

  setBanner();
});

const moviesWrapperElem = document.querySelector(".movies__inner");

const setMovies = (movies) => {
  moviesWithBanner = movies.filter((movie) => movie.bannerImage);
  setBanner();
  autoSlide();

  movies.forEach((movie, i) => {
    moviesWrapperElem.innerHTML += `
          <div id="movie${i}" class="movie">
            <div style="background-image: url(${
              movie.cardImage
            })" class="movie__image">
              <div class="rating">${movie.rating}</div>
            </div>
            <div class="movie__info">
              <h3>${movie.name}</h3>
              <div class="stars">
                ${Array.from({ length: movie.rating })
                  .map(() => `<img src="icons/star.png" alt="star" />`)
                  .join("")}
                    ${Array.from({ length: 5 - movie.rating })
                      .map(
                        () => `<img src="icons/star-empty.png" alt="star" />`
                      )
                      .join("")}
              </div>
              <p>
               ${movie.description}
              </p>
              <div class="movie__item">
                <span class="movie__item-title">Дата выхода:</span>
                <span>${movie.releaseDate}</span>
              </div>
              <div class="movie__item">
                <span class="movie__item-title">Жанр:</span>
                <span>${movie.genres.join(", ")}</span>
              </div>
            </div>
          </div>`;
  });
};

const getMovies = () => {
  const xhr = new XMLHttpRequest(); // 1. Создать xhr запрос
  xhr.open("GET", "data.json"); // 2. Указать метод запроса и endpoint (ссылку)
  xhr.setRequestHeader("Content-type", "application/json"); // 3. Указать заголовки запроса
  xhr.send(); // 4. Отправить запрос

  // 5. Обработать данные после запроса
  xhr.onload = () => {
    setMovies(JSON.parse(xhr.response));
  };
  // console.log(xhr);
  
};
getMovies();


const modal = document.querySelector('.modal')

const btncross = document.querySelector('.cross')


setTimeout(() => {
  modal.style.display = 'block'
}, 10000)

btncross.addEventListener('click', () => {
  modal.style.display = 'none'
}
)


window.addEventListener('scroll', () => {
  const scrollpos = window.innerHeight + window.scrollY
  const pagehigh = document.documentElement.scrollHeight
  if(scrollpos >= pagehigh ) {
    modal.style.display = 'block'
  }
})

const getinfo = () => {
  const info = new XMLHttpRequest(); 
  info.open("GET", "info.json"); 
  info.setRequestHeader("Content-type", "application/json");
  
  info.send(); 

  info.onload = () => {
    setMovies(JSON.parse(info.response));
  };
  
  console.log(info); 
};
getinfo();


