document.addEventListener('DOMContentLoaded', function () {


    /* =====================================================
       SIDE MENU
    ===================================================== */

    const menuButton =
        document.getElementById('servicesMenuBtn');

    const menuClose =
        document.getElementById('servicesMenuClose');

    const sideMenu =
        document.getElementById('servicesSideMenu');

    const menuOverlay =
        document.getElementById('servicesMenuOverlay');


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
       EXPERIENCE THE VIBE
    ===================================================== */

    const vibePoster =
        document.getElementById('vibePoster');

    const vibeVideo =
        document.getElementById('vibeVideo');

    const vibePlayButton =
        document.getElementById('vibePlayButton');


    let videoLoaded = false;


    function playVibeVideo() {

        if (videoLoaded || !vibeVideo) {
            return;
        }


        videoLoaded = true;


        /* YOUR YOUTUBE VIDEO */

        const youtubeVideoId =
            'JxtO2crpKT8';


        const iframe =
            document.createElement('iframe');


        /*
           HD quality request.

           Important:
           YouTube may still automatically select
           playback quality depending on connection,
           device and available source resolution.
        */

        iframe.src =
            'https://www.youtube.com/embed/' +
            youtubeVideoId +
            '?autoplay=1' +
            '&playsinline=1' +
            '&rel=0' +
            '&modestbranding=1' +
            '&vq=hd1080';


        iframe.title =
            'RAAVE Experience The Vibe';


        iframe.setAttribute(
            'allow',
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
        );


        iframe.setAttribute(
            'allowfullscreen',
            ''
        );


        /* =================================================
           HIDE POSTER
        ================================================= */

        if (vibePoster) {

            vibePoster.style.display =
                'none';

        }


        /* =================================================
           ADD VIDEO
        ================================================= */

        vibeVideo.innerHTML = '';

        vibeVideo.appendChild(
            iframe
        );


        vibeVideo.classList.add(
            'active'
        );

    }



    /* =====================================================
       CLICK POSTER
    ===================================================== */

    if (vibePoster) {

        vibePoster.addEventListener(
            'click',
            playVibeVideo
        );

    }



    /* =====================================================
       CLICK PLAY BUTTON
    ===================================================== */

    if (vibePlayButton) {

        vibePlayButton.addEventListener(
            'click',
            function (event) {

                event.preventDefault();

                event.stopPropagation();

                playVibeVideo();

            }
        );

    }



    /* =====================================================
       NEWSLETTER
    ===================================================== */

    const newsletterForm =
        document.getElementById(
            'newsletterForm'
        );


    const newsletterEmail =
        document.getElementById(
            'newsletterEmail'
        );


    if (newsletterForm) {

        newsletterForm.addEventListener(
            'submit',
            function (event) {

                event.preventDefault();


                if (!newsletterEmail) {
                    return;
                }


                const emailValue =
                    newsletterEmail.value.trim();


                if (emailValue === '') {
                    return;
                }


                alert(
                    'Thank you for joining RAAVE.'
                );


                newsletterEmail.value = '';

            }
        );

    }



    /* =====================================================
       ESC -> CLOSE MENU
    ===================================================== */

    document.addEventListener(
        'keydown',
        function (event) {

            if (event.key === 'Escape') {
                closeMenu();
            }

        }
    );

});