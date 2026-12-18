
// JavaScript and jQuery functionality

$(document).ready(function() {

    // Welcome button functionality
    $("#welcomeBtn").click(function() {

        $("#message")
            .hide()
            .text("Welcome! Thank you for visiting my personal website.")
            .fadeIn(1000);

    });

    // Navigation hover effect
    $("nav a").hover(
        function() {
            $(this).css("color", "#70d6ff");
        },
        function() {
            $(this).css("color", "white");
        }
    );

});
