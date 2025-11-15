$(document).ready(function () {

  const LS_THEME = "theme";
  const savedTheme = localStorage.getItem(LS_THEME);

  if (savedTheme === "dark" || savedTheme === "light") {
    $("#app").attr("data-theme", savedTheme);
  }

  $(".page").hide();
  $("#home").show();
  $("[data-nav='#home']").addClass("active");
  $("[data-nav='#form']").removeClass("active");

  $("[data-nav]").on("click", function () {
    const target = $(this).data("nav");
    $(".page").hide();
    $(target).show();
    $(".nav-btn").removeClass("active");
    $(this).addClass("active");
  });

  $("#themeToggleBtn").on("click", function () {
    const current = $("#app").attr("data-theme");
    let next = current === "dark" ? "light" : "dark";
    $("#app").attr("data-theme", next);
    localStorage.setItem(LS_THEME, next);
  });

  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    let valid = true;
    $(".error").text("");

    const fullName = $("#fullName").val().trim();
    const age = $("#age").val().trim();
    const email = $("#email").val().trim();
    const comment = $("#comment").val().trim();

    if (fullName.length < 2) { 
      $("#errFullName").text("El nombre debe tener al menos 2 caracteres"); 
      valid = false; 
    }
    
    if (!age || age < 1 || age > 120) { 
      $("#errAge").text("La edad debe ser un número entre 1 y 120"); 
      valid = false; 
    }
    
    if (!email || !email.includes("@")) { 
      $("#errEmail").text("Debe ser un email válido"); 
      valid = false; 
    }
    
    if (comment.length < 5) { 
      $("#errComment").text("El comentario debe tener al menos 5 caracteres"); 
      valid = false; 
    }

    if (!valid) return;

    alert("¡Formulario enviado correctamente! Gracias por tu mensaje.");
    $("#contactForm")[0].reset();
    $(".error").text("");
  });

  $("#clearForm").on("click", function () {
    $("#contactForm")[0].reset();
    $(".error").text("");
  });

  $("#displayNameForm").text($("#displayName").text());

});