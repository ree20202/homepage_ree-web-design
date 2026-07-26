
    $(".door-knob").click (
        function() {
            $(".door").css("transform", "perspective(1000px) rotateY(-180deg)");

            $(".open-door").css({
                "visibility": "visible",
                "transform": "perspective(1000px) rotateY(0deg)"
            });
        });

            
            /* setTimeout (
                function() {
                    $(".door-body").css("visibility", "hidden");
                }, 500);
            setTimeout (
                function() {
                    $(".open-door").css({
                        "visibility": "visible",
                        "transform": "perspective(1000px) rotateY(0deg)"
                    });
                }, 1000);
            }); */
