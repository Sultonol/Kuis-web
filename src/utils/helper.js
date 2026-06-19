export function decodeText(text) {
  const element = document.createElement('textarea');
  element.innerHTML = text;
  return element.value;
}

export function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

export function formatTime(seconds) {
  const minute = Math.floor(seconds / 60);
  const second = seconds % 60;

  const minuteText = minute < 10 ? '0' + minute : minute;
  const secondText = second < 10 ? '0' + second : second;

  return minuteText + ':' + secondText;
}
