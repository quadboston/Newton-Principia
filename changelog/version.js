(function () {
    var ns          = window.b$l        = window.b$l        || {};
    var fapp        = ns.fapp           = ns.fapp           || {};
    fapp.version = '1.1'; //application version

    // //\\ updated automatically. Don't edit this string.
    fapp.buildDateString = "2027-01-01"; //build date
    // \\// updated automatically. Don't edit this string.
 })();


function decryptEmail(encoded) {
    window.location.href = "mailto:" + atob(encoded);
}
