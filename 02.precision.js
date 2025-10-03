export function main() {
  const vertexShaderSource = `#version 300 es

void main()
{
	gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
	gl_PointSize = 150.0;
}`

  const fragmentShaderSource = `#version 300 es
precision mediump float;
out vec4 fragColor;

void main()
{
	fragColor = vec4(0.0, 0.0, 0.0, 1.0);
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

  gl.drawArrays(gl.POINTS, 0, 1)
}
