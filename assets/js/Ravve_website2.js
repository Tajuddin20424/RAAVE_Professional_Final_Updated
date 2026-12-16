document.addEventListener("DOMContentLoaded", function () {

    const content =
        document.querySelector(".welcome-content");


    if (!content) {
        return;
    }


    // Starting position
    content.style.opacity = "0";

    content.style.transform =
        "translateY(8px)";


    // Smooth show
    setTimeout(function () {

        content.style.transition =
            "opacity 0.5s ease, transform 0.5s ease";

        content.style.opacity = "1";

        content.style.transform =
            "translateY(0)";

    }, 100);

});