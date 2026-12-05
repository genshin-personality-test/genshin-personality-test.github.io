const resultLink = document.getElementById("result-link");
const resultUrl = new URL(resultLink.href);
const winnerId = resultUrl.hash.slice("#result=".length);
const incomingHash = window.location.hash;
const incomingWinner = incomingHash.slice("#result=".length).split(/[,;]/, 1)[0];
if (incomingHash.startsWith("#result=") && incomingWinner === winnerId) {
  resultUrl.hash = incomingHash;
}
window.location.replace(resultUrl.href);
