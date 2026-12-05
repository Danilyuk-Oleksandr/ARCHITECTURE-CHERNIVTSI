document.addEventListener("DOMContentLoaded", () => {
    const comparison = document.getElementById("comparisonWidget");
    const range = document.getElementById("comparisonRange");

    if (!comparison || !range) return;

    function updateComparison() {
        comparison.style.setProperty("--split", `${range.value}%`);
    }

    range.addEventListener("input", updateComparison);
    updateComparison();
});
