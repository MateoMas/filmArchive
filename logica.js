document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.pagina == null) {
        localStorage.pagina = 1;
    }

    let botonIzq = document.getElementById("paginaMenos");
    let botonDer = document.getElementById("paginaMas");

    if (localStorage.pagina == 1) {
        botonIzq.style.visibility = "hidden";
    }

    botonIzq.addEventListener("click", function() {
        if (localStorage.pagina > 1) {
            localStorage.pagina = parseInt(localStorage.pagina) - 1;
            location.reload();
        }
    });

    botonDer.addEventListener("click", function() {
        localStorage.pagina = parseInt(localStorage.pagina) + 1;
        location.reload();
    });

    fetch("https://api.themoviedb.org/3/movie/top_rated?api_key=9bc113acbea7b197dda38d16b98c4e3b&page=" + localStorage.pagina)
        .then(response => response.json())
        .then(data => {
            const main = document.querySelector('main');
            const movies = data.results;

            movies.slice(0, 5).forEach(movie => {
                const movieDiv = document.createElement('div');
                movieDiv.classList.add('movie');

                const title = document.createElement('h2');
                title.textContent = movie.title;

                const overview = document.createElement('p');
                overview.textContent = movie.overview;

                const poster = document.createElement('img');
                poster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
                poster.alt = movie.title;

                movieDiv.appendChild(poster);
                movieDiv.appendChild(title);
                movieDiv.appendChild(overview);

                main.appendChild(movieDiv);
            });
        })
        .catch(error => console.error('Error fetching movies:', error));
});
