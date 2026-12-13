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
