document.addEventListener("DOMContentLoaded", function () {

    const content =
        document.querySelector(".welcome-content");


    if (!content) {
        return;
    }


    // START
    content.style.opacity = "0";

    content.style.transform =
        "translateY(8px)";


    // SHOW
    setTimeout(function () {

        content.style.transition =
            "opacity 0.5s ease, transform 0.5s ease";

        content.style.opacity = "1";

        content.style.transform =
            "translateY(0)";

    }, 100);

});