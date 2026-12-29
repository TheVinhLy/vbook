var BASE_URL = "https://www.wattpad.com";
var UA = "Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
var LIMIT = 20;
var LANGS = { "Tiếng Việt": 19, "English": 1, "简体中文": 7, "繁體中文": 30, "日本語": 8, "한국어": 9, "Bahasa Indonesia": 5, "ภาษาไทย": 32, "Filipino": 37, "Español": 3, "Français": 2, "Deutsch": 4, "Português": 11, "Русский": 12 };
function lang() {
    var name = "Tiếng Việt";
    try {
        if (typeof CONFIG_LANGUAGE !== "undefined" && CONFIG_LANGUAGE) name = CONFIG_LANGUAGE;
    } catch (e) {}
    return LANGS[name] || 19;
}
function get(url, queries) {
    var opt = { method: "GET", headers: { "User-Agent": UA } };
    if (queries) opt.queries = queries;
    return fetch(url, opt);
}
function listFields() {
    return "stories(id,title,user(name),cover,numParts,completed),total";
}
function storyId(url) {
    var m = String(url).match(/story\/(\d+)/);
    return m ? m[1] : String(url).replace(/\D/g, "");
}
function toItems(stories) {
    return stories.map(function (s) {
        return {
            name: s.title,
            link: BASE_URL + "/story/" + s.id,
            cover: s.cover || "",
            description: (s.user ? s.user.name : "") + " · " + (s.numParts || 0) + " chương" + (s.completed ? " · Hoàn thành" : ""),
            host: BASE_URL
        };
    });
}
