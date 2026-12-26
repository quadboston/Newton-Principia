// Converts colors. A color is an array [red, green, blue, opacity], where red,
// green and blue are from 0 to 255, and opacity is from 0 to 1 and optional.
(function () {
    const ns = window.b$l;
    ns.colorToRgb = colorToRgb;
    ns.colorToRgba = colorToRgba;
    ns.hslToColor = hslToColor;
    return;


    function colorToRgb([red, green, blue]) {
        return `rgb(${[red, green, blue].map(Math.floor).join()})`;
    }

    //black if there is no color
    function colorToRgba(color) {
        const [red, green, blue, opacity = 1] = color || [0, 0, 0];
        return `rgba(${[red, green, blue].map(Math.floor).join()},${opacity})`;
    }

    //hue is in degrees, from 0 to 360; saturation and lightness are from 0 to
    //100. See https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative
    function hslToColor(hue, saturation, lightness) {
        const light = lightness / 100;
        const amplitude = saturation / 100 * Math.min(light, 1 - light);
        return [0, 8, 4].map(offset => {
            const k = (offset + hue / 30) % 12;
            const part = light - amplitude * Math.max(-1, Math.min(k - 3, 9 - k, 1));
            return Math.round(part * 255);
        });
    }
})();
