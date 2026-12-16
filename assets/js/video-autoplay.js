/* VIDEO AUTOPLAY (home.html + services.html)
   Video section screen-e ashle muted autoplay + loop, screen theke berhole pause. */
(function () {
    "use strict";

    var VIDEOS = [
        { box: "videoContainer", holder: "youtubePlayer", id: "Mwfaw0xaFq8", cls: "video-playing" },  /* home */
        { box: "vibeContainer", holder: "vibeVideo", id: "JxtO2crpKT8", cls: "active", target: "holder", hide: "vibePoster" }  /* services */
    ];

    function command(iframe, func) {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: "" }), "*");
    }

    function setup(cfg) {
        var box = document.getElementById(cfg.box);
        var holder = document.getElementById(cfg.holder);
        if (!box || !holder) return;

        var iframe = null;

        function create() {
            var params = "autoplay=1&mute=1&loop=1&playlist=" + cfg.id +
                "&playsinline=1&rel=0&modestbranding=1&enablejsapi=1";
            if (location.protocol.indexOf("http") === 0) params += "&origin=" + encodeURIComponent(location.origin);

            iframe = document.createElement("iframe");
            iframe.src = "https://www.youtube.com/embed/" + cfg.id + "?" + params;
            iframe.title = "RAAVE Video";
            iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
            iframe.setAttribute("allowfullscreen", "");
            iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
            iframe.style.cssText = "width:100%;height:100%;border:0;display:block;";

            holder.innerHTML = "";
            holder.appendChild(iframe);

            /* existing CSS: poster/play button hide, video show */
            (cfg.target === "holder" ? holder : box).classList.add(cfg.cls);
            if (cfg.hide) {
                var poster = document.getElementById(cfg.hide);
                if (poster) poster.style.display = "none";
            }
        }

        function onVisible(entries) {
            var visible = entries[0].isIntersecting;
            if (visible && !iframe) {
                /* user age click kore video start kore thakle abar create korbe na */
                if (holder.querySelector("iframe")) { iframe = holder.querySelector("iframe"); return; }
                create();
            } else if (iframe) {
                command(iframe, visible ? "playVideo" : "pauseVideo");
            }
        }

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(onVisible, { threshold: 0.35 }).observe(box);
        } else {
            create();
        }
    }

    function init() { VIDEOS.forEach(setup); }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
