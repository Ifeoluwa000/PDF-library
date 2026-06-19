// Get HTML elements
const search = document.getElementById("search");
const cards = document.querySelectorAll(".card");

const viewer = document.getElementById("viewer");
const pdfFrame = document.getElementById("pdfFrame");
const closeBtn = document.getElementById("closeBtn");

// Function to open a PDF
function openPDF(file) {
    pdfFrame.src = file;
    viewer.style.display = "flex";
}

// Close button
closeBtn.addEventListener("click", function () {
    viewer.style.display = "none";
    pdfFrame.src = "";
});

// Close when clicking outside the PDF
viewer.addEventListener("click", function (event) {
    if (event.target === viewer) {
        viewer.style.display = "none";
        pdfFrame.src = "";
    }
});

// Search function
search.addEventListener("keyup", function () {

    let searchValue = search.value.toLowerCase();

    cards.forEach(function(card){

        let text = card.textContent.toLowerCase();

        if(text.includes(searchValue)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});