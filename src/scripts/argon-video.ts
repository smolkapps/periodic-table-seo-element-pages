/** The first activation must reach native play() before user activation expires. */
export function initArgonVideos(root: ParentNode = document): void {
  for (const section of root.querySelectorAll<HTMLElement>("[data-argon-video]")) {
    const button = section.querySelector<HTMLButtonElement>("[data-load-video]");
    const player = section.querySelector<HTMLVideoElement>("[data-video-player]");
    const host = section.querySelector<HTMLElement>("[data-video-host]");
    const status = section.querySelector<HTMLElement>("[data-video-status]");
    const label = section.querySelector<HTMLElement>("[data-video-label]");
    if (!button || !player || !host || !status || !label) continue;

    const msgLoading = section.dataset.msgLoading ?? "Starting the video…";
    const msgPlaying = section.dataset.msgPlaying ?? "Playing video.";
    const msgFailed =
      section.dataset.msgFailed ??
      "The video couldn’t start. Try again, use its controls, or watch the original on X.";
    const msgRetry = section.dataset.msgRetry ?? "Try again";

    const showFailure = () => {
      host.setAttribute("aria-busy", "false");
      status.textContent = msgFailed;
      button.disabled = false;
      button.hidden = false;
      button.classList.add("retry-video");
      label.textContent = msgRetry;
    };

    button.addEventListener("click", () => {
      button.disabled = true;
      button.hidden = true;
      player.hidden = false;
      host.setAttribute("aria-busy", "true");
      status.textContent = msgLoading;
      if (!player.getAttribute("src")) player.src = player.dataset.videoSource!;
      else if (player.error) player.load();
      player.focus({ preventScroll: true });
      void player.play().catch(showFailure);
    });

    player.addEventListener("timeupdate", () => {
      if (player.currentTime > 0 && !player.paused) {
        host.setAttribute("aria-busy", "false");
        button.disabled = false;
        button.hidden = true;
        status.textContent = msgPlaying;
      }
    });
    player.addEventListener("pause", () => {
      if (player.currentTime > 0 && !player.ended && !section.dataset.msgPlaying) {
        status.textContent = "Paused. Use the video controls to resume.";
      }
    });
    player.addEventListener("ended", () => {
      if (!section.dataset.msgPlaying) status.textContent = "Video finished.";
    });
    player.addEventListener("error", showFailure);
    button.disabled = false;
  }
}
