window.loadComponentTemplate = async function (url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Komponenten-Template konnte nicht geladen werden: ${url}`);
    }

    const templateDocument = new DOMParser().parseFromString(
        await response.text(),
        "text/html"
    );
    const template = templateDocument.querySelector("template");

    if (!template) {
        throw new Error(`Kein HTML-Template in der Komponentendatei gefunden: ${url}`);
    }

    return template.content.cloneNode(true);
};
