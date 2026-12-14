let filterVisibleRows = [];
const miniSearch = new MiniSearch({
    fields: ['year', 'authors', 'title', 'type', 'publication'], 
    storeFields: ['htmlObject'],
    searchOptions: {
        prefix: true,
        boost: { title: 2 },
        fuzzy: 1
    }
});

/**
 * Filters the bibliography table by a specific dataset
 * @param {string} query The dataset we are filtering by
 */
function filterTable(query) {
    const trs = document
        .getElementById("bibliography-table")
        .getElementsByTagName("tbody")[0]
        .getElementsByTagName("tr");
    
    // Resets the list of the visible rows from the filter
    filterVisibleRows = [];
    let i = 0;

    // Filters have priority over searches, so we check all rows of the table
    for (const tr of trs) {
        const tds = tr.getElementsByTagName("td");

        // Checking the hidden dataset td (see _layouts/bibliography_table_row.html)
        if (query == "" || tds[tds.length - 1].textContent == query) {
            tr.style.display = "";

            filterVisibleRows.push({
                id: i,
                year: tds[0].textContent,
                authors: tds[2].textContent,
                title: tds[1].textContent,
                type: tds[3].textContent,
                publication: tds[4].textContent,
                htmlObject: tr
            });

            i++;
        }
        else {
            tr.style.display = "none";
        }
    }

    // If there's also an active search, re-initiate that
    if (document.getElementById("table-search").value != "") {
        searchTable();
    }
    else {
        updateNumEntries();
    }
}

/**
 * Searches all cells of the bibliography table for a string
 * @note Uses https://github.com/lucaong/minisearch for fuzzy searching
 */
function searchTable() {
    const searchTerm = document.getElementById("table-search").value;

    if (searchTerm == "") {
        for (const filterVisibleRow of filterVisibleRows) {
            filterVisibleRow.htmlObject.style.display = "";
        }
        updateNumEntries();
        return;
    }

    for (const filterVisibleRow of filterVisibleRows) {
        filterVisibleRow.htmlObject.style.display = "none";
    }

    miniSearch.removeAll();
    miniSearch.addAll(filterVisibleRows);
    let results = miniSearch.search(searchTerm);

    for (const result of results) {
        if (result.score > 0.7) {
            result.htmlObject.style.display = "";
        }
    }

    updateNumEntries();
}