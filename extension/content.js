function extractJobInfo() {
    const url = window.location.href;
    let title = "";
    let company = "";
    let description = "";

    if (url.includes("linkedin.com")) {
        title = document.querySelector(".job-details-jobs-unified-top-card__job-title")?.innerText ||
            document.querySelector("h1.t-24")?.innerText || "";
        company = document.querySelector(".job-details-jobs-unified-top-card__company-name")?.innerText ||
            document.querySelector(".jobs-unified-top-card__company-name")?.innerText || "";
        description = document.querySelector("#job-details")?.innerText ||
            document.querySelector(".jobs-description__content")?.innerText || "";
    } else if (url.includes("indeed.com")) {
        title = document.querySelector(".jobsearch-JobInfoHeader-title")?.innerText || "";
        company = document.querySelector("[data-company-name='true']")?.innerText || "";
        description = document.querySelector("#jobDescriptionText")?.innerText || "";
    }

    return {
        title: title.trim(),
        company: company.trim(),
        description: description.trim(),
        url: url
    };
}

// Send info to popup when requested
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "extractJob") {
        sendResponse(extractJobInfo());
    }
});
