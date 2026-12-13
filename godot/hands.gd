extends Node3D
# First-person arms, cut out of the player's own model (same idea as the web game).

const SHOW := false   # set to true to bring the hands back
const X0 := 0.26   # arm starts this far from the body's middle
const K := 1.25

var arms: Array = []        # [right, left]
var mode := "idle"
var show_t := 0.0           # seconds left for a one-off action
var held := ""              # a pose that stays until released: tray, mop, bag
var amount := 0.0
var t := 0.0
var lift_target := Vector3.ZERO
var sweep := 0.0            # -1..1, driven by the player's finger when wiping or mopping
var lift := 0.0             # raises the arms into the camera's view
var cup: Node3D             # what the hands hold while making and serving drinks
var jug: Node3D

func _ready() -> void:
	visible = false
	if not SHOW:
		set_process(false)
		return
	for side in [-1.0, 1.0]:
		arms.append(_make_arm(side))
	arms[0].screen = 1.0    # the model's right arm is on its -x side
	arms[1].screen = -1.0
	cup = _prop(0.052, 0.04, 0.09, "e4e0d2", 0.2)
	jug = _prop(0.05, 0.055, 0.13, "b9bcc0", 0.6)
	visible = false

func _make_arm(side: float) -> Dictionary:
	var g := Node3D.new()
	add_child(g)
	var up := Node3D.new()
	g.add_child(up)
	var roll := Node3D.new()
	roll.position.z = -0.02
	up.add_child(roll)
	var model: Node3D = load("res://models/player.glb").instantiate()
	roll.add_child(model)
	for ap in model.find_children("*", "AnimationPlayer", true, false):
		ap.queue_free()
	var mi: MeshInstance3D = model.find_children("*", "MeshInstance3D", true, false)[0]
	_cut(mi, side)
	mi.extra_cull_margin = 5.0
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	# move the cut shoulder to the origin and point the arm forward, palm down
	var shoulder := Vector3(side * X0, 1.346 + 0.044 * X0, -0.027 - 0.104 * X0)
	var along := Vector3(side, 0.044, -0.104).normalized()
	var to_x := Basis(Quaternion(along, Vector3(side, 0, 0)))
	var turn := Basis(Vector3(0, 0, -1), Vector3(0, 1, 0), Vector3(1, 0, 0)) if side > 0 else Basis(Vector3(0, 0, 1), Vector3(0, 1, 0), Vector3(-1, 0, 0))
	var b := turn * Basis.from_scale(Vector3.ONE * K) * to_x
	model.transform = Transform3D(b, b * -shoulder)
	var sk: Skeleton3D = model.find_children("*", "Skeleton3D", true, false)[0]
	var prefix := "mixamorig" + ("Right" if side < 0 else "Left") + "Hand"
	var chain := func(names: Array) -> Array:
		var out: Array = []
		for n in names:
			var i := sk.find_bone(prefix + n[0])
			if i >= 0:
				out.append([i, n[1]])
		return out
	return {"g": g, "up": up, "roll": roll, "sk": sk, "side": side, "screen": 1.0, "grip": 0.1, "turn": 0.0,
		"fingers": chain.call([["Index1", 0.9], ["Index2", 1.15], ["Index3", 0.8]]),
		"thumb": chain.call([["Thumb1", 0.35], ["Thumb2", 0.5], ["Thumb3", 0.4]])}

# keep only the triangles of one arm
func _cut(mi: MeshInstance3D, side: float) -> void:
	var src: ArrayMesh = mi.mesh
	var a := src.surface_get_arrays(0)
	var verts: PackedVector3Array = a[Mesh.ARRAY_VERTEX]
	var index: PackedInt32Array = a[Mesh.ARRAY_INDEX]
	var keep := PackedInt32Array()
	for i in range(0, index.size(), 3):
		var ok := true
		for k in 3:
			var v := verts[index[i + k]]
			if side * v.x < X0 or v.y < 1.1 or v.y > 1.7:
				ok = false
				break
		if ok:
			keep.append_array([index[i], index[i + 1], index[i + 2]])
	a[Mesh.ARRAY_INDEX] = keep
	var out := ArrayMesh.new()
	var flags := src.surface_get_format(0) & Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS
	out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a, [], {}, flags)
	var mat: BaseMaterial3D = src.surface_get_material(0).duplicate()
	mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	out.surface_set_material(0, mat)
	mi.mesh = out

func _prop(top: float, bottom: float, h: float, col: String, metal: float) -> Node3D:
	var mesh := CylinderMesh.new()
	mesh.top_radius = top
	mesh.bottom_radius = bottom
	mesh.height = h
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color(col)
	mat.metallic = metal
	mat.roughness = 0.45
	mesh.material = mat
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mi.visible = false
	add_child(mi)
	return mi

func act(m: String, secs: float) -> void:
	mode = m
	show_t = secs
	t = 0.0

func hold(m: String) -> void:
	held = m
	t = 0.0

func release() -> void:
	held = ""
	show_t = 0.0

func _aim(a: Dictionary, x: float, y: float, z: float) -> void:
	var sx: float = a.screen
	var from := Vector3(sx * 0.3, -0.55, -0.05)
	var d := Vector3(x, y, z) - from
	var g: Node3D = a.g
	g.position = from
	g.quaternion = Quaternion(Vector3(0, 0, -1), d.normalized())
	(a.up as Node3D).scale = Vector3(0.85, 0.85, maxf(0.6, d.length() / 0.78))

# fingers curl towards the palm, the thumb turns down and in
func _curl(a: Dictionary) -> void:
	var sk: Skeleton3D = a.sk
	var sd: float = a.side
	for set_name in ["fingers", "thumb"]:
		for item in a[set_name]:
			var bone: int = item[0]
			var k: float = item[1] * a.grip
			var turn: Quaternion
			if set_name == "fingers":
				turn = Quaternion(Vector3(0, 0, 1), -sd * k)
			else:
				turn = Quaternion(Vector3(1, 0, 0), k) * Quaternion(Vector3(0, 1, 0), sd * 0.45 * k)
			var parent := sk.get_bone_global_pose(sk.get_bone_parent(bone)).basis.get_rotation_quaternion()
			var rest := sk.get_bone_rest(bone).basis.get_rotation_quaternion()
			sk.set_bone_pose_rotation(bone, parent.inverse() * turn * parent * rest)

func _process(dt: float) -> void:
	show_t -= dt
	var on := held != "" or show_t > 0.0
	amount += ((1.0 if on else 0.0) - amount) * minf(1.0, dt * 9.0)
	if not on and amount < 0.03:
		amount = 0.0
	visible = amount > 0.03
	if not visible:
		return
	t += dt
	var m := held if held != "" else mode
	lift += ((0.0 if m == "lift" else 0.11) - lift) * minf(1.0, dt * 9.0)
	position.y = lift - (1.0 - amount) * 0.7
	cup.visible = m in ["kopi", "serve"]
	jug.visible = m == "kopi"
	var w := t * 7.0
	var r: Dictionary = arms[0]
	var l: Dictionary = arms[1]
	var grip := [0.06, 0.06]
	var turn := [0.0, 0.0]
	_aim(r, 0.3, -0.45, -0.5)
	_aim(l, -0.3, -0.45, -0.5)
	match m:
		"wipe":
			_aim(r, sweep * 0.24, -0.3, -0.68)
			grip[0] = 0.25
		"reach":
			var k := sin(minf(1.0, t / 0.8) * PI)
			_aim(r, 0.14, -0.32 + k * 0.06, -0.5 - k * 0.18)
		"kopi":
			var pull := sin(t * 3.0) * 0.07
			_aim(r, 0.14, -0.32 - pull * 0.4, -0.55)
			_aim(l, -0.1, -0.24 + pull, -0.55)
			grip = [0.55, 0.55]
			turn = [-1.45, 1.45]
			cup.position = Vector3(0.1, -0.36 - pull * 0.4, -0.6)
			jug.position = Vector3(-0.06, -0.27 + pull, -0.6)
			jug.rotation.z = -0.9
		"serve":
			_aim(r, 0.2, -0.33, -0.66)
			grip[0] = 0.55
			turn[0] = -1.45
			cup.position = Vector3(0.16, -0.36, -0.72)
		"tray":
			_aim(r, 0.29, -0.45, -0.68)
			_aim(l, -0.29, -0.45, -0.68)
			grip = [0.5, 0.5]
			turn = [-1.2, 1.2]
		"mop":
			_aim(r, 0.26 + sweep * 0.1, -0.24, -0.78)
			_aim(l, 0.22 + sweep * 0.1, -0.44, -0.78)
			grip = [1.0, 1.0]
			turn = [-1.4, 1.4]
		"bag":
			_aim(r, 0.25, -0.3, -0.62)
			grip[0] = 1.0
			turn[0] = -1.0
		"knock":
			_aim(r, 0.1, -0.12, -0.55 - 0.08 * maxf(0.0, sin(w * 1.9)))
			grip[0] = 1.0
			turn[0] = -0.6
		"lift":
			var p := lift_target
			p.y = minf(p.y, 0.02)                  # arms stop rising at eye level
			p.z = clampf(p.z, -0.7, -0.45)
			_aim(r, p.x + 0.13, p.y - 0.05, p.z)
			_aim(l, p.x - 0.13, p.y - 0.05, p.z)
			grip = [1.0, 1.0]
			turn = [-PI, PI]
	for i in 2:
		var a: Dictionary = arms[i]
		var k := minf(1.0, dt * 10.0)
		a.grip += (grip[i] - a.grip) * k
		a.turn += (turn[i] - a.turn) * k
		(a.roll as Node3D).rotation.z = a.turn
		_curl(a)
	arms[1].g.visible = m in ["kopi", "tray", "mop", "lift"]
