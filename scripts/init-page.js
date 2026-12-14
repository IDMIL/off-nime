// This script initializes various page elements that require the bibliography table to be fully loaded.

document.addEventListener("DOMContentLoaded", function () {
    const table = document.getElementById("bibliography-table");

    if (table) {
        // console.log("Table loaded, initializing page...");
        initPage();
    }
});

function initPage() {
    initMinMaxYears();
    initNumEntries();
    filterTable('');
}