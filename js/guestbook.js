(() => {
  const preview = document.getElementById("guestbook-preview");
  const status = document.getElementById("guestbook-status");
  const list = document.getElementById("guestbook-list");
  const retry = document.getElementById("retry-letters");
  let loading = false;
  let complete = false;

  async function loadLetters() {
    if (loading || complete) return;
    loading = true;
    retry.hidden = true;
    status.textContent = "正在读取 GitHub 上的来信…";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const url =
        "https://api.github.com/repos/Ts1ngyun/kaslana1337/issues?state=all&per_page=30";
      const response = await fetch(url, {
        signal: controller.signal,
        credentials: "omit",
      });
      if (!response.ok) throw new Error(String(response.status));
      const items = await response.json();
      const letters = items
        .filter(
          (issue) => !issue.pull_request && Number.isSafeInteger(issue.number),
        )
        .slice(0, 6);
      for (const issue of letters) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href =
          "https://github.com/Ts1ngyun/kaslana1337/issues/" + issue.number;
        link.textContent = issue.title;
        item.append(link);
        list.append(item);
      }
      status.textContent = letters.length
        ? "最近的来信"
        : "近期还没有来信。可以前往 GitHub 查看全部留言。";
      complete = true;
    } catch {
      status.textContent = "暂时读不到来信。可以直接前往 GitHub 查看留言。";
      retry.hidden = false;
    } finally {
      loading = false;
      clearTimeout(timer);
    }
  }
  preview.addEventListener("toggle", () => {
    if (preview.open) loadLetters();
  });
  retry.addEventListener("click", loadLetters);
})();
