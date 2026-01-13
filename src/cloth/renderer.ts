import { Flag, STRIDE } from './sim'

/** Small WebGL renderer: one lit, textured mesh per flag and a ribbon for the cord. */

const FLAG_VERTEX = `
attribute vec3 aPos;
attribute vec3 aNor;
attribute vec2 aUv;
uniform vec2 uRes;
varying vec3 vNor;
varying vec2 vUv;
varying float vDepth;
const float EYE = 1500.0;
void main() {
  vec2 mid = uRes * vec2(0.5, 0.4);
  float s = EYE / (EYE - aPos.z);
  vec2 p = mid + (aPos.xy - mid) * s;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, -aPos.z / 3000.0, 1.0);
  vNor = aNor;
  vUv = aUv;
  vDepth = aPos.z;
}`

const FLAG_FRAGMENT = `
precision mediump float;
uniform sampler2D uTex;
varying vec3 vNor;
varying vec2 vUv;
varying float vDepth;
void main() {
  vec4 cloth = texture2D(uTex, vUv);
  if (cloth.a < 0.02) discard;
  vec3 n = normalize(vNor);
  float facing = n.z < 0.0 ? -1.0 : 1.0;
  n *= facing;
  vec3 key = normalize(vec3(-0.62, -0.42, 0.66));
  vec3 sun = normalize(vec3(0.55, -0.5, -0.45));
  float lit = dot(n, key);
  float light = 0.56 + 0.58 * lit;
  float through = pow(clamp(dot(n, -sun) * 0.5 + 0.5, 0.0, 1.0), 2.2);
  vec3 base = cloth.rgb / max(cloth.a, 0.001);
  vec3 c = base * light;
  c += base * base * through * 0.42;
  c *= mix(0.86, 1.06, smoothstep(-70.0, 60.0, vDepth));
  if (facing < 0.0) c = mix(c, vec3(dot(c, vec3(0.33))), 0.12) * 0.94;
  gl_FragColor = vec4(c, 1.0) * cloth.a;
}`

const CORD_VERTEX = `
attribute vec3 aPos;
attribute vec2 aSide;
uniform vec2 uRes;
varying vec2 vSide;
const float EYE = 1500.0;
void main() {
  vec2 mid = uRes * vec2(0.5, 0.4);
  float s = EYE / (EYE - aPos.z);
  vec2 p = mid + (aPos.xy - mid) * s;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.02, 1.0);
  vSide = aSide;
}`

const CORD_FRAGMENT = `
precision mediump float;
varying vec2 vSide;
void main() {
  float round = sqrt(max(0.0, 1.0 - vSide.y * vSide.y));
  float twist = 0.5 + 0.5 * sin(vSide.x * 0.9 + vSide.y * 2.4);
  vec3 c = mix(vec3(0.42, 0.36, 0.28), vec3(0.93, 0.89, 0.8), round * (0.45 + 0.55 * twist));
  float a = smoothstep(1.0, 0.7, abs(vSide.y));
  gl_FragColor = vec4(c, 1.0) * a;
}`

type Context = WebGLRenderingContext | WebGL2RenderingContext

const CONTEXT_OPTIONS: WebGLContextAttributes = {
  alpha: true,
  antialias: true,
  premultipliedAlpha: true,
  depth: true,
  powerPreference: 'low-power',
}

function compile(gl: Context, vertex: string, fragment: string): WebGLProgram {
  const program = gl.createProgram()
  if (!program) throw new Error('Could not create a WebGL program')
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) throw new Error('Could not create a WebGL shader')
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed to compile')
    }
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'WebGL program failed to link')
  }
  return program
}

function required<T>(value: T | null, what: string): T {
  if (value === null) throw new Error(`WebGL: missing ${what}`)
  return value
}

export class ClothRenderer {
  private readonly gl: Context
  /** The prints are not power-of-two sized, and WebGL 1 cannot build mipmaps for those. */
  private readonly mipmaps: boolean
  private readonly flagProgram: WebGLProgram
  private readonly cordProgram: WebGLProgram
  private readonly flagBuffer: WebGLBuffer
  private readonly cordBuffer: WebGLBuffer
  private readonly indexBuffer: WebGLBuffer
  private readonly indexCount: number
  private readonly textures: WebGLTexture[] = []
  private width = 1
  private height = 1

  constructor(canvas: HTMLCanvasElement) {
    const modern = canvas.getContext('webgl2', CONTEXT_OPTIONS)
    const gl = modern ?? canvas.getContext('webgl', CONTEXT_OPTIONS)
    if (!gl) throw new Error('WebGL is not available')
    this.gl = gl
    this.mipmaps = modern !== null
    this.flagProgram = compile(gl, FLAG_VERTEX, FLAG_FRAGMENT)
    this.cordProgram = compile(gl, CORD_VERTEX, CORD_FRAGMENT)
    this.flagBuffer = required(gl.createBuffer(), 'flag buffer')
    this.cordBuffer = required(gl.createBuffer(), 'cord buffer')
    this.indexBuffer = required(gl.createBuffer(), 'index buffer')
    const indices = Flag.indices()
    this.indexCount = indices.length
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LEQUAL)
  }

  setTexture(index: number, source: HTMLCanvasElement): void {
    const { gl } = this
    const texture = this.textures[index] ?? required(gl.createTexture(), 'texture')
    this.textures[index] = texture
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, this.mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    if (this.mipmaps) gl.generateMipmap(gl.TEXTURE_2D)
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic')
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4)
  }

  resize(width: number, height: number, dpr: number): void {
    const { gl } = this
    this.width = width
    this.height = height
    gl.canvas.width = Math.round(width * dpr)
    gl.canvas.height = Math.round(height * dpr)
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height)
  }

  draw(flags: readonly Flag[], cord: Float32Array): void {
    const { gl } = this
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

    gl.useProgram(this.cordProgram)
    gl.uniform2f(gl.getUniformLocation(this.cordProgram, 'uRes'), this.width, this.height)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.cordBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, cord, gl.DYNAMIC_DRAW)
    this.attribute(this.cordProgram, 'aPos', 3, 5, 0)
    this.attribute(this.cordProgram, 'aSide', 2, 5, 3)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, cord.length / 5)

    gl.useProgram(this.flagProgram)
    gl.uniform2f(gl.getUniformLocation(this.flagProgram, 'uRes'), this.width, this.height)
    gl.uniform1i(gl.getUniformLocation(this.flagProgram, 'uTex'), 0)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer)
    flags.forEach((flag, i) => {
      const texture = this.textures[i]
      if (!texture) return
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.bindBuffer(gl.ARRAY_BUFFER, this.flagBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, flag.publish(), gl.DYNAMIC_DRAW)
      this.attribute(this.flagProgram, 'aPos', 3, STRIDE, 0)
      this.attribute(this.flagProgram, 'aNor', 3, STRIDE, 3)
      this.attribute(this.flagProgram, 'aUv', 2, STRIDE, 6)
      gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0)
    })
  }

  /** Frees GPU memory but keeps the context: React may mount again on the same canvas. */
  dispose(): void {
    const { gl } = this
    this.textures.forEach(t => gl.deleteTexture(t))
    gl.deleteBuffer(this.flagBuffer)
    gl.deleteBuffer(this.cordBuffer)
    gl.deleteBuffer(this.indexBuffer)
    gl.deleteProgram(this.flagProgram)
    gl.deleteProgram(this.cordProgram)
  }

  private attribute(program: WebGLProgram, name: string, size: number, stride: number, offset: number): void {
    const { gl } = this
    const location = gl.getAttribLocation(program, name)
    if (location < 0) return
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride * 4, offset * 4)
  }
}
