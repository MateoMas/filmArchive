document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.pagina == null) {
        localStorage.pagina = 1;
    }

    if (localStorage.actual == null) {
        localStorage.actual = 1;
    }

    let botonIzq = document.getElementById("paginaMenos");
    let botonDer = document.getElementById("paginaMas");

    if (localStorage.pagina == 1 && localStorage.actual == 1) {
        botonIzq.style.visibility = "hidden";
    }

    botonIzq.addEventListener("click", function () {
        if (localStorage.actual == 1) {
            localStorage.pagina = parseInt(localStorage.pagina) - 1;
            localStorage.actual = 4;
            location.reload();
        } else if (localStorage.actual > 1) {
            localStorage.actual = parseInt(localStorage.actual) - 1;
            location.reload();
        }
    });

    botonDer.addEventListener("click", function () {
        if (localStorage.actual == 4) {
            localStorage.pagina = parseInt(localStorage.pagina) + 1;
            localStorage.actual = 1;
            location.reload();
        } else if (localStorage.actual < 4) {
            localStorage.actual = parseInt(localStorage.actual) + 1;
            location.reload();
        }
    });


    fetch("https://api.themoviedb.org/3/movie/top_rated?api_key=9bc113acbea7b197dda38d16b98c4e3b&page=" + localStorage.pagina)
        .then(response => response.json())
        .then(async data => {
            const main = document.querySelector('main');
            const movies = data.results;

            const lista = movies.slice((5 * (localStorage.actual - 1)), (5 * localStorage.actual));

            for (const movie of lista) {
                const movieDiv = document.createElement('div');
                movieDiv.classList.add('movie');

                const title = document.createElement('h2');
                title.textContent = movie.title;

                const overview = document.createElement('p');
                overview.textContent = "Traduciendo...";
                traducir(movie.overview).then(trad => {
                    overview.textContent = trad;
                });

                const poster = document.createElement('img');
                poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
                poster.alt = movie.title;

                const boton = document.createElement('button');
                boton.textContent = "Ver detalles";
                boton.addEventListener('click', function () {
                    mostrarDetalles(movie.id);
                });

                movieDiv.appendChild(poster);
                movieDiv.appendChild(title);
                movieDiv.appendChild(overview);
                movieDiv.appendChild(boton);

                main.appendChild(movieDiv);
            }
        })
        .catch(error => console.error('Error fetching movies:', error));
});

function mostrarDetalles(movieId) {

    const main = document.querySelector('main');
    main.innerHTML = '';
    fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=9bc113acbea7b197dda38d16b98c4e3b`)
        .then(response => response.json())
        .then(async movie => {
            const detallesDiv = document.createElement('article');
            detallesDiv.classList.add('detalles');
            const title = document.createElement('h2');
            title.textContent = movie.title;
            title.classList.add('div2');
            const overview = document.createElement('p');
            overview.classList.add('div3');
            overview.textContent = "Traduciendo...";
            traducir(movie.overview).then(trad => {
                overview.textContent = trad;
            });
            const poster = document.createElement('img');
            poster.classList.add('div1');
            poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
            poster.alt = movie.title;
            const releaseDate = document.createElement('p');
            releaseDate.classList.add('div4');
            releaseDate.textContent = `Fecha de lanzamiento: ${movie.release_date}`;
            const rating = document.createElement('p');
            rating.classList.add('div5');
            rating.textContent = `Calificación: ${movie.vote_average}`;
            detallesDiv.appendChild(poster);
            detallesDiv.appendChild(title);
            detallesDiv.appendChild(overview);
            detallesDiv.appendChild(releaseDate);
            detallesDiv.appendChild(rating);
            main.appendChild(detallesDiv);
            cambiarBotones();
        });
}

function cambiarBotones() {
    let botonIzq = document.getElementById("paginaMenos");
    let botonDer = document.getElementById("paginaMas");
    botonIzq.style.visibility = "hidden";
    botonDer.innerHTML = "Volver a la lista";
    botonDer.removeEventListener("click", function () { });
    botonDer.addEventListener("click", function () {
        if (localStorage.actual == 1) {
            localStorage.pagina = parseInt(localStorage.pagina) - 1;
            localStorage.actual = 4;
        } else if (localStorage.actual > 1) {
            localStorage.actual = parseInt(localStorage.actual) - 1;
        }
        location.reload();
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const tituloPrincipal = document.getElementById("tituloPrincipal");
    tituloPrincipal.addEventListener("click", function () {
        localStorage.pagina = 1;
        localStorage.actual = 1;
        location.reload();
    });
});

async function traducir(texto) {
    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=es&dt=t&q=${encodeURIComponent(texto)}`);
    const data = await res.json();

    return data[0].map(fragmento => fragmento[0]).join("");
}