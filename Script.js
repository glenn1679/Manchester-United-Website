
// Select the theme button
const themeButton = document.querySelector("#theme-toggle");

// Listen for a button click
themeButton.addEventListener("click", function() {

    // Switch between light mode and dark mode
    document.body.classList.toggle("light-theme");

    // Update the button text
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "Switch to Dark Mode";
    } else {
        themeButton.textContent = "Switch to Light Mode";
    }

});
