$(document).ready(function() {
  $(".hamburger").click(function() {
    $(this).toggleClass("active");
    $(".nav-menu").stop().slideToggle().toggleClass("active");
  });
});
