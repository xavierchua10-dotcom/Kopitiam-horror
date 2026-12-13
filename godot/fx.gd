extends Node3D
# Things you can see come out: sugar, beans, powder, water. Also the cloth, box, sack, kettle and spoon.

# a looping stream of grains from "a" falling into "b"
var a := Vector3.ZERO
var b := Vector3.ZERO
var grains: Array = []
var rate := 1.6
var spread := 0.012
var tumble := true
var draining := false

static func mat(col: String, rough := 0.7, metal := 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(col)
	m.roughness = rough
	m.metallic = metal
	return m

static func part(parent: Node3D, mesh: Mesh, m: Material, pos := Vector3.ZERO, rot := Vector3.ZERO, scl := Vector3.ONE) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = m
	mi.position = pos
	mi.rotation = rot
	mi.scale = scl
	parent.add_child(mi)
	return mi

static func box(size: Vector3) -> BoxMesh:
	var m := BoxMesh.new()
	m.size = size
	return m

static func cyl(top: float, bottom: float, h: float) -> CylinderMesh:
	var m := CylinderMesh.new()
	m.top_radius = top
	m.bottom_radius = bottom
	m.height = h
	return m

static func ball(r: float) -> SphereMesh:
	var m := SphereMesh.new()
	m.radius = r
	m.height = r * 2.0
	m.radial_segments = 8
	m.rings = 4
	return m

func stream(from: Vector3, to: Vector3, mesh: Mesh, m: Material, n: int, scl := Vector3.ONE) -> void:
	a = from
	b = to
	for i in n:
		var turn := Vector3(randf() * TAU, randf() * TAU, randf() * TAU) if tumble else Vector3.ZERO
		var g := part(self, mesh, m, a, turn, scl)
		g.visible = false
		grains.append([g, -float(i) / n, Vector3(randf_range(-1, 1), randf_range(-1, 1), randf_range(-1, 1))])

# let what is already falling land, then disappear
func stop() -> void:
	draining = true

func _process(dt: float) -> void:
	var alive := false
	for it in grains:
		var was: float = it[1]
		it[1] = was + dt * rate
		if draining and (was < 0.0 or it[1] >= 1.0):
			it[1] = -INF
		elif it[1] >= 1.0:
			it[1] = fposmod(it[1], 1.0)
		var t: float = it[1]
		var node: Node3D = it[0]
		node.visible = t >= 0.0
		if t >= 0.0:
			alive = true
			node.position = Vector3(lerpf(a.x, b.x, t), lerpf(a.y, b.y, t * t), lerpf(a.z, b.z, t)) + it[2] * spread * (0.3 + t)
	if draining and not alive:
		queue_free()

static func label(parent: Node3D, text: String, pos: Vector3, col: String, px := 0.0006) -> void:
	var l := Label3D.new()
	l.text = text
	l.font_size = 64
	l.pixel_size = px
	l.modulate = Color(col)
	l.outline_size = 0
	l.position = pos
	parent.add_child(l)

static func sugar_box() -> Node3D:
	var n := Node3D.new()
	part(n, box(Vector3(0.13, 0.18, 0.07)), mat("f2e6c2"))
	part(n, box(Vector3(0.132, 0.07, 0.072)), mat("b8322a"), Vector3(0, -0.01, 0))
	label(n, "GULA", Vector3(0, -0.01, 0.0375), "fff3d6", 0.0007)
	part(n, box(Vector3(0.06, 0.005, 0.07)), mat("d8c99c"), Vector3(-0.05, 0.11, 0), Vector3(0, 0, 0.7))
	return n

static func kopi_sack() -> Node3D:
	var n := Node3D.new()
	part(n, cyl(0.075, 0.095, 0.2), mat("8a5a32", 0.95))
	part(n, cyl(0.085, 0.075, 0.035), mat("a5744a", 0.95), Vector3(0, 0.115, 0))
	part(n, cyl(0.062, 0.062, 0.004), mat("2a170a", 0.9), Vector3(0, 0.134, 0))
	part(n, box(Vector3(0.11, 0.07, 0.004)), mat("efe3c4"), Vector3(0, -0.01, 0.089), Vector3(-0.1, 0, 0))
	label(n, "KOPI", Vector3(0, -0.008, 0.094), "4a2a12", 0.0006)
	return n

# a soft folded cloth with two red stripes
static func cloth() -> MeshInstance3D:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var nx := 20
	var nz := 16
	var point := func(i: int, j: int) -> Vector3:
		var u := float(i) / nx - 0.5
		var v := float(j) / nz - 0.5
		var y := 0.012 + 0.012 * sin(u * 19.0 + v * 7.0) * cos(v * 13.0) + 0.006 * sin(u * 41.0 - v * 23.0)
		var edge := maxf(absf(u), absf(v))
		y = lerpf(y, 0.003, clampf((edge - 0.4) * 10.0, 0.0, 1.0))
		return Vector3(u * 0.3 + sin(v * 9.0) * 0.008, y, v * 0.23 + sin(u * 11.0) * 0.008)
	for i in nx:
		for j in nz:
			var col := Color("c23b30") if (i / 4) % 2 == 0 and (j / 4) % 2 == 0 else (Color("eeeae0") if (i / 4) % 2 == 1 and (j / 4) % 2 == 1 else Color("de9088"))
			for q in [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]:
				st.set_color(col)
				st.add_vertex(point.call(i + q[0], j + q[1]))
	st.generate_normals()
	var mi := MeshInstance3D.new()
	mi.mesh = st.commit()
	var m := StandardMaterial3D.new()
	m.vertex_color_use_as_albedo = true
	m.vertex_color_is_srgb = true
	m.roughness = 0.95
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	mi.material_override = m
	return mi

static func kettle() -> Node3D:
	var n := Node3D.new()
	var steel := mat("c9ccd1", 0.3, 0.7)
	part(n, cyl(0.055, 0.08, 0.13), steel)
	part(n, cyl(0.02, 0.055, 0.025), steel, Vector3(0, 0.077, 0))
	part(n, ball(0.014), mat("22201e"), Vector3(0, 0.097, 0))
	part(n, cyl(0.009, 0.018, 0.13), steel, Vector3(-0.105, 0.02, 0), Vector3(0, 0, 0.95))
	var grip := TorusMesh.new()
	grip.inner_radius = 0.045
	grip.outer_radius = 0.062
	part(n, grip, mat("22201e"), Vector3(0.075, 0.015, 0), Vector3(PI / 2, 0, 0))
	return n

static func spoon() -> Node3D:
	var n := Node3D.new()
	var steel := mat("d0d3d8", 0.3, 0.7)
	part(n, ball(0.028), steel, Vector3.ZERO, Vector3.ZERO, Vector3(1.0, 0.35, 0.8))
	part(n, box(Vector3(0.12, 0.006, 0.01)), steel, Vector3(0.08, 0.008, 0), Vector3(0, 0, 0.12))
	return n

# ---------- closing time ----------
static func ring(parent: Node3D, inner: float, outer: float, m: Material, pos: Vector3, rot := Vector3.ZERO) -> MeshInstance3D:
	var t := TorusMesh.new()
	t.inner_radius = inner
	t.outer_radius = outer
	return part(parent, t, m, pos, rot)

# a used kopitiam cup: saucer, green bands, handle, dregs and a spoon
static func dirty_cup(dregs := "4a2a14") -> Node3D:
	var n := Node3D.new()
	var white := mat("f4f1e8", 0.25)
	var green := mat("2f7d5b", 0.35)
	part(n, cyl(0.085, 0.06, 0.012), white, Vector3(0, 0.006, 0))
	ring(n, 0.074, 0.084, green, Vector3(0, 0.0125, 0))
	part(n, cyl(0.058, 0.04, 0.085), white, Vector3(0, 0.055, 0))
	ring(n, 0.05, 0.056, green, Vector3(0, 0.063, 0))
	ring(n, 0.051, 0.059, green, Vector3(0, 0.097, 0))
	ring(n, 0.017, 0.028, white, Vector3(0.067, 0.058, 0), Vector3(PI / 2, 0, 0))
	part(n, cyl(0.05, 0.05, 0.002), mat(dregs, 0.15), Vector3(0, 0.0985, 0))
	ring(n, 0.038, 0.047, mat("7a4a28", 0.2), Vector3(0.004, 0.0128, 0.003))
	part(n, box(Vector3(0.11, 0.005, 0.009)), mat("c9ccd1", 0.3, 0.7), Vector3(-0.01, 0.016, 0.062), Vector3(0, 0.35, 0))
	return n

# a lumpy tied rubbish bag
static func rubbish_bag(size := 1.0) -> Node3D:
	var n := Node3D.new()
	var black := mat("23232b", 0.28, 0.25)
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var point := func(i: int, j: int) -> Vector3:
		var th := PI * float(j) / 12.0
		var ph := TAU * float(i % 18) / 18.0
		var bump := 1.0 + 0.16 * sin(ph * 3.0 + th * 4.0) + 0.1 * sin(ph * 7.0 - th * 9.0)
		if j == 0 or j == 12:
			bump = 1.0
		var r := 0.17 * sin(th) * bump
		var y := 0.15 - 0.16 * cos(th) * (1.0 if th > PI / 2 else 0.75)
		return Vector3(r * cos(ph), y, r * sin(ph))
	for i in 18:
		for j in 12:
			for q in [[0, 0], [1, 1], [1, 0], [0, 0], [0, 1], [1, 1]]:
				st.add_vertex(point.call(i + q[0], j + q[1]))
	st.generate_normals()
	var body := st.commit()
	black.cull_mode = BaseMaterial3D.CULL_DISABLED
	part(n, body, black)
	part(n, cyl(0.028, 0.06, 0.06), black, Vector3(0, 0.29, 0))
	ring(n, 0.02, 0.036, mat("c7362b", 0.6), Vector3(0, 0.315, 0))
	part(n, cyl(0.004, 0.03, 0.08), black, Vector3(0.028, 0.35, 0), Vector3(0, 0, -0.6))
	part(n, cyl(0.004, 0.03, 0.08), black, Vector3(-0.028, 0.35, 0), Vector3(0, 0, 0.6))
	n.scale = Vector3.ONE * size
	return n

# an open green bin with rubbish showing
static func bin() -> Node3D:
	var n := Node3D.new()
	var green := mat("3f7a52", 0.55)
	var dark := mat("2d5a3c", 0.6)
	var body := cyl(0.25, 0.2, 0.6)
	body.cap_top = false
	green.cull_mode = BaseMaterial3D.CULL_DISABLED
	part(n, body, green, Vector3(0, 0.3, 0))
	ring(n, 0.238, 0.278, dark, Vector3(0, 0.6, 0))
	for i in 12:
		var a := TAU * i / 12.0
		part(n, box(Vector3(0.018, 0.46, 0.012)), dark, Vector3(cos(a) * 0.228, 0.29, sin(a) * 0.228), Vector3(0, -a + PI / 2, 0))
	part(n, box(Vector3(0.23, 0.09, 0.01)), mat("efe9d6"), Vector3(-0.234, 0.36, 0), Vector3(0, -PI / 2, 0))
	var l := Label3D.new()
	l.text = "SAMPAH"
	l.font_size = 64
	l.pixel_size = 0.0007
	l.modulate = Color("2d5a3c")
	l.outline_size = 0
	l.position = Vector3(-0.241, 0.36, 0)
	l.rotation.y = -PI / 2
	n.add_child(l)
	part(n, cyl(0.22, 0.22, 0.02), mat("1c1a18"), Vector3(0, 0.46, 0))
	for p in [[0.08, 0.52, 0.05, 0.065], [-0.09, 0.5, -0.06, 0.055], [-0.02, 0.51, 0.11, 0.045], [0.07, 0.49, -0.1, 0.05]]:
		part(n, ball(p[3]), mat("e8e4da", 0.9), Vector3(p[0], p[1], p[2]), Vector3(p[2] * 9.0, p[0] * 7.0, 0.4), Vector3(1.0, 0.7, 0.85))
	part(n, cyl(0.035, 0.028, 0.09), mat("d8c39a", 0.8), Vector3(-0.08, 0.56, 0.06), Vector3(0.9, 0, 0.5))
	for k in 3:
		part(n, box(Vector3(0.13, 0.008, 0.032)), mat("e8c23a", 0.6), Vector3(0.03 + 0.025 * (k - 1), 0.575 - 0.012 * absf(k - 1), 0.0), Vector3(0.35 * (k - 1), 0.7 * (k - 1), -0.25))
	return n

# soft steam rising from something hot
static func steam(amount := 14) -> CPUParticles3D:
	var tex := GradientTexture2D.new()
	tex.fill = GradientTexture2D.FILL_RADIAL
	tex.fill_from = Vector2(0.5, 0.5)
	tex.fill_to = Vector2(0.5, 0.0)
	var g := Gradient.new()
	g.colors = PackedColorArray([Color(1, 1, 1, 0.55), Color(1, 1, 1, 0.0)])
	tex.gradient = g
	var q := QuadMesh.new()
	q.size = Vector2(0.075, 0.075)
	var m := StandardMaterial3D.new()
	m.albedo_texture = tex
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
	m.vertex_color_use_as_albedo = true
	q.material = m
	var p := CPUParticles3D.new()
	p.mesh = q
	p.amount = amount
	p.lifetime = 1.8
	p.local_coords = true
	p.emission_shape = CPUParticles3D.EMISSION_SHAPE_SPHERE
	p.emission_sphere_radius = 0.02
	p.direction = Vector3.UP
	p.spread = 12.0
	p.gravity = Vector3.ZERO
	p.initial_velocity_min = 0.07
	p.initial_velocity_max = 0.12
	p.scale_amount_min = 0.7
	p.scale_amount_max = 1.5
	var fade := Gradient.new()
	fade.colors = PackedColorArray([Color(1, 1, 1, 0.0), Color(1, 1, 1, 0.8), Color(1, 1, 1, 0.0)])
	fade.offsets = PackedFloat32Array([0.0, 0.3, 1.0])
	p.color_ramp = fade
	return p
