function revealTopic() {
  const topic = document.getElementById(location.hash.slice(1));

  if (topic instanceof HTMLDetailsElement) {
    topic.open = true;
  }
}

revealTopic();
window.addEventListener("hashchange", revealTopic);
