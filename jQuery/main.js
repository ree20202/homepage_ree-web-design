$(".moody-btn").click(
    function(){
        $(".box").toggleClass("moody");
        $(".container").toggleClass("moody");
}
);

$(".crazyyy-btn").click (
    function(){
        $(".box").toggleClass("crazyyy");
    }
);

$(".reveal-btn").click(
    function(){
        $(".court").addClass("reveal");
    }
);

$(".reset-btn").click(
    function(){
        location.reload();
    }
);