async function loadComponent(selector, url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Failed to load component ${url}: ${response.statusText}`);
    }
    const html = await response.text();
    const target = document.querySelector(selector);
    if (!target) {
        console.warn(`Target element not found for selector: ${selector}`);
        return;
    }
    target.innerHTML = html;
}

async function loadAllComponents() {
    const v = "?v=3";
    await Promise.all([
        loadComponent("#header", "component/header.html" + v),
        loadComponent("#hero", "component/hero.html" + v),
        loadComponent("#about", "component/about.html" + v),
        loadComponent("#education", "component/education.html" + v),
        loadComponent("#experience", "component/experience.html" + v),
        loadComponent("#project", "component/project.html" + v),
        loadComponent("#skill", "component/skill.html" + v),
        loadComponent("#contact", "component/contact.html" + v),
        loadComponent("#footer", "component/footer.html" + v),
    ]);
    console.log("All components loaded successfully");
    // Dispatch a custom event to notify script.js that elements are available in the DOM
    document.dispatchEvent(new Event('componentsLoaded'));
}

loadAllComponents().catch(error => console.error(error));

  