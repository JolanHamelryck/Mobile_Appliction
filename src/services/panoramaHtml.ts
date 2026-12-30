// Draws an equirectangular photo as a sphere you can drag around. The page reports "ready" or "error".
// The server sends no CORS headers, so the page must be loaded with the photo's origin as base URL.
export function buildPanoramaHtml(imageUrl: string, background: string): string {
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<style>
  html, body { margin: 0; height: 100%; overflow: hidden; background: ${background}; }
  canvas { display: block; width: 100%; height: 100%; touch-action: none; }
</style>
</head>
<body>
<canvas></canvas>
<script>
(function () {
  function report(message) {
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(message);
    document.body.setAttribute('data-state', message);
  }
  var canvas = document.querySelector('canvas');
  var gl = canvas.getContext('webgl');
  if (!gl) return report('error');

  var program = gl.createProgram();
  [[gl.VERTEX_SHADER, 'attribute vec2 point; varying vec2 screen; void main() { screen = point; gl_Position = vec4(point, 0.0, 1.0); }'],
   [gl.FRAGMENT_SHADER, 'precision highp float; varying vec2 screen; uniform sampler2D photo; uniform float yaw; uniform float pitch; uniform float aspect;' +
     'void main() { vec3 ray = normalize(vec3(screen.x * aspect, screen.y, -1.0));' +
     'float y = ray.y * cos(pitch) - ray.z * sin(pitch); float z = ray.y * sin(pitch) + ray.z * cos(pitch);' +
     'float u = fract(0.5 + (atan(ray.x, -z) + yaw) / 6.2831853); float v = 0.5 - asin(clamp(y, -1.0, 1.0)) / 3.1415927;' +
     'gl_FragColor = texture2D(photo, vec2(u, v)); }']
  ].forEach(function (source) {
    var shader = gl.createShader(source[0]);
    gl.shaderSource(shader, source[1]);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return report('error');
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var point = gl.getAttribLocation(program, 'point');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);

  var yaw = 0, pitch = 0, last = null, loaded = false;
  function draw() {
    if (!loaded) return;
    canvas.width = canvas.clientWidth * window.devicePixelRatio;
    canvas.height = canvas.clientHeight * window.devicePixelRatio;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(gl.getUniformLocation(program, 'yaw'), yaw);
    gl.uniform1f(gl.getUniformLocation(program, 'pitch'), pitch);
    gl.uniform1f(gl.getUniformLocation(program, 'aspect'), canvas.width / canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  canvas.addEventListener('pointerdown', function (event) {
    last = event;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', function (event) {
    if (!last) return;
    var step = 2 / canvas.clientHeight;
    yaw -= (event.clientX - last.clientX) * step;
    // Stop before the bottom edge of the photo, which is not part of the room.
    pitch = Math.max(-0.45, Math.min(1.2, pitch + (event.clientY - last.clientY) * step));
    last = event;
    draw();
  });
  ['pointerup', 'pointercancel'].forEach(function (name) {
    canvas.addEventListener(name, function () { last = null; });
  });
  window.addEventListener('resize', draw);

  var image = new Image();
  image.onerror = function () { report('error'); };
  image.onload = function () {
    try {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    } catch (error) {
      return report('error');
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    loaded = true;
    draw();
    report('ready');
  };
  image.src = ${JSON.stringify(imageUrl)};
})();
</script>
</body>
</html>`;
}
