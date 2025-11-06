$(document).ready(function() {
  $("#contactForm").submit(function(e) {
    e.preventDefault();
    const name = $("#name").val();
    alert(`Thank you, ${name}! Your message has been sent.`);
    $(this).trigger("reset");
  });
});
