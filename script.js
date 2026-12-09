

$(document).ready(function () {

    // Smooth navigation
    $("nav a, .nav-btn, .btn").on("click", function () {
        let target = $(this).attr("href");

        if (target && target.startsWith("#")) {
            let section = $(target);

            if (section.length) {
                $("html, body").animate({
                    scrollTop: section.offset().top - 75
                }, 600);
            }
        }
    });

    // Admission form submission
    $("#admissionForm").on("submit", function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let course = $("#course").val();
        let qualification = $("#qualification").val();
        let year = $("#year").val();
        let address = $("#address").val().trim();

        if (!name || !email || !phone || !course ||
            !qualification || !year || !address) {
            $("#message").css("color", "red")
                .text("Please fill in all the fields.");
            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            $("#message").css("color", "red")
                .text("Please enter a valid 10-digit mobile number.");
            return;
        }

        $("#message").css("color", "green").html(
            "Application submitted successfully!<br>" +
            "Thank you, " + $("<div>").text(name).html() +
            ". Your admission enquiry for " +
            $("<div>").text(course).html() +
            " has been received."
        );

        this.reset();
    });

});
