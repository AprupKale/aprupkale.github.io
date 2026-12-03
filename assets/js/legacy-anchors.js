document.addEventListener("DOMContentLoaded", function () {
  var routes = {
    research: "research/",
    publications: "publications/",
    teaching: "teaching/",
    misc: "misc/",
    contact: "contact/",
  };
  var route = routes[window.location.hash.slice(1)];
  if (route) {
    window.location.replace(new URL(route, window.location.href.split("#")[0]).href);
  }
});
