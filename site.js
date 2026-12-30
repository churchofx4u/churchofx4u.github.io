// Click-to-play YouTube demo: nothing is requested from YouTube until the visitor presses Play.
(function () {
  var box = document.querySelector(".video[data-video-id]");
  if (!box) return;
  var button = box.querySelector(".video-play");
  if (!button) return;
  button.addEventListener("click", function () {
    var id = box.getAttribute("data-video-id");
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    frame.title = "Worship With Me demo video";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    box.replaceChild(frame, button);
    frame.focus();
  });
})();
