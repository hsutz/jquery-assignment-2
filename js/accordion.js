$(document).ready(function() {
  $(".accordion-title").click(function() {
    // close all other sections
    $(".accordion-content").slideUp();
    $(".accordion-title").not(this).removeClass("active");

    // toggle the clicked one
    $(this).toggleClass("active");
    $(this).next(".accordion-content").slideToggle();
  });
});
