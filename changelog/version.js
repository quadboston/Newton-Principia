(function () {
    var ns          = window.b$l        = window.b$l        || {};
    var fapp        = ns.fapp           = ns.fapp           || {};
    fapp.version = '1.0'; //application version
    fapp.versionColor = 'DodgerBlue'; //color for version display

    // //\\ updated automatically. Don't edit this string.
    fapp.buildDateString = "2026-12-26"; //build date
    // \\// updated automatically. Don't edit this string.
 })();


function decryptEmail(encoded) {
    window.location.href = "mailto:" + atob(encoded);
}
