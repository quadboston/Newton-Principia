(function () {
    const ns	= window.b$l;

    //reg. ex for string aka rgba(4,4,4,0.1) to array
    ns.hslo_2_rgba_low8high = hslo_2_rgba_low8high;


    //was: function getRandomColor()
    ns.pars2colors = function (HUE, SATURATION, LIGHTNESS, OPACITY) {
        const DARKER = 0.8;

        //:gets pars
        const hue   = typeof HUE        === 'undefined' ? Math.random() * 359 : HUE;
        let satur = typeof SATURATION === 'undefined' ? 100                 : SATURATION;
        const light = typeof LIGHTNESS  === 'undefined' ? 50                  : LIGHTNESS;
        const opas  = typeof OPACITY    === 'undefined' ? 1                   : OPACITY;

        const resultColor = makeColor(light);
        resultColor.darkColor = makeColor(light * DARKER);

        //:never used and tested
        satur *= 0.5;
        resultColor.softColor = makeColor(70);

        ///does the job
        function makeColor(light) {
            const ligthStr = light.toFixed(2);

            const opasS = (opas === 1 && '1') || opas.toFixed(3);

            const hueS = hue.toFixed()
            const hsla = 'hsla( ' + hueS + ', ' + satur + '%, ' + ligthStr + '%, ' + opasS + ')';
            const hsl0 = 'hsla( ' + hueS + ', ' + satur + '%, ' + ligthStr + '%, 0 )'; //for gradients with 0 opacity at one stop

            const rgbArr = ns.hsl2rgb(hue, satur * 0.01, light * 0.01);
            const rr = 254.999 * rgbArr[0];
            const gg = 254.999 * rgbArr[1];
            const bb = 254.999 * rgbArr[2];
            const rrS = rr.toFixed();
            const ggS = gg.toFixed();
            const bbS = bb.toFixed();
            const ww = rrS + ',' +  ggS + ',' +  bbS;
            const rgb = 'rgb(' + ww + ')';
            const rgba = 'rgba(' + ww + ',' + opasS + ')';
            const rgbaCSS = rrS + '-' +  ggS + '-' +  bbS + '-' + opasS;

            return {
                hsl0: hsl0,
                hsla: hsla,
                rgb: rgb,
                rgba: rgba,
                hue: hue,
                satur: satur,
                light: light,
                rr: rr,
                gg: gg,
                bb: bb,
                rrS: rrS,
                ggS: ggS,
                bbS: bbS,
                opas: opas,
                rgbaCSS: rgbaCSS
            };
        };

        return resultColor;
    };

    /// HSL to RGB
    /// https://en.wikipedia.org/wiki/HSL_and_HSV#From_HSL
    /// credit: https://codepen.io/frantic1048/pen/LGGxZP   , but it has a mistake: "* 60"
    ns.hsl2rgb = function (hh, ss, ll) {
      const cc = (1 - Math.abs(2 * ll - 1)) * ss;
      const hue = hh / 60;
      const xx = cc * (1 - Math.abs(hue % 2 - 1));
      let rgb;

      if (hue >= 0 && hue <= 1) {
        rgb = [cc, xx, 0];
      } else if (hue >= 1 && hue <= 2) {
        rgb = [xx, cc, 0];
      } else if (hue >= 2 && hue <= 3) {
        rgb = [0, cc, xx];
      } else if (hue >= 3 && hue <= 4) {
        rgb = [0, xx, cc];
      } else if (hue >= 4 && hue <= 5) {
        rgb = [xx, 0, cc];
      } else if (hue >= 5 && hue <= 6) {
        rgb = [cc, 0, xx];
      } else {
        rgb = [0, 0, 0];
      }

      const mm = ll - 0.5 * cc;
      return [rgb[0] + mm, rgb[1] + mm, rgb[2] + mm];
    };


    ///array to color string:
    ///[ 123, 123, 123, 0.222 ] -> rgba(...
    ///
    ///input/output
    ///     falsy ---> rgba(0,0,0,1)
    ///     missed opacity ---> 1
    ns.colorToRgba = function (arr) {
        if (!arr || !Array.isArray(arr)) return "rgba(0,0,0,1)";
        let op = (typeof arr[3] !== 'undefined') ? arr[3] : 1;
        const r = Math.floor(arr[0]);
        const g = Math.floor(arr[1]);
        const b = Math.floor(arr[2]);
        op = op.toFixed(4);
        return 'rgba('+r+','+g+','+b+','+op+')';
    }
    //input: arr[0],arr[1],arr[2] must be integers
    ns.arr2rgb_rgba = function (arr) {
        if (!arr || !Array.isArray(arr)) return "rgba(0,0,0,1)";
        let op = (typeof arr[3] !== 'undefined') ? arr[3] : 1;
        const r = Math.floor(arr[0]);
        const g = Math.floor(arr[1]);
        const b = Math.floor(arr[2]);
        op = op.toFixed(4);
        const rgb = 'rgb('+r+','+g+','+b+')';
        const rgba = 'rgba('+r+','+g+','+b+','+op+')';
        return { rgb, rgba };
    }

    return;


    ///creates twin-colors: argument lowOpacity goes to rgba_low,
    ///        highOpacity goes to rgba_high,
    function hslo_2_rgba_low8high(hue, sat, light, lowOpacity, highOpacity) {
        highOpacity = typeof highOpacity === 'undefined' ? 1 : highOpacity;
        let corRack     = ns.pars2colors(hue, sat, light, lowOpacity);
        const rgb         = corRack.rgb;
        const rgba_low    = corRack.rgba;
        corRack         = ns.pars2colors(hue, sat, light, highOpacity);
        const rgba_high   = corRack.rgba;
        return { rgb, rgba_low, rgba_high, lowOpacity, highOpacity };
    }
})();
