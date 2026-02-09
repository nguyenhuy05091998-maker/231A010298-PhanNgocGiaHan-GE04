const movies = [
    {
        title: "Titanic",
        year: 1997,
        genre: ["Romance", "Drama"],
        poster: "images/titanic.jpg",
        description: "Chuyện tình lãng mạn trên con tàu Titanic.",
        director: "James Cameron",
        actors: ["Leonardo DiCaprio", "Kate Winslet"]
    },
    {
        title: "The Avengers",
        year: 2012,
        genre: ["Action", "Sci-Fi"],
        poster: "images/the avengers.jpg",
        description: "Biệt đội siêu anh hùng giải cứu thế giới.",
        director: "Joss Whedon",
        actors: ["Robert Downey Jr.", "Chris Evans"]
    },
    {
        title: "Inception",
        year: 2010,
        genre: ["Sci-Fi", "Thriller"],
        poster: "images/inception.jpg",
        description: "Một kẻ trộm giấc mơ thực hiện nhiệm vụ cuối cùng.",
        director: "Christopher Nolan",
        actors: ["Leonardo DiCaprio", "Marion Cotillard"]
    },
    {
        title: "The Shawshank Redemption",
        year: 1994,
        genre: ["Drama"],
        poster: "images/the shawshank.jpg",
        description: "Câu chuyện về hy vọng và tình bạn trong tù.",
        director: "Frank Darabont",
        actors: ["Tim Robbins", "Morgan Freeman"]
    },
    {
        title: "Pulp Fiction",
        year: 1994,
        genre: ["Crime", "Drama"],
        poster: "images/pulp fiction.jpg",
        description: "Những câu chuyện đan xen về tội phạm và bạo lực.",
        director: "Quentin Tarantino",
        actors: ["John Travolta", "Samuel L. Jackson"]
    },
    {
        title: "The Dark Knight",
        year: 2008,
        genre: ["Action", "Crime"],
        poster: "images/the dark knight.jpg",
        description: "Batman đối đầu với Joker trong Gotham.",
        director: "Christopher Nolan",
        actors: ["Christian Bale", "Heath Ledger"]
    },
    {
        title: "Forrest Gump",
        year: 1994,
        genre: ["Drama", "Comedy"],
        poster: "images/forrest gump.jpg",
        description: "Hành trình cuộc đời của một người đàn ông đặc biệt.",
        director: "Robert Zemeckis",
        actors: ["Tom Hanks", "Robin Wright"]
    },
    {
        title: "The Matrix",
        year: 1999,
        genre: ["Action", "Sci-Fi"],
        poster: "images/the matrix.jpg",
        description: "Một hacker khám phá thực tế ảo.",
        director: "The Wachowskis",
        actors: ["Keanu Reeves", "Laurence Fishburne"]
    },
    {
        title: "Interstellar",
        year: 2014,
        genre: ["Sci-Fi", "Adventure"],
        poster: "images/interstellar.jpg",
        description: "Nhà khoa học du hành vũ trụ để cứu nhân loại.",
        director: "Christopher Nolan",
        actors: ["Matthew McConaughey", "Anne Hathaway"]
    },
    {
        title: "Parasite",
        year: 2019,
        genre: ["Thriller", "Drama"],
        poster: "images/parasite.jpg",
        description: "Gia đình nghèo xâm nhập vào nhà giàu.",
        director: "Bong Joon-ho",
        actors: ["Song Kang-ho", "Lee Sun-kyun"]
    }
];

const movieList = document.getElementById("movieList");
const genreList = document.getElementById("genreList");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const closeBtn = document.querySelector(".close");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const sidebar = document.getElementById("sidebar");

let selectedGenres = [];
let searchText = "";

// Render movies
function renderMovies() {
    movieList.innerHTML = "";
    const filtered = movies.filter(m =>
        (selectedGenres.length === 0 || selectedGenres.some(g => m.genre.includes(g))) &&
        m.title.toLowerCase().includes(searchText)
    );

    filtered.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";
        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title} Poster">
            <h4>${movie.title} (${movie.year})</h4>
        `;
        card.onclick = () => openModal(movie);
        movieList.appendChild(card);
    });
}

// Render genres
function renderGenres() {
    const genres = [...new Set(movies.flatMap(m => m.genre))];
    genres.forEach(g => {
        const label = document.createElement("label");
        label.innerHTML = `
            <input type="checkbox" value="${g}"> ${g}
        `;
        label.querySelector("input").onchange = e => {
            if (e.target.checked) selectedGenres.push(g);
            else selectedGenres = selectedGenres.filter(x => x !== g);
            renderMovies();
        };
        genreList.appendChild(label);
    });
}

// Debounce function
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Search event
searchInput.addEventListener("input", debounce(e => {
    searchText = e.target.value.toLowerCase();
    renderMovies();
}, 400));

// Modal functions
function openModal(movie) {
    modal.style.display = "block";
    document.getElementById("modalTitle").innerText = movie.title;
    document.getElementById("modalYear").innerText = `Năm: ${movie.year}`;
    document.getElementById("modalGenre").innerText = `Thể loại: ${movie.genre.join(", ")}`;
    document.getElementById("modalDirector").innerText = `Đạo diễn: ${movie.director}`;
    document.getElementById("modalActors").innerText = `Diễn viên: ${movie.actors.join(", ")}`;
    document.getElementById("modalDesc").innerText = movie.description;
    document.getElementById("modalPoster").src = movie.poster;
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
};

// Dark mode
const toggle = document.getElementById("themeToggle");
toggle.checked = localStorage.getItem("theme") === "dark";
if (toggle.checked) document.body.classList.add("dark-mode");

toggle.onchange = () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", toggle.checked ? "dark" : "light");
};

// Hamburger menu for mobile
hamburgerBtn.onclick = () => sidebar.classList.toggle("open");

// Initialize
renderGenres();
renderMovies();