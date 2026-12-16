document.addEventListener(
    "DOMContentLoaded",
    function () {

        const closeButton =
            document.getElementById(
                "closeCall"
            );


        // ==================================
        // CLOSE
        // ==================================

        if (closeButton) {

            closeButton.addEventListener(
                "click",
                function () {

                    if (
                        window.history.length > 1
                    ) {

                        window.history.back();

                    } else {

                        window.location.href =
                            "home.html";

                    }

                }
            );

        }

    }
);