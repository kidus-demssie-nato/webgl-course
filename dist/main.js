var canvas = document.querySelector("#canv");
var gl = canvas.getContext("webgl2");
if (!gl) {
  throw new console.error("couldnt get canvs");
}

function resizeCanvasToDisplaySize(canvas) {
  // Lookup the size the browser is displaying the canvas in CSS pixels.
  const displayWidth  = canvas.clientWidth;
  const displayHeight = canvas.clientHeight;

  // Check if the canvas is not the same size.
  const needResize = canvas.width  !== displayWidth ||
  canvas.height !== displayHeight;

  if (needResize) {
    // Make the canvas the same size
    canvas.width  = displayWidth;
    canvas.height = displayHeight;
  }

  return needResize;
}

var vertexShaderSource = `#version 300 es
in vec4 a_postion;

void main(){
    gl_Position = a_postion;
}`;
var fragmentShaderSource = `#version 300 es
precision highp float;
out vec4 outColor;
void main(){
    outColor = vec4(1,0,0.5,1);
}`;
function createShader(gl, type, source) {
  var shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    return shader;
  }
  console.log(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
}
var vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
var fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);

function createProgram(gl, vertexShader, fragmentShader) {
  var program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return program;
  }
  console.log(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
}
var program = createProgram(gl, vertexShader, fragmentShader);

var positionattributeLocation = gl.getAttribLocation(program, "a_postion");
var positionBuffer = gl.createBuffer();

gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

var positionData = [0, 0, 0, 0.5, 0.7, 0];

gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positionData), gl.STATIC_DRAW);

var vao = gl.createVertexArray();

//gl.bindVertexArray(vao);
gl.enableVertexAttribArray(positionattributeLocation);

gl.vertexAttribPointer(positionattributeLocation, 2, gl.FLOAT, false, 0, 0);

resizeCanvasToDisplaySize(gl.canvas)

gl.viewport(0,0,gl.canvas.width,gl.canvas.height)

gl.clearColor(0,0,0,0)
gl.clear(gl.COLOR_BUFFER_BIT)

gl.useProgram(program)
//gl.bindVertexArray(vao)

gl.drawArrays(gl.TRIANGLES,0,3)
