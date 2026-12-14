// Light / dark switch
document.getElementById('theme').addEventListener('click', function () {
  var root = document.documentElement;
  var dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Play the video inside the page. When the file is opened straight from disk,
// YouTube refuses to play embedded, so the link just opens YouTube instead.
var video = document.getElementById('video');
video.addEventListener('click', function (event) {
  if (location.protocol === 'file:' || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  var frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + video.dataset.id + '?autoplay=1';
  frame.title = 'TrackMania lap video';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  var box = document.createElement('div');
  box.className = 'video';
  box.appendChild(frame);
  video.replaceWith(box);
});
