(() => {
    function addProfilePhoto() {
        const heading = document.querySelector("main h1");
        if (!heading) return;

        const panel = heading.parentElement;
        if (!panel) return;

        if (panel.querySelector(".v120-profile-photo")) return;

        panel.classList.add("v120-profile-panel");

        const photo = document.createElement("img");

        photo.className = "v120-profile-photo";
        photo.src = "assets/profile.jpg";
        photo.alt = "Hyunwoo Bae";
        photo.decoding = "async";

        panel.prepend(photo);
    }

    function init() {
        addProfilePhoto();

        const observer = new MutationObserver(addProfilePhoto);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();