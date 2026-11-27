// Lecteurs vidéo légers : la vignette s'affiche d'abord, YouTube ne se charge
// qu'au clic (page plus rapide, aucun cookie YouTube avant lecture).
document.querySelectorAll("a.player[data-yt]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.yt + "?autoplay=1&rel=0";
    iframe.title = link.getAttribute("aria-label") || "Vidéo";
    iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    var box = document.createElement("div");
    box.className = link.className;
    box.appendChild(iframe);
    link.replaceWith(box);
    iframe.focus();
  });
});
