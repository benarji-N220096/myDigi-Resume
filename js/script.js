$(document).ready(function () {

    // Click event
    $("#openModalBtn").click(function () {
        $("#projectModal").modal("show");
    });

    // Hover event
    $(".card").hover(
        function () {
            $(this).css("background-color", "#f8f9fa");
        },
        function () {
            $(this).css("background-color", "white");
        }
    );

    // Show/hide example
    $("button").click(function () {
        console.log("Button clicked!");
    });

});