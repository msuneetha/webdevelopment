$("h1").css("color", "Red");
//$("a").attr("href","https://www.yahoo.co.in");

$(document).keypress(function(event) {
    //console.log(event.key);
    $("h1").text(event.key);
});

$("h1").on("click", function() {
    $("h1").css("color", "purple");
});