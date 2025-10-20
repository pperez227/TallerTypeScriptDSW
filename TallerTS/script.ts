document.addEventListener('DOMContentLoaded', function () {
    const header = document.createElement("div");
    header.className = "bg-info text-white py-3 px-4 d-flex align-items-center gap-2";

    const icon = document.createElement("img");
    icon.src = "https://www.shutterstock.com/image-vector/tv-series-icon-home-theater-260nw-573339802.jpg";
    icon.alt = "TV icon"; 
    icon.style.width = "28px";
    icon.style.height = "28px";

    const title = document.createElement("h1");
    title.textContent = "TV Series";
    title.className = "h5 mb-0 fw-semibold";

    header.appendChild(icon);
    header.appendChild(title);
    
    const app = document.getElementById("app");
    if (app) {
        app.appendChild(header);
    }
});