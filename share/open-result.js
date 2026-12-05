const resultLink = document.getElementById("result-link");
const resultUrl = new URL(resultLink.href);
const prefix = "#result=";
const winnerId = resultUrl.hash.slice(prefix.length);
const incomingUrl = new URL(window.location.href);
const sharedResult = incomingUrl.searchParams.get("r") ??
  (incomingUrl.hash.startsWith(prefix) ? incomingUrl.hash.slice(prefix.length) : "");
const incomingWinner = sharedResult.split(/[,;]/, 1)[0];
if (incomingWinner === winnerId) {
  resultUrl.hash = prefix + sharedResult;
}
window.location.replace(resultUrl.href);
