$(".closer-btn").click(
    function(){
        $(".planet").addClass("grow");        
}
);

$(".closer-btn").click(
    function() {
        $(".closer-btn").hide();
    }
);

$(".blueplanet").click(
    function() {
        $(".blueplanet").toggleClass("select");
    }
)