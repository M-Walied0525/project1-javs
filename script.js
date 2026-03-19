
var cardRating = document.querySelector(".one-card");
var cardThankYou = document.querySelector(".two-card");
var allNumbers = document.querySelectorAll(".numbers button");
var btnSubmit = document.querySelector(".submit-btn");
var resultText = document.querySelector(".rating-value");
var userChoice = 0;

allNumbers.forEach(function(btn) {
    btn.addEventListener("click", function(event) {
       
        userChoice = event.target.innerText;

      
        resetButtons();
        btn.style.backgroundColor = "hsl(217, 12%, 63%)";
        btn.style.color = "white";
    });
});


function resetButtons() {
    allNumbers.forEach(function(b) {
        b.style.backgroundColor = ""; 
        b.style.color = "";
    });
}


btnSubmit.addEventListener("click", function() {
    if (userChoice !== 0) {
        
        resultText.innerText = userChoice;

        cardRating.style.display = "none";
        cardThankYou.style.display = "flex"; 
    } else {
        alert("Please select a rating before submitting!");
    }
});