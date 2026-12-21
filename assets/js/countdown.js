document.addEventListener("DOMContentLoaded", function () {
  var clock = document.getElementById("countdown-clock");
  if (!clock) return;
  var endDate = Date.parse(clock.dataset.deadline);
  function updateCountdown() {
    var diff = endDate - Date.now();
    if (!Number.isFinite(diff) || diff <= 0) {
      clock.parentElement.remove();
      return;
    }
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((diff / (1000 * 60)) % 60);
    var seconds = Math.floor((diff / 1000) % 60);
    document.getElementById("countdown-days").textContent = days;
    document.getElementById("countdown-hours").textContent = hours;
    document.getElementById("countdown-minutes").textContent = minutes;
    document.getElementById("countdown-seconds").textContent = seconds;
    setTimeout(updateCountdown, 1000);
  }
  updateCountdown();
});
