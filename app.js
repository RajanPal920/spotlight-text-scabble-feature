document.addEventListener("mousemove", function (e) {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

var para = document.querySelector("p");
var char = "ABCDEFGHMNOYZaDADSFREREWbcdefghvqDAwxyz";
var img = document.querySelector("img");
var text = para.innerText;

let interval; 

para.addEventListener("mouseenter", function () {
  para.style.opacity = 1;
  img.style.opacity = 1;

  let iteration = 0;

  clearInterval(interval); 

  interval = setInterval(() => {
    para.innerText = text
      .split("")
      .map((c, index) => {
        if (index < iteration) return c;

        return char[Math.floor(Math.random() * char.length)];
      })
      .join("");

    iteration += 0.2;

    if (iteration >= text.length) {
      clearInterval(interval); }
  }, 30);
});

para.addEventListener("mouseleave", function () {
  para.style.opacity = 0;
  img.style.opacity = 0;
  clearInterval(interval);
});
