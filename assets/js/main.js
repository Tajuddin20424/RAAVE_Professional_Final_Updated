/* =========================================================
   RAAVE WEBSITE
   MAIN JAVASCRIPT
========================================================= */

/* =========================================================
   VIDEO SUPER FAST START
   Page khulle-i (DOMContentLoaded er jonno opekkha na kore)
   YouTube video er iframe boshano hoy ar YouTube API load shuru hoy.
   Tai video ar API eksathe load hoy, video onek druto chalu hoy.
   (Nicher "VIDEO (FULL SCREEN, LV STYLE)" code pore ei iframe-ke
   control kore: pause/play, sound, porda, loop - sob age er moto.)
   MP4 (data-video-src) thakle eta kichu kore na.
========================================================= */

(function () {

    "use strict";

    var box = document.getElementById("videoContainer");
    var holder = document.getElementById("youtubePlayer");

    if (!box || !holder || holder.tagName === "IFRAME" || box.dataset.videoSrc) return;

    var id = box.dataset.videoId || "cDVoOOeUmZY";

    var params = {
        autoplay: 1,
        mute: 1,
        controls: 0,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        cc_load_policy: 0,
        cc_lang_pref: "zz",
        enablejsapi: 1,
        start: Math.floor(parseFloat(box.dataset.videoStart) || 0)
    };

    if (location.protocol.indexOf("http") === 0) {
        params.origin = location.origin;
    }

    var query = Object.keys(params).map(function (k) {
        return k + "=" + encodeURIComponent(params[k]);
    }).join("&");

    var frame = document.createElement("iframe");

    frame.id = "youtubePlayer";
    frame.title = "RAAVE Video";
    frame.src = "https://www.youtube.com/embed/" + id + "?" + query;
    frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    frame.setAttribute("frameborder", "0");
    frame.setAttribute("fetchpriority", "high");

    holder.replaceWith(frame);

    /* PORDA = VIDEO ER CHOBI: kalo porda na, video er nijer thumbnail.
       Tai page khullei video er chobi dekha jay, kalo kichu na,
       ar video chalu hole chobi soriye video dekhay. */
    var veil = box.querySelector(".video-veil");
    if (veil) (function () {
        veil.style.transition = "opacity 0.35s ease";

        /* data-video-poster="none" dile kono chobi na (kalo porda).
           data-video-poster="assets/images/x.png" dile nijer chobi.
           data-video-start thakle majher frame er chobi (nicher code). */
        var poster = (box.dataset.videoPoster || "").trim();
        if (poster === "none") return;
        /* data-video-poster="frame": YouTube er main chobite lekha/logo
           thakle (jemon "DOLCE & GABBANA"), video-r majher frame er
           chobi neya hoy - lekha chara. */
        var useFrame = poster === "frame";
        if (poster && !useFrame) {
            veil.style.background = "#000 url(\"" + poster + "\") center / cover no-repeat";
            return;
        }

        /* Sob video te boro chobi (maxresdefault) thake na: na thakle
           YouTube 120x90 er dhushor "..." chobi dey (seta dekhano jabe na).
           Tai ek ek kore try: boro -> majhari -> choto. Asol chobi
           pele tobei boshano hoy; tar age porda kalo-i thake.
           Shurur lekha bad dewa video (data-video-start): YouTube er main
           chobite title lekha thake, tai video-r MAJHER frame er chobi
           (maxres2 / sd2 / hq2) neya hoy - lekha chara. */
        var sizes = (params.start > 0 || useFrame)
            ? ["maxres2", "sd2", "hq2"]
            : ["maxresdefault", "sddefault", "hqdefault"];
        var tryThumb = function (i) {
            if (i >= sizes.length) return;
            var img = new Image();
            img.onload = function () {
                if (img.naturalWidth <= 120) { tryThumb(i + 1); return; }   /* dhushor "..." chobi */
                /* sd/hq chobir upor-niche kalo patti thake: cover + center e kete jay */
                veil.style.background = "#000 url(" + img.src + ") center / cover no-repeat";
            };
            img.onerror = function () { tryThumb(i + 1); };
            img.src = "https://i.ytimg.com/vi/" + id + "/" + sizes[i] + ".jpg";
        };
        tryThumb(0);
    })();

    /* YouTube API o ekhoni load shuru */
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        var api = document.createElement("script");
        api.src = "https://www.youtube.com/iframe_api";
        api.async = true;
        document.head.appendChild(api);
    }

})();


document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const body = document.body;


    /* =====================================================
       SIDE MENU
    ===================================================== */

    const menuButton =
        document.getElementById("menuButton");

    const menuOverlay =
        document.getElementById("menuOverlay");

    const closeMenu =
        document.getElementById("closeMenu");


    function openMenu() {

        if (!menuOverlay) return;

        menuOverlay.classList.add("active");

        body.classList.add("no-scroll");

    }


    function hideMenu() {

        if (!menuOverlay) return;

        menuOverlay.classList.remove("active");

        body.classList.remove("no-scroll");

    }


    if (menuButton) {

        menuButton.addEventListener(
            "click",
            function () {

                openMenu();

            }
        );

    }


    if (closeMenu) {

        closeMenu.addEventListener(
            "click",
            function () {

                hideMenu();

            }
        );

    }


    /*
       Overlay-এর বাইরে click করলে
       menu close হবে
    */

    if (menuOverlay) {

        menuOverlay.addEventListener(
            "click",
            function (event) {

                if (event.target === menuOverlay) {

                    hideMenu();

                }

            }
        );

    }


    /*
       Menu link click করলে
       menu automatically close
    */

    const menuLinks =
        document.querySelectorAll(
            ".menu-links a"
        );


    menuLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                hideMenu();

            }
        );

    });



    /* =====================================================
       SEARCH
    ===================================================== */

    const searchButton =
        document.getElementById("searchButton");

    const searchOverlay =
        document.getElementById("searchOverlay");

    const closeSearch =
        document.getElementById("closeSearch");

    const searchInput =
        document.querySelector(
            ".search-input-wrap input"
        );


    function openSearch() {

        if (!searchOverlay) return;


        searchOverlay.classList.add(
            "active"
        );


        body.classList.add(
            "no-scroll"
        );


        /*
           Search open হওয়ার পর
           input focus
        */

        setTimeout(function () {

            if (searchInput) {

                searchInput.focus();

            }

        }, 300);

    }


    function hideSearch() {

        if (!searchOverlay) return;


        searchOverlay.classList.remove(
            "active"
        );


        body.classList.remove(
            "no-scroll"
        );

    }


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            function () {

                openSearch();

            }
        );

    }


    if (closeSearch) {

        closeSearch.addEventListener(
            "click",
            function () {

                hideSearch();

            }
        );

    }


    /*
       Search background click
    */

    if (searchOverlay) {

        searchOverlay.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    searchOverlay
                ) {

                    hideSearch();

                }

            }
        );

    }



    /* =====================================================
       ESC KEY
       Menu/Search close
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                hideMenu();

                hideSearch();

            }

        }
    );



    /* =====================================================
       VIDEO (FULL SCREEN, LV STYLE)
       - Section screen e ashle muted autoplay, bar bar chole
       - Dan-nicher button: Pause/Play + Sound on/off
       - Screen theke chole gele pause, ferot ashle abar play
         (user nije pause korle ar auto play hobe na)

       YouTube er nijer jinish (title, channel, "More videos",
       YouTube logo, majher button) lukanor jonno:
       1. Kalo porda (.video-veil): play shuru howar porer
          kichu second, ar pause er somoy, video dheke rakhe
       2. iframe ektu boro (CSS), tai upor-nicher patti box er baire
       3. Video shesh howar age-i shuru te ferot jay,
          tai YouTube er "More videos" shesh-screen ashe na

       100% YouTube-chara video chaile:
       home.html e  data-video-src="assets/videos/raave.mp4"  din,
       tokhon YouTube na, nijer MP4 cholbe (kono logo/title nei)
    ===================================================== */

    const videoContainer =
        document.getElementById("videoContainer");

    const youtubeHolder =
        document.getElementById("youtubePlayer");

    const videoPlayPause =
        document.getElementById("videoPlayPause");

    const videoSound =
        document.getElementById("videoSound");


    /*
       Video link:
       https://www.youtube.com/watch?v=cDVoOOeUmZY

       Video ID: cDVoOOeUmZY
       (home.html e data-video-id dile oita nibe)
    */

    const youtubeVideoID =
        (videoContainer && videoContainer.dataset.videoId) ||
        "cDVoOOeUmZY";

    const mp4Source =
        videoContainer ? (videoContainer.dataset.videoSrc || "") : "";

    /* VIDEO START: data-video-start="12" dile video 12 second theke shuru hoy
       (shurur title / lekha dekhay na). Loop o oi jayga theke hoy.
       Na dile 0 theke, age er motoi. */
    const videoStartAt =
        videoContainer ? (parseFloat(videoContainer.dataset.videoStart) || 0) : 0;


    if (videoContainer && youtubeHolder) {

        let player = null;          /* YouTube player ba <video> */
        let useMp4 = mp4Source !== "";
        let playerReady = false;
        let isVisible = false;
        let userPaused = false;
        let firstPlay = true;
        let veilTimer = null;
        let loopTimer = null;
        let shownOnce = false;     /* video ekbar dekhano hoye geche kina */

        /* YOUTUBE MAJHER PAUSE "II" CHINHO:
           Notun YouTube embed player protibar video chalu holei
           (shuru, pause er por, loop e abar shuru) majhkhane ~2 second
           nijer pause button dekhay - controls=0 dileo. Eta YouTube er
           iframe er vitore, CSS diye lukano jay na. Tai oi somoy porda
           (video er chobi) samne thake, chinho chole gele video dekhay. */
        /* Asol YouTube e mepe dekha: button ta video cholar prothom
           ~3.5 second thake. Tai timer na, video ASOLE koto second
           cholche (getCurrentTime) seta dekhe porda soray -
           net slow holeo button er age porda sore na. */
        const YT_ICON_SEC = 4.2;
        let iconTimer = null;

        function revealAfterIcon(markAt) {
            clearInterval(iconTimer);
            if (useMp4) { videoContainer.classList.add("video-clear"); return; }
            let mark = (typeof markAt === "number")
                ? markAt
                : ((player && player.getCurrentTime) ? (player.getCurrentTime() || 0) : 0);
            iconTimer = setInterval(function () {
                if (!player || !player.getCurrentTime) return;
                const t = player.getCurrentTime() || 0;
                if (t < mark - 0.5) mark = t;          /* pichone gele (loop) notun kore gona */
                if (t - mark >= YT_ICON_SEC) {
                    clearInterval(iconTimer);
                    videoContainer.classList.add("video-clear");
                }
            }, 100);
        }
        let loopBusy = false;

        /* WARM-UP: page open holei video chupchap (muted) chalu hoy,
           jate buffer + YouTube er shurur title-somoy section e
           pouchanor AGEI shesh hoye jay. warmDone = sei kaj shesh. */
        let warmDone = false;
        let warmTimer = null;


        /* ---------- Kalo porda (YouTube er jinish dheke rakhe) ---------- */

        let videoVeil =
            videoContainer.querySelector(".video-veil");

        if (!videoVeil) {
            videoVeil = document.createElement("div");
            videoVeil.className = "video-veil";
            youtubeHolder.parentNode.insertAdjacentElement("afterend", videoVeil);
        }

        function showVeil() {
            clearTimeout(veilTimer);
            clearInterval(iconTimer);
            videoContainer.classList.remove("video-clear");
        }

        function hideVeilAfter(ms) {
            clearTimeout(veilTimer);
            veilTimer = setTimeout(function () {
                videoContainer.classList.add("video-clear");
            }, ms);
        }


        /* ---------- Subtitle / caption (CC) bondho ----------
           Account ba browser e subtitle chalu thakle YouTube
           "cc_load_policy: 0" thakleo lekha dekhay.
           Tai YouTube er caption module-tai unload kora hoy.
           Play shuru howar por module abar ashte pare,
           tai play er somoy kichukkhon por por abar bondho kora hoy. */

        function hideCaptions() {
            if (useMp4 || !player || !player.unloadModule) return;
            try {
                player.unloadModule("captions");   /* notun YouTube */
                player.unloadModule("cc");         /* purono YouTube */
            } catch (e) { /* kichu na */ }
        }

        function hideCaptionsSoon() {
            hideCaptions();
            [300, 1000, 2500].forEach(function (ms) {
                setTimeout(hideCaptions, ms);
            });
        }


        /* ---------- Button icon update ---------- */

        function setPlayIcon(playing) {

            if (!videoPlayPause) return;

            videoPlayPause.innerHTML = playing
                ? '<i class="fa-solid fa-pause"></i>'
                : '<i class="fa-solid fa-play"></i>';

            videoPlayPause.setAttribute(
                "aria-label",
                playing ? "Pause video" : "Play video"
            );

        }


        function setSoundIcon(muted) {

            if (!videoSound) return;

            videoSound.innerHTML = muted
                ? '<i class="fa-solid fa-volume-xmark"></i>'
                : '<i class="fa-solid fa-volume-high"></i>';

            videoSound.setAttribute(
                "aria-label",
                muted ? "Turn sound on" : "Turn sound off"
            );

        }


        /* ---------- Play / Pause / Sound (YouTube + MP4 dui-er jonno) ---------- */

        /* PAUSE CHINHO (II / ▶) BONDHO:
           YouTube ke "play" command pathalei video-r majhkhane nijer
           pause/play chinho kichukkhon dekhay. Tai video already cholle
           ba load hote thakle (buffering) ar play command pathano hoy na. */
        function ytBusy() {
            if (useMp4 || !player || !player.getPlayerState) return false;
            const s = player.getPlayerState();
            return s === YT.PlayerState.PLAYING || s === YT.PlayerState.BUFFERING;
        }

        function playNow() {
            if (!playerReady) return;
            if (useMp4) {
                const p = player.play();
                if (p && p.catch) p.catch(function () {});
            } else {
                if (ytBusy()) return;
                player.playVideo();
            }
        }

        function pauseNow() {
            if (!playerReady) return;
            if (useMp4) player.pause();
            else player.pauseVideo();
        }

        function isPlayingNow() {
            if (!playerReady) return false;
            if (useMp4) return !player.paused && !player.ended;
            return player.getPlayerState() === YT.PlayerState.PLAYING;
        }

        function isMutedNow() {
            if (!playerReady) return true;
            return useMp4 ? player.muted : player.isMuted();
        }

        function setMuted(muted) {
            if (!playerReady) return;
            if (useMp4) {
                player.muted = muted;
                if (!muted) player.volume = 1;
            } else if (muted) {
                player.mute();
            } else {
                player.unMute();
                player.setVolume(100);
            }
            setSoundIcon(muted);
        }


        /* Video cholche / theme gese, sei onujayi porda + icon */

        function onPlaying() {

            videoContainer.classList.add("video-playing");

            setPlayIcon(true);

            /* subtitle bondho (YouTube) */
            hideCaptionsSoon();

            /* YouTube play shuru (ba pause er por abar shuru) holei
               ~3 second title ar nijer pause/play icon dekhay,
               tai protibar 3.2s porda thakbe. MP4 e kichu lukano lage na. */
            /* Prothom bar 0.6s porda (druto dekhay).
               Pore abar chalu hole (pause er por / tab e fire ele / nije
               theme abar chalu) YouTube majhkhane chinho dekhay: tai tokhon
               1.5s porda, chinho ta porda r nichei mile jay. */
            if (useMp4) hideVeilAfter(0);
            else if (!videoContainer.classList.contains("video-clear")) revealAfterIcon();
            shownOnce = true;

            /* Ekbar chalu hole video ar nije nije pause hoy na.
               (Bar bar pause -> play korle YouTube majhe nijer
               pause/play icon dekhay - seta jate na ashe.) */
            if (!warmDone && !warmTimer) {
                warmTimer = setTimeout(function () {
                    warmDone = true;
                }, useMp4 ? 300 : 3600);
            }

            firstPlay = false;

        }

        function onPaused() {

            setPlayIcon(false);

            /* YouTube pause e "More videos" + majher button dekhay */
            if (!useMp4) showVeil();

            /* User pause kore ni, tab o lukano na, tobu theme gele
               (browser/YouTube nije thamale) abar chalu, ar porda
               prothombarer moto puro somoy thakbe (icon dheke rakhe) */
            if (!userPaused && document.visibilityState === "visible") {
                firstPlay = true;
                setTimeout(function () {
                    if (!userPaused && !isPlayingNow()) playNow();
                }, 200);
            }

        }


        /* ---------- MP4 player ---------- */

        function createMp4Player() {

            const video = document.createElement("video");

            video.src = mp4Source;
            video.muted = true;
            video.loop = true;
            video.autoplay = false;
            video.playsInline = true;
            video.setAttribute("playsinline", "");
            video.setAttribute("muted", "");
            video.preload = "auto";

            youtubeHolder.replaceWith(video);

            player = video;

            video.addEventListener("playing", onPlaying);
            video.addEventListener("pause", onPaused);

            video.addEventListener("loadeddata", function () {

                playerReady = true;

                setSoundIcon(true);

                videoContainer.classList.add("video-ready");

                /* warm-up: sathe sathe chalu (muted) */
                playNow();

            }, { once: true });

            /* MP4 load na hole YouTube e fire jabe */
            video.addEventListener("error", function () {
                console.warn("MP4 load hoyni, YouTube cholbe:", mp4Source);
                useMp4 = false;
                const holder = document.createElement("div");
                holder.id = "youtubePlayer";
                video.replaceWith(holder);
                youtubeHolderRef = holder;
                loadYouTubeAPI();
            }, { once: true });

        }


        /* ---------- YouTube player ---------- */

        let youtubeHolderRef = youtubeHolder;

        function createYouTubePlayer() {

            const playerVars = {
                autoplay: 1,
                mute: 1,                /* browser muted chara autoplay dey na */
                controls: 0,            /* YouTube er nijer control lukano */
                playsinline: 1,         /* iPhone e page er vitorei chole */
                rel: 0,                 /* shesh e onno channel er video na */
                modestbranding: 1,
                disablekb: 1,
                fs: 0,
                iv_load_policy: 3,      /* annotation lukano */
                cc_load_policy: 0,      /* subtitle default bondho */
                cc_lang_pref: "zz",     /* kono bhashar subtitle default e na */
                enablejsapi: 1,
                start: Math.floor(videoStartAt)
                /* loop/playlist dewa holo na: oigulo dile shesh e
                   video reload hoy ar title abar dekhay.
                   Loop nicher "SHESH HOWAR AGE SHURU TE" code kore. */
            };

            /* Live Server / hosting e origin dile API thikmoto kaj kore */
            if (location.protocol.indexOf("http") === 0) {
                playerVars.origin = location.origin;
            }


            /* "VIDEO SUPER FAST START" age thekei iframe boshiye dile
               (video already load/chalu), shudhu oitar sathe connect hoy */
            const prebuilt = youtubeHolderRef.tagName === "IFRAME";

            const options = prebuilt ? {} : {
                videoId: youtubeVideoID,
                playerVars: playerVars
            };

            player = new YT.Player(youtubeHolderRef, Object.assign(options, {

                events: {

                    onReady: function (event) {

                        playerReady = true;

                        event.target.mute();

                        /* subtitle bondho */
                        hideCaptions();

                        setSoundIcon(true);

                        /* button gulo ekhon dekhabe */
                        videoContainer.classList.add("video-ready");

                        /* WARM-UP: section e na thakleo ekhoni play (muted).
                           Kichu second por section theke dure thakle
                           nijei pause hobe (onPlaying er warmTimer). */
                        /* autoplay e already cholle abar play pathano hoy na
                           (pathale YouTube majhkhane "II" chinho dekhay) */
                        playNow();

                        startSeamlessLoop();

                        /* iframe age thekei cholte thakle "PLAYING" khobor
                           miss hote pare: tai nije check kore porda soray. */
                        setTimeout(function () {
                            if (!playerReady || useMp4 || shownOnce) return;
                            if (player.getPlayerState() === YT.PlayerState.PLAYING) {
                                onPlaying();
                                const played = Math.max(0, (player.getCurrentTime() || 0) - videoStartAt);
                                revealAfterIcon(videoStartAt);
                            }
                        }, 60);

                    },

                    onStateChange: function (event) {

                        const S = YT.PlayerState;

                        if (event.data === S.PLAYING) {

                            onPlaying();

                        } else if (event.data === S.PAUSED) {

                            onPaused();

                        } else if (event.data === S.BUFFERING) {

                            /* buffering er por abar chalu holeo YouTube majhe
                               "II" dekhay: tai protibar porda (chobi) samne */
                            showVeil();

                        } else if (event.data === S.ENDED) {

                            /* backup: shesh hoye gele porda diye abar shuru */
                            showVeil();
                            event.target.seekTo(videoStartAt, true);
                            event.target.playVideo();

                        }

                    }

                }

            }));

        }


        /* ---------- SHESH HOWAR AGE SHURU TE (seamless loop) ----------
           Video shesh hole YouTube "More videos" screen dekhay.
           Tai shesh er 0.6 second age-i shuru te ferot pathano hoy. */

        function startSeamlessLoop() {

            clearInterval(loopTimer);

            loopTimer = setInterval(function () {

                if (!playerReady || useMp4) return;

                const duration = player.getDuration ? player.getDuration() : 0;
                const current = player.getCurrentTime ? player.getCurrentTime() : 0;

                if (duration > 1 && current >= duration - 1 && !loopBusy) {
                    /* loop e abar shuru holeo YouTube majhe "II" dekhay:
                       age porda (0.35s e ashe), tarpor shuru te ferot */
                    loopBusy = true;
                    showVeil();
                    setTimeout(function () {
                        player.seekTo(videoStartAt, true);
                        revealAfterIcon(videoStartAt);
                        setTimeout(function () { loopBusy = false; }, 1500);
                    }, 380);
                }

            }, 250);

        }


        /* ---------- YouTube IFrame API load ---------- */

        function loadYouTubeAPI() {

            if (window.YT && window.YT.Player) {
                createYouTubePlayer();
                return;
            }

            /* onno kono code age theke callback set korle seta-o chalabe */
            const previousReady =
                window.onYouTubeIframeAPIReady;

            window.onYouTubeIframeAPIReady = function () {

                if (typeof previousReady === "function") {
                    previousReady();
                }

                createYouTubePlayer();

            };

            if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {

                const apiScript =
                    document.createElement("script");

                apiScript.src =
                    "https://www.youtube.com/iframe_api";

                apiScript.async = true;

                document.head.appendChild(apiScript);

            }

        }


        if (useMp4) {
            createMp4Player();
        } else {
            loadYouTubeAPI();
        }


        /* ---------- Pause / Play button ---------- */

        if (videoPlayPause) {

            videoPlayPause.addEventListener("click", function () {

                if (!playerReady) return;

                if (isPlayingNow()) {

                    userPaused = true;
                    /* YouTube pause screen dekhanor age-i porda */
                    if (!useMp4) showVeil();
                    pauseNow();

                } else {

                    userPaused = false;
                    playNow();

                }

            });

        }


        /* ---------- Sound button ---------- */

        if (videoSound) {

            videoSound.addEventListener("click", function () {

                if (!playerReady) return;

                setMuted(!isMutedNow());

            });

        }


        /* ---------- Section er KACHE ashle play, dure gele pause ----------
           rootMargin "100% 0px": section screen e dhokar ek screen AGEI
           video chalu hoye jay, tai section e pouchale video already cholche.
           (age threshold 0.35 chilo - 35% dekha na gele play hoto na) */

        if ("IntersectionObserver" in window) {

            const videoObserver =
                new IntersectionObserver(function (entries) {

                    isVisible = entries[0].isIntersecting;

                    if (!playerReady || userPaused) return;

                    /* Shudhu theme thakle chalu kora hoy.
                       Dure gele ar pause kora hoy na. */
                    if (isVisible && !isPlayingNow()) {
                        playNow();
                    }

                }, {
                    rootMargin: "100% 0px 100% 0px",
                    threshold: 0
                });

            videoObserver.observe(videoContainer);

        } else {

            isVisible = true;

        }


        /* ---------- Onno tab e gele pause, ferot ashle abar play ----------
           (data o battery bachay). Ferot ashle porda prothombarer moto
           3.2s thake, tai YouTube er kono icon/title dekha jay na. */

        document.addEventListener("visibilitychange", function () {

            if (!playerReady || userPaused) return;

            if (document.visibilityState === "hidden") {
                if (!useMp4) showVeil();
                pauseNow();
            } else {
                firstPlay = true;
                playNow();
            }

        });

    }



    /* =====================================================
       NEWSLETTER FORM
    ===================================================== */

    const newsletterForm =
        document.getElementById(
            "newsletterForm"
        );

    const newsletterEmail =
        document.getElementById(
            "newsletterEmail"
        );


    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /*
                   Email input না থাকলে stop
                */

                if (!newsletterEmail) {

                    return;

                }


                const email =
                    newsletterEmail.value.trim();


                /*
                   Empty validation
                */

                if (email === "") {

                    alert(
                        "Please enter your email address."
                    );

                    newsletterEmail.focus();

                    return;

                }


                /*
                   Basic Email Validation
                */

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (
                    !emailPattern.test(email)
                ) {

                    alert(
                        "Please enter a valid email address."
                    );

                    newsletterEmail.focus();

                    return;

                }


                /*
                   Frontend demo success
                */

                alert(
                    "Thank you for joining RAAVE."
                );


                /*
                   Clear input
                */

                newsletterEmail.value =
                    "";

            }
        );

    }



    /* =====================================================
       SMOOTH SCROLL
       Internal # links
    ===================================================== */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    internalLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const href =
                        this.getAttribute(
                            "href"
                        );


                    /*
                       শুধু # হলে ignore
                    */

                    if (
                        !href ||
                        href === "#"
                    ) {

                        return;

                    }


                    const target =
                        document.querySelector(
                            href
                        );


                    if (!target) {

                        return;

                    }


                    event.preventDefault();


                    /*
                       Menu/Search close
                    */

                    hideMenu();

                    hideSearch();


                    /*
                       Target section scroll
                    */

                    target.scrollIntoView({

                        behavior: "smooth",

                        block: "start"

                    });

                }
            );

        }
    );



    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

    const header =
        document.querySelector(
            ".raave-header"
        );


    function handleHeaderScroll() {

        if (!header) {

            return;

        }


        /*
           Page scroll করলে header
           slightly darker হবে
        */

        if (
            window.scrollY > 40
        ) {

            header.style.background =
                "rgba(7, 7, 7, 0.96)";

            header.style.boxShadow =
                "0 2px 20px rgba(0, 0, 0, 0.18)";

        } else {

            /* home page hero: header picture er upor transparent */
            header.style.background =
                (document.getElementById("home") || document.body.classList.contains("hero-page"))
                    ? "linear-gradient(to bottom, rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0))"
                    : "#070707";

            header.style.boxShadow =
                "none";

        }

    }


    window.addEventListener(
        "scroll",
        handleHeaderScroll,
        {
            passive: true
        }
    );


    /*
       Initial check
    */

    handleHeaderScroll();



    /* =====================================================
       IMAGE ERROR PROTECTION
    ===================================================== */

    const websiteImages =
        document.querySelectorAll(
            "img"
        );


    websiteImages.forEach(
        function (image) {

            image.addEventListener(
                "error",
                function () {

                    console.warn(
                        "Image could not be loaded:",
                        image.getAttribute(
                            "src"
                        )
                    );

                }
            );

        }
    );



    /* =====================================================
       PREVENT MULTIPLE FORM SUBMIT
       Optional safety
    ===================================================== */

    const forms =
        document.querySelectorAll(
            "form"
        );


    forms.forEach(
        function (form) {

            form.addEventListener(
                "submit",
                function () {

                    /*
                       Currently no backend submit.
                       Newsletter handled above.
                    */

                }
            );

        }
    );

    /* =====================================================
   ABOUT PAGE NEWSLETTER
===================================================== */

const aboutNewsletterForm =
    document.getElementById("aboutNewsletterForm");

const aboutNewsletterEmail =
    document.getElementById("aboutNewsletterEmail");


if (aboutNewsletterForm) {

    aboutNewsletterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            if (!aboutNewsletterEmail) {
                return;
            }

            const email =
                aboutNewsletterEmail.value.trim();

            if (email === "") {

                alert(
                    "Please enter your email address."
                );

                aboutNewsletterEmail.focus();

                return;
            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                alert(
                    "Please enter a valid email address."
                );

                aboutNewsletterEmail.focus();

                return;
            }


            alert(
                "Thank you for joining RAAVE."
            );


            aboutNewsletterEmail.value = "";

        }
    );

}

/* =========================================================
   RAAVE
   LIMITED 20 PAGE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        "use strict";


        /* =================================================
           SCROLL REVEAL
        ================================================== */

        const revealItems =
            document.querySelectorAll(
                ".limited-section-heading, " +
                ".rare-card, " +
                ".limited-look-card, " +
                ".limited-four-card, " +
                ".limited-final-item, " +
                ".limited-final-message"
            );


        revealItems.forEach(
            function (item) {

                item.classList.add(
                    "limited-reveal"
                );

            }
        );


        const revealObserver =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target
                                    .classList
                                    .add("show");


                                revealObserver
                                    .unobserve(
                                        entry.target
                                    );

                            }

                        }
                    );

                },

                {
                    threshold: 0.12
                }

            );


        revealItems.forEach(
            function (item) {

                revealObserver.observe(
                    item
                );

            }
        );



        /* =================================================
           HERO PARALLAX
        ================================================== */

        const heroImage =
            document.querySelector(
                ".limited-hero > img"
            );


        function limitedHeroScroll() {

            if (!heroImage) {
                return;
            }


            const scrollPosition =
                window.scrollY;


            if (scrollPosition < 900) {

                heroImage.style.transform =
                    "translateY(" +
                    scrollPosition * 0.08 +
                    "px) scale(1.02)";

            }

        }


        window.addEventListener(
            "scroll",
            limitedHeroScroll,
            {
                passive: true
            }
        );



        /* =================================================
           NEWSLETTER
        ================================================== */

        const newsletterForm =
            document.getElementById(
                "limitedNewsletterForm"
            );


        const newsletterEmail =
            document.getElementById(
                "limitedNewsletterEmail"
            );


        if (
            newsletterForm &&
            newsletterEmail
        ) {

            newsletterForm.addEventListener(
                "submit",
                function (event) {

                    event.preventDefault();


                    const email =
                        newsletterEmail
                            .value
                            .trim();


                    if (email === "") {

                        alert(
                            "Please enter your email address."
                        );

                        newsletterEmail.focus();

                        return;
                    }


                    const emailPattern =
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                    if (
                        !emailPattern.test(
                            email
                        )
                    ) {

                        alert(
                            "Please enter a valid email address."
                        );

                        newsletterEmail.focus();

                        return;
                    }


                    alert(
                        "Thank you for joining RAAVE."
                    );


                    newsletterEmail.value =
                        "";

                }
            );

        }

    }
);

document.addEventListener('DOMContentLoaded', function () {


    /* =====================================================
       PRODUCT IMAGE GALLERY
    ===================================================== */

    const mainImage =
        document.getElementById('mainProductImage');

    const thumbnails =
        document.querySelectorAll('.thumbnail-item');


    thumbnails.forEach(function (thumbnail) {

        thumbnail.addEventListener('click', function () {

            const newImage =
                thumbnail.getAttribute('data-image');


            /*
             * প্রথমে image একটু fade হবে
             */

            mainImage.style.opacity = '0';


            setTimeout(function () {

                /*
                 * তারপর main image change হবে
                 */

                mainImage.src = newImage;

                mainImage.style.opacity = '1';

            }, 150);


            /*
             * সব thumbnail থেকে active remove
             */

            thumbnails.forEach(function (item) {

                item.classList.remove('active');

            });


            /*
             * clicked thumbnail active
             */

            thumbnail.classList.add('active');

        });

    });



    /* =====================================================
       SIZE SELECT
    ===================================================== */

    const sizeButtons =
        document.querySelectorAll('.size-btn');


    sizeButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            sizeButtons.forEach(function (item) {

                item.classList.remove('active');

            });


            button.classList.add('active');

        });

    });



    /* =====================================================
       COLOR SELECT
    ===================================================== */

    const colorButtons =
        document.querySelectorAll('.color-btn');


    colorButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            colorButtons.forEach(function (item) {

                item.classList.remove('active');

            });


            button.classList.add('active');

        });

    });



    /* =====================================================
       QUANTITY
    ===================================================== */

    const minusButton =
        document.getElementById('minusQuantity');

    const plusButton =
        document.getElementById('plusQuantity');

    const quantityNumber =
        document.getElementById('quantityNumber');


    let quantity = 1;


    plusButton.addEventListener('click', function () {

        quantity = quantity + 1;

        quantityNumber.textContent = quantity;

    });


    minusButton.addEventListener('click', function () {

        if (quantity > 1) {

            quantity = quantity - 1;

            quantityNumber.textContent = quantity;

        }

    });



    /* =====================================================
       ACCORDION
    ===================================================== */

    const accordionButtons =
        document.querySelectorAll('.accordion-button');


    accordionButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const accordion =
                button.parentElement;

            const icon =
                button.querySelector('.accordion-icon');


            accordion.classList.toggle('open');


            if (accordion.classList.contains('open')) {

                icon.textContent = '−';

            } else {

                icon.textContent = '+';

            }

        });

    });



    /* =====================================================
       ADD TO CART
       এখন শুধু frontend demo
    ===================================================== */

    const addToCartButton =
        document.getElementById('addToCartButton');


    addToCartButton.addEventListener('click', function () {

        const selectedSize =
            document.querySelector('.size-btn.active');

        const selectedColor =
            document.querySelector('.color-btn.active');


        let size = '';

        let color = '';


        if (selectedSize) {

            size = selectedSize.textContent.trim();

        }


        if (selectedColor) {

            color =
                selectedColor.getAttribute('aria-label');

        }


        console.log({
            product: 'Until We Decide Again Dress',
            size: size,
            color: color,
            quantity: quantity
        });


        addToCartButton.textContent =
            'ADDED TO CART';


        setTimeout(function () {

            addToCartButton.textContent =
                'ADD TO CART';

        }, 1500);

    });


});

    /* =====================================================
       PAGE READY
    ===================================================== */

    console.log(
        "RAAVE website loaded successfully."
    );

});


/* =========================================================
   SEARCH: UPOR THEKE NICHE NAME (slow motion)
   Navbar er "Search" (ba je kono midnight__authoraty.html link)
   e click korle search page ta pura screen jure upor theke
   dhire dhire niche name. CLOSE / Esc e abar upore uthe jay.
   - midnight__authoraty.html nije khola thakle ba iframe er
     vitore thakle kichu kore na (link age er motoi kaj kore)
   - Ctrl / Cmd / middle click e notun tab e khule (age er moto)
========================================================= */

(function () {

    "use strict";

    var SEARCH_PAGE = "midnight__authoraty.html";

    function fileOf(href) {
        return (href || "").split(/[?#]/)[0].split("/").pop();
    }

    function init() {

        if (fileOf(location.pathname) === SEARCH_PAGE || window.self !== window.top) {
            return;
        }

        var css = document.createElement("style");

        css.textContent =
            ".rs-overlay{position:fixed;inset:0;z-index:9500;visibility:hidden;pointer-events:none}" +
            ".rs-overlay.active{visibility:visible;pointer-events:auto}" +
            ".rs-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.55);opacity:0;transition:opacity 1.1s ease}" +
            ".rs-overlay.active .rs-backdrop{opacity:1}" +
            ".rs-panel{position:absolute;inset:0;background:#080502;overflow:hidden;" +
                "transform:translateY(-100%);" +
                "box-shadow:0 30px 80px rgba(0,0,0,.6);" +
                "transition:transform 1.2s cubic-bezier(.16,1,.3,1)}" +
            ".rs-overlay.active .rs-panel{transform:none}" +
            /* bondho howar somoy ektu druto upore othe */
            ".rs-overlay.closing .rs-panel{transition-duration:.85s;transition-timing-function:cubic-bezier(.7,0,.84,0)}" +
            ".rs-overlay.closing .rs-backdrop{transition-duration:.85s}" +
            ".rs-frame{display:block;width:100%;height:100%;border:0;background:#080502}" +
            "html.rs-lock,html.rs-lock body{overflow:hidden}" +
            "@media (prefers-reduced-motion:reduce){.rs-panel,.rs-backdrop{transition:none!important}}";

        document.head.appendChild(css);

        var overlay = document.createElement("div");

        overlay.className = "rs-overlay";
        overlay.id = "raaveSearchDrop";
        overlay.innerHTML =
            '<div class="rs-backdrop"></div>' +
            '<div class="rs-panel" role="dialog" aria-modal="true" aria-label="RAAVE search">' +
                '<iframe class="rs-frame" title="RAAVE search"></iframe>' +
            '</div>';

        document.body.appendChild(overlay);

        var frame = overlay.querySelector(".rs-frame");
        var root = document.documentElement;
        var opener = null;
        var timer = null;

        function open(href, from) {

            clearTimeout(timer);

            opener = from || null;

            overlay.classList.remove("closing");

            if (frame.getAttribute("src") !== href) {
                frame.setAttribute("src", href);
            }

            /* ekta frame por class dile transition thik moto chole */
            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    overlay.classList.add("active");
                    root.classList.add("rs-lock");
                });
            });

            /* nama shesh hole search box e cursor */
            timer = setTimeout(function () {
                try {
                    var input = frame.contentDocument &&
                        frame.contentDocument.getElementById("searchInput");
                    if (input) input.focus();
                    else frame.focus();
                } catch (e) {
                    frame.focus();
                }
            }, 1200);

        }

        function close() {

            if (!overlay.classList.contains("active")) return;

            clearTimeout(timer);

            overlay.classList.add("closing");
            overlay.classList.remove("active");
            root.classList.remove("rs-lock");

            timer = setTimeout(function () {
                overlay.classList.remove("closing");
                frame.setAttribute("src", "about:blank");   /* porer bar abar shuru theke */
            }, 900);

            if (opener && opener.focus) opener.focus();

        }

        window.raaveOpenSearch = function (from) {
            open(SEARCH_PAGE, from);
        };

        document.addEventListener("click", function (e) {

            if (e.defaultPrevented || e.button !== 0 ||
                e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            var a = e.target.closest && e.target.closest("a[href]");

            if (!a || overlay.contains(a)) return;
            if (fileOf(a.getAttribute("href")) !== SEARCH_PAGE) return;
            if (a.target && a.target !== "_self") return;

            e.preventDefault();

            /* Menu khola thakle bondho */
            var menu = document.getElementById("menuOverlay");
            if (menu) menu.classList.remove("active");
            document.body.classList.remove("no-scroll");

            open(a.getAttribute("href"), a);

        });

        overlay.querySelector(".rs-backdrop").addEventListener("click", close);

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") close();
        });

        window.addEventListener("message", function (e) {
            if (e.data === "raave-search-close") close();
        });

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();