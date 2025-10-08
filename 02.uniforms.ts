export function main() {
  const vertexShaderSource = `#version 300 es

uniform float uPointSize;
uniform vec2 uPosition;

void main()
{
	gl_Position = vec4(uPosition, 0.0, 1.0); // gl position needs vec4, so add the last 2 elements statically
	gl_PointSize = uPointSize;
}`

  const fragmentShaderSource = `#version 300 es

precision mediump float;
uniform int uIndex;
uniform vec4 uColors[3]; // array that has 3 vec4's; each vec4 lement represents Red, Blue, Green
out vec4 fragColor;

void main()
{
	fragColor = uColors[uIndex];
}`

  const canvas = document.querySelector("canvas")
  if (!canvas) throw new Error("Canvas #canvas not found")
  const gl = canvas?.getContext("webgl2")
  if (!gl) throw new Error("WebGL2 not supported")

  const program = gl?.createProgram()

  const vertexShader = gl.createShader(gl.VERTEX_SHADER) // step.1
  if (!vertexShader) throw new Error("returning null for vertex shader")
  gl.shaderSource(vertexShader, vertexShaderSource) // step.2
  gl.compileShader(vertexShader) // step.3
  gl.attachShader(program, vertexShader) // step.4

  const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER) // step.1
  if (!fragmentShader) throw new Error("returning null for fragment shader")
  gl.shaderSource(fragmentShader, fragmentShaderSource) // step.2
  gl.compileShader(fragmentShader) // step.3
  gl.attachShader(program, fragmentShader) // step.4

  gl.linkProgram(program)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.log(gl.getShaderInfoLog(vertexShader))
    console.log(gl.getShaderInfoLog(fragmentShader))
  }

  gl.useProgram(program)

  const uPositionLoc = gl.getUniformLocation(program, "uPosition")
  gl.uniform2f(uPositionLoc, 0, -0.1) //uniform2f: webgl setter for vec2 of floats in shader program

  const uPointSizeLoc = gl.getUniformLocation(program, "uPointSize")
  gl.uniform1f(uPointSizeLoc, 100) //uniform1f: webgl setter for float in shader program

  const uIndexLoc = gl.getUniformLocation(program, "uIndex")
  const uColorsLoc = gl.getUniformLocation(program, "uColors")

  gl.uniform1i(uIndexLoc, 0) // set which element of uColors (RGB) you want to get; 0=red, 1=blue, 2=green

  // prettier-ignore
  gl.uniform4fv(uColorsLoc, [
    1,0,0,1, // red
    0,1,0,1, // blue
    0,0,1,1, // green
  ])
  gl.drawArrays(gl.POINTS, 0, 1)

  // separate draw call: draw another smaller square on the right hand side
  gl.uniform2f(uPositionLoc, 0.7, -0.3)
  gl.uniform1f(uPointSizeLoc, 25)
  gl.drawArrays(gl.POINTS, 0, 1)
}

/*
Note:
- you can comment // in GLSL for shader programs
- uniforms are global variables defined in shader and set by JS code
- they remain constant, so can't change during a draw call
- you can think of uniform locations as pointer that points to GPU memory location that this cvalue should be set
- you set the uniform value only once after shader is compiled and linked (that's when the uniform location is set in GPU memory)
- uniform data type you define inside shader program in GLSL determins the specific JS uniform setter function (e.g. vec2 => uniform2f(), ivec2 => uniform2i())
- difference between uniform2f(loc, (1,2)) and uniform2fv(loc, [1, 2]) setters.
*/
