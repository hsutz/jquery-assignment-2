$(document).ready(function() {
  $(".tab-links a").click(function(e) {
    e.preventDefault();

    // remove active class from all tabs/links
    $(".tab-links li").removeClass("active");
    $(".tab").removeClass("active");

    // add active to clicked link and target tab
    $(this).parent("li").addClass("active");
    $($(this).attr("href")).addClass("active");
  });
});
