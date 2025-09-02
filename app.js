async function searchBooks() {
    const query = document.getElementById('search').value.trim();
    if (!query) return;
    // Use author search parameter to restrict results to books by the author
    const url = `https://openlibrary.org/search.json?author=${encodeURIComponent(query)}&limit=10`;
    const response = await fetch(url);
    const data = await response.json();
    displayResults(data.docs);
}

function displayResults(books) {
    const results = document.getElementById('results');
    results.innerHTML = '';
    if (!books.length) {
        results.innerHTML = "<p>No results found.</p>";
        return;
    }
    books.forEach(book => {
        const coverId = book.cover_i;
        const coverUrl = coverId
            ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
            : 'https://via.placeholder.com/128x192?text=No+Cover';

        const title = book.title || "No Title";
        const author = book.author_name ? book.author_name.join(', ') : "Unknown Author";
        const year = book.first_publish_year || "Unknown Year";
        const language = book.language ? book.language.join(', ') : "N/A";
        const editions = book.edition_count || "N/A";

        const bookHTML = `
            <div class="book-result">
                <img src="${coverUrl}" alt="Book Cover" width="96" height="144"/>
                <div>
                    <h3>${title}</h3>
                    <p><b>Author:</b> ${author}</p>
                    <p><b>Year:</b> ${year}</p>
                    <p><b>Language:</b> ${language}</p>
                    <p><b>Editions:</b> ${editions}</p>
                </div>
            </div>
        `;
        results.innerHTML += bookHTML;
    });
}
