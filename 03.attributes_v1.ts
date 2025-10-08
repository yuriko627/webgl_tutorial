export function main() {
  const vertexShaderSource = `#version 300 es

in vec2 aPosition; // naming convention: putting a for attribute variables
in float aPointSize;
in vec3 aColor;
out  vec3 vColor; // forwarding the vColor attribute to the fragment shader

void main()
{
	// dynamically definining the position, point size, and color using attributes
	gl_Position = vec4(aPosition, 0.0, 1.0);
	gl_PointSize = aPointSize;
	vColor = aColor;
}`

  const fragmentShaderSource = `#version 300 es
precision mediump float;
in vec3 vColor;
out vec4 fragColor;

void main()
{
	fragColor = vec4(vColor, 1.0); // replacing the first three RGB element with vColor attribute variable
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

  // 1. Link the program
  gl.linkProgram(program)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.log(gl.getShaderInfoLog(vertexShader))
    console.log(gl.getShaderInfoLog(fragmentShader))
  }

  gl.useProgram(program)

  // prettier-ignore
  const bufferData = new Float32Array([
	0, 0, 				100,		1,0,0,
	0.5, -0.8,			32,			0,1,0,
	-0.9, 0.5,			50,			0,0,1,
])

  // 2. get the attributes location
  const aPositionLoc = gl.getAttribLocation(program, "aPosition") // 0
  const aPointSizeLoc = gl.getAttribLocation(program, "aPointSize") // 1
  const aColorLoc = gl.getAttribLocation(program, "aColor") // 2

  console.log(aPositionLoc, aPointSizeLoc, aColorLoc) // 0 1 2

  // 3. enable the attributes
  gl.enableVertexAttribArray(aPositionLoc)
  gl.enableVertexAttribArray(aPointSizeLoc)
  gl.enableVertexAttribArray(aColorLoc)

  const buffer = gl.createBuffer() // we need buffer to hold attribute data
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer) // bind array buffer target to our buffer
  gl.bufferData(gl.ARRAY_BUFFER, bufferData, gl.STATIC_DRAW)

  gl.vertexAttribPointer(aPositionLoc, 2, gl.FLOAT, false, 6 * 4, 0) // 6 floats per vetex
  gl.vertexAttribPointer(aPointSizeLoc, 1, gl.FLOAT, false, 6 * 4, 2 * 4)
  gl.vertexAttribPointer(aColorLoc, 3, gl.FLOAT, false, 6 * 4, 3 * 4)
  gl.drawArrays(gl.POINTS, 0, 3)
}

/*
Note:
- Attributes are additional information to vertices (color, transparency, texture, etc)
- Attributes are the same as uniform, except, they're mutable variable defined only in vertex shaders
- With attributes, you can draw not only one point, but multiple points to draw lines (2 pts), triangles (3 pts), complex 3D objecst (n pts), which requires multiple draw calls. Attribute values change in one draw call, which makes it possible to draw multiple vertices from data stroed in array buffers
- You define attributes like `in vec4 aPosition` inside vertex shader
- You can forward attribute from Vertex shader (VS) to Framgment shader (FS) by writing `out vec4 aPosition` in VS, and `in vec4 aPosition` in FS
- Forwarding process: JS -> `in` in VS -> `out` in VS -> `in` in FS -> `out` in FS -> frame buffer/canvas
- max number of attributes you can have is at least 16, 32, depends on the machine, you can check with gl.getParameter(gl.MAX_VERTEX_ATTRIBS)
- attribute location does NOT change after compiling and linking
- setting attribute location statically inside VS: `layout(location = 0) in vec2 aAttributeName`
- you get int number (like 0, 1, 2, etc) for attributes locations. if the attributes are not used or there is a typo, you get -1

*/
