document.addEventListener('DOMContentLoaded', function () {

    /* =====================================================
       SIDE MENU
    ===================================================== */

    const menuButton = document.getElementById('limitedMenuBtn');
    const menuClose = document.getElementById('limitedMenuClose');
    const sideMenu = document.getElementById('limitedSideMenu');
    const menuOverlay = document.getElementById('limitedMenuOverlay');


    function openMenu() {

        if (sideMenu) {
            sideMenu.classList.add('open');
        }

        if (menuOverlay) {
            menuOverlay.classList.add('open');
        }

        document.body.style.overflow = 'hidden';
    }


    function closeMenu() {

        if (sideMenu) {
            sideMenu.classList.remove('open');
        }

        if (menuOverlay) {
            menuOverlay.classList.remove('open');
        }

        document.body.style.overflow = '';
    }


    if (menuButton) {
        menuButton.addEventListener('click', openMenu);
    }


    if (menuClose) {
        menuClose.addEventListener('click', closeMenu);
    }


    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMenu);
    }



    /* =====================================================
       IMAGE ERROR
    ===================================================== */

    const images = document.querySelectorAll(
        '.lim-hero img, .grid img, .editorial img'
    );


    images.forEach(function (image) {

        image.addEventListener('error', function () {

            console.error(
                'RAAVE image not found:',
                image.getAttribute('src')
            );

            image.classList.add('image-error');
        });

    });



    /* =====================================================
       NEWSLETTER
    ===================================================== */

    const newsletterForm =
        document.getElementById('newsletterForm');


    if (newsletterForm) {

        newsletterForm.addEventListener(
            'submit',
            function (event) {

                event.preventDefault();

                const email =
                    document.getElementById('newsletterEmail');

                if (!email || email.value.trim() === '') {
                    return;
                }

                alert('Thank you for joining RAAVE.');

                email.value = '';
            }
        );

    }

});

// ================================
// IMAGE CLICK ZOOM
// ================================

document.querySelectorAll("figure img").forEach(function (img) {

    img.addEventListener("click", function () {
        this.classList.toggle("image-zoomed");
    });

});