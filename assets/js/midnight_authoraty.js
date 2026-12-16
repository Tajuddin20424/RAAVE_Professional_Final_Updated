document.addEventListener(
    "DOMContentLoaded",
    function () {

        const searchInput =
            document.getElementById(
                "searchInput"
            );

        const searchForm =
            document.getElementById(
                "searchForm"
            );

        const searchClose =
            document.getElementById(
                "searchClose"
            );


        // ==================================
        // SEARCH
        // Enter / search icon / arrow -> form submit hoy.
        // HTML form nijei
        // midnight-authority1.html?search=... e niye jay.
        // JS sudhu khali search atkay.
        // ==================================

        searchForm.addEventListener(
            "submit",
            function (e) {

                const value =
                    searchInput.value.trim();

                if (!value) {

                    e.preventDefault();

                    searchInput.focus();

                    return;
                }

                // Shuru/sesher space bad diye pathabe
                searchInput.value = value;

            }
        );


        // ==================================
        // POPULAR SEARCH
        // ==================================

        document
            .querySelectorAll(
                ".popular-links a"
            )
            .forEach(
                function (link) {

                    link.addEventListener(
                        "click",
                        function (e) {

                            /*
                            Limited 20-এর real link
                            কাজ করতে দিব
                            */

                            if (
                                this.getAttribute("href")
                                !== "#"
                            ) {

                                return;

                            }


                            e.preventDefault();


                            searchInput.value =
                                this
                                    .textContent
                                    .trim();


                            searchInput.focus();
                            searchInput.setSelectionRange(
                                searchInput.value.length,
                                searchInput.value.length
                            );

                        }
                    );

                }
            );


        // ==================================
        // CLOSE
        // Search jodi onno page er upor theke nama panel e
        // (iframe) khola thake: panel ta upore uthe bondho hoy.
        // Na hole age er motoi: pichoner page e fire jay.
        // ==================================

        searchClose.addEventListener(
            "click",
            function () {

                if (window.self !== window.top) {

                    window.parent.postMessage(
                        "raave-search-close",
                        "*"
                    );

                    return;

                }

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


        // ==================================
        // FOCUS
        // ==================================

        searchInput.focus();

    }
);