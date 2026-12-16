document.addEventListener(
    "DOMContentLoaded",
    function () {


        // =========================================
        // ELEMENTS
        // =========================================

        const searchInput =
            document.getElementById(
                "productSearch"
            );


        const productCards =
            document.querySelectorAll(
                ".product-card"
            );


        const noResult =
            document.getElementById(
                "noResult"
            );


        // =========================================
        // PRODUCT SEARCH
        // =========================================

        searchInput.addEventListener(
            "input",
            function () {


                const searchValue =
                    this.value
                        .trim()
                        .toLowerCase();


                let found = 0;


                productCards.forEach(
                    function (card) {


                        const productName =
                            card
                                .dataset
                                .name
                                .toLowerCase();


                        if (
                            productName.includes(
                                searchValue
                            )
                        ) {

                            card.style.display =
                                "block";

                            found++;

                        } else {

                            card.style.display =
                                "none";

                        }


                    }
                );


                // No Result

                if (found === 0) {

                    noResult.style.display =
                        "block";

                } else {

                    noResult.style.display =
                        "none";

                }


            }
        );


        // =========================================
        // WISHLIST
        // =========================================

        const wishlistButtons =
            document.querySelectorAll(
                ".wishlist-btn"
            );


        wishlistButtons.forEach(
            function (button) {


                button.addEventListener(
                    "click",
                    function (event) {


                        event.preventDefault();

                        event.stopPropagation();


                        this.classList.toggle(
                            "active"
                        );


                        const icon =
                            this.querySelector("i");


                        if (
                            this.classList.contains(
                                "active"
                            )
                        ) {

                            icon.classList.remove(
                                "fa-regular"
                            );

                            icon.classList.add(
                                "fa-solid"
                            );

                        } else {

                            icon.classList.remove(
                                "fa-solid"
                            );

                            icon.classList.add(
                                "fa-regular"
                            );

                        }


                    }
                );


            }
        );


    }
);