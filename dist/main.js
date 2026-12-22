var canvas = document.querySelector("#canv");
var gl = canvas.getContext("webgl2");
if (!gl) {
  throw new console.error("couldnt get canvs");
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

var vao = gl.createVertexArray()

gl.bindVertex
