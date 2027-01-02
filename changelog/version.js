(function () {
    var ns          = window.b$l        = window.b$l        || {};
    var fapp        = ns.fapp           = ns.fapp           || {};
    fapp.version = '1.1'; //application version

    fapp.buildDateString = "2027-01-01"; //date of the release, in GMT
 })();


function decryptEmail(encoded) {
    window.location.href = "mailto:" + atob(encoded);
}
