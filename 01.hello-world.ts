export function main() {
  const vertexShaderSource = `#version 300 es

void main()
{
	gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
	gl_PointSize = 150.0; // hard-coded, statically defined -> see 03.attributes to dynamically define this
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

  // draw call: draw the point in the center
  gl.drawArrays(gl.POINTS, 0, 1)
}

/*
Note:
- Overall Flow, you write two shader programs, Vertex Shader and Fragment Shader, and "compile", "link", and "use" them. Then, they will be executed in GPU for your draw call such as "drawArrays".
- For both Vertex Shader and Fragment Shader, you have to do the following step:
1. Create shader by calling gl.createShader(gl.VERTEX_SHADER)
2. Set GLSL source by calling gl.shaderSource(vertexShader, vertexShaderSource)
3. Compile Shader by calling gl.compileShader(vertexShader)
4. Attached to Program by gl.attachShader(program, vertexShader)
Then you can call gl.linkProgram(program) and gl.useProgram(program)

- Where do you have to specify precision?: for the vast majority cases, only in fragment shader, only for floats. something like "mediump" (this is the most common) "highp"

*/
