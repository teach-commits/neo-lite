(() => {
  const inviteUrl = "https://t.me/+qeftwKLYHhM5ZTVl";
  const countdownEl = document.getElementById("countdown");
  const progressBar = document.getElementById("progressBar");
  const joinButton = document.getElementById("joinButton");
  const yearEl = document.getElementById("year");

  const redirectDelay = 10;
  let remaining = redirectDelay;
  let redirected = false;

  yearEl.textContent = new Date().getFullYear();
  joinButton.href = inviteUrl;

  const timer = window.setInterval(() => {
    remaining -= 1;
    countdownEl.textContent = String(Math.max(remaining, 0));
    progressBar.style.width = `${((redirectDelay - remaining) / redirectDelay) * 100}%`;

    if (remaining <= 0) {
      window.clearInterval(timer);
      if (!redirected) {
        redirected = true;
        window.location.href = inviteUrl;
      }
    }
  }, 1000);

  joinButton.addEventListener("click", () => {
    redirected = true;
    window.clearInterval(timer);
  });
})();
