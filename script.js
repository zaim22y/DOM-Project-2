/*
    STEP 1:
    Wait until the whole webpage is loaded.
    This is important so I can access all the elements.
*/
document.addEventListener("DOMContentLoaded", function () {

    /*
        STEP 2:
        I select the HTML elements: the box and the button.
        I use getElementById because they have IDs.
    */
    var colorBox = document.getElementById("color-box");
    var btn = document.getElementById("change-color-btn");

    /*
        STEP 3:
        Function to generate a random color.
        I will use hexadecimal colors like #A4F3B2
    */
    function getRandomColor() {
        var letters = "0123456789ABCDEF"; // all possible hex characters
        var color = "#"; // hex color always starts with #

        /*
            STEP 4:
            I need 6 characters to create the color.
            So I repeat the random selection 6 times.
        */
        for (var i = 0; i < 6; i++) {
            // select a random character from letters
            color += letters[Math.floor(Math.random() * 16)];
        }

        // return the final color (example: #3F9ACB)
        return color;
    }

    /*
        STEP 5:
        When the user clicks the button, change the box color.
    */
    btn.addEventListener("click", function () {

        // get a random color by calling the function
        var newColor = getRandomColor();

        // STEP 6: apply the new color to the box
        colorBox.style.backgroundColor = newColor;

        // Optional: show the color code in console (for learning)
        console.log("New color generated:", newColor);
    });
});