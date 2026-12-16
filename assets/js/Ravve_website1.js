document.addEventListener(
    "DOMContentLoaded",
    function () {

        const content =
            document.querySelector(
                ".welcome-content"
            );


        if (!content) {
            return;
        }


        content.style.opacity = "0";

        content.style.transform =
            "translateY(10px)";


        setTimeout(
            function () {

                content.style.transition =
                    "opacity 0.6s ease, transform 0.6s ease";

                content.style.opacity = "1";

                content.style.transform =
                    "translateY(0)";

            },
            100
        );

    }
);