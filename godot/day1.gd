extends Node
# Day 1 story, ported from day1.js / close.js / story.js.

var g: Node   # main.gd
var state := "title"
var voice_lines := true

const HOME := {"seng": [-3.0, -1.0, 0.0], "mak": [-3.0, -2.6, PI], "raj": [-3.0, 0.4, PI], "hassan": [2.8, -2.6, PI], "mei": [2.8, -1.0, 0.0]}
const CUSTOMERS := ["seng", "mak", "raj", "hassan", "mei"]
const ARRIVE_FROM := Vector2(-3.6, 4.45)
const WALK_IN := [[-0.9, 4.8], [-0.6, 2.6], [0.2, 1.2], [0.2, -3.0]]
const DRINKS := {
	"mak": {"who": "MAK CIK", "ord": "Boy, one teh tarik. Pull it high like Atuk does.", "note": "Mak Cik: teh tarik",
		"name": "teh tarik", "done": "Teh tarik. Pull it high until the foam sits right.", "hx": -0.35, "col": "c08a52", "toast": false,
		"stand": [-2.05, -2.3], "table": [-3.0, -2.6], "seat_path": [[-1.85, -3.1], [-2.9, -3.1]],
		"line": "Boy, teh tarik. Pull it high like Atuk does. Have you eaten yet? Today Mak Cik wants to go home early... something does not feel right."},
	"seng": {"who": "AH SENG", "ord": "Kopi susu, one spoon only. And a roti bakar, less butter.", "note": "Ah Seng: kopi susu + roti bakar",
		"name": "kopi susu", "done": "Kopi susu. One spoon of condensed milk, stir slowly.", "hx": 0.55, "col": "7a5030", "toast": true,
		"stand": [-2.05, -1.2], "table": [-3.0, -1.0], "seat_path": [[-1.85, -3.1], [-1.85, -1.0], [-2.4, -1.0]],
		"line": "Boy, kopi susu. One spoon only. You remember or not? Last time you put two, I still never complain."},
}
const CHAT := {
	"seng": ["The delivery lorry is late again. Every week the same.", "Thirty years on this seat. The kopi has never changed."],
	"mak": ["Warm hands make good tea, boy. Remember that.", "Your Atuk never changes. That is why I come."],
	"raj": ["I must be at work soon. Please make it quick.", "The coffee here is the best. I will be back tomorrow."],
	"hassan": ["I read the newspaper to page seven. I have not reached it yet.", "Strong kopi, no sugar. Doctor's orders."],
	"mei": ["My daughter's birthday is next week. I must buy a cake.", "She wants a chocolate one. She always does."],
}

const SPEAKERS := {"ATUK": "atuk", "AH SENG": "seng", "MAK CIK": "mak", "RAJ": "raj", "PAK HASSAN": "hassan", "MEI LING": "mei"}

const FX := preload("res://fx.gd")

var chores: Array = []
var ci := 0
var close_i := 0
var drinks_done: Dictionary = {}
var served_cups: Array = []
var order_labels: Dictionary = {}
var chat_t := 5.0
var chat_used: Dictionary = {}
var stared := false
var bulb_loose := false
var bulb_t := 0.0
const SHADOW_AT := Vector2(0.25, 2.3)
var held: Node3D = null

var cups2: Array = []
var bin: Node3D
var hall_glow: OmniLight3D
var trash_bag: Node3D
var lorry: Node3D
var wet: MeshInstance3D
var cup_dirty: Array = []

# ---------------------------------------------------------------- setup
func _ready() -> void:
	_build_props()
	for i in 3:
		cup_dirty.append(g.node("DirtyCup%d" % i))
	_build_chores()
	_add_items()
	_title()

func npc(n: String) -> Node3D:
	return g.npcs[n]

func _mat(c: String, unshaded := false, alpha := 1.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(c, alpha)
	if alpha < 1.0:
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	if unshaded:
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	return m

func _mesh(mesh: Mesh, c: String, pos: Vector3, parent: Node = null) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = _mat(c)
	mi.position = pos
	(parent if parent else g).add_child(mi)
	return mi

func _box(size: Vector3, c: String, pos: Vector3, parent: Node = null) -> MeshInstance3D:
	var b := BoxMesh.new()
	b.size = size
	return _mesh(b, c, pos, parent)

func _cyl(top: float, bottom: float, h: float, c: String, pos: Vector3, parent: Node = null) -> MeshInstance3D:
	var m := CylinderMesh.new()
	m.top_radius = top
	m.bottom_radius = bottom
	m.height = h
	m.radial_segments = 14
	return _mesh(m, c, pos, parent)

func _cup(col: String, pos: Vector3) -> Node3D:
	var n := Node3D.new()
	g.add_child(n)
	n.position = pos
	_cyl(0.085, 0.07, 0.01, "e9e6dc", Vector3(0, 0.005, 0), n)
	_cyl(0.056, 0.04, 0.085, "e4e0d2", Vector3(0, 0.052, 0), n)
	_cyl(0.049, 0.049, 0.006, col, Vector3(0, 0.096, 0), n)
	return n

func _build_props() -> void:
	hall_glow = OmniLight3D.new()
	hall_glow.position = Vector3(13.1, 2.1, 21.2)
	hall_glow.light_color = Color("ffb36b")
	hall_glow.omni_range = 7.0
	hall_glow.light_energy = 0.0
	g.add_child(hall_glow)
	bin = Node3D.new()
	g.add_child(bin)
	bin.position = Vector3(4.5, 0, -2.2)
	bin.add_child(FX.bin())
	bin.visible = false
	trash_bag = FX.rubbish_bag(1.1)
	g.add_child(trash_bag)
	trash_bag.position = Vector3(4.12, 0.0, -1.66)
	trash_bag.visible = false
	for p in [[-3.15, 1.1], [-2.85, 1.3], [-0.6, -0.05], [-3.1, -1.7], [-2.85, -1.95]]:
		var c: Node3D = FX.dirty_cup("4a2a14" if cups2.size() % 2 == 0 else "8a5a32")
		g.add_child(c)
		c.position = Vector3(p[0], 0.785, p[1])
		c.rotation.y = p[0] * 3.0
		c.visible = false
		cups2.append(c)
	var pm := PlaneMesh.new()
	pm.size = Vector2(3.4, 2.6)
	wet = _mesh(pm, "14171d", Vector3(0.35, 0.014, 1.9))
	wet.material_override = _mat("14171d", false, 0.0)
	wet.visible = false
	lorry = Node3D.new()
	g.add_child(lorry)
	_load_truck()
	lorry.visible = false

# Xavier's cargo truck, 6 m long, sitting on the road, nose towards -x
func _load_truck() -> void:
	var model: Node3D = load("res://models/truck.glb").instantiate()
	var box := AABB()
	var first := true
	for mi in model.find_children("*", "MeshInstance3D", true, false):
		var xf := Transform3D.IDENTITY
		var n: Node = mi
		while n != model:
			xf = (n as Node3D).transform * xf
			n = n.get_parent()
		var b: AABB = xf * (mi as MeshInstance3D).mesh.get_aabb()
		box = b if first else box.merge(b)
		first = false
		for i in mi.mesh.get_surface_count():
			var m := mi.mesh.surface_get_material(i) as BaseMaterial3D
			if m:
				m.metallic = minf(m.metallic, 0.3)
				m.roughness = maxf(m.roughness, 0.4)
	var k := 6.0 / box.size.x
	var fit := Node3D.new()
	fit.add_child(model)
	model.scale *= k
	model.position = -Vector3(box.get_center().x, box.position.y, box.get_center().z) * k
	fit.rotation.y = PI
	lorry.add_child(fit)
	for z in [-0.8, 0.8]:
		for spot in [[-3.12, "fff3c0"], [3.06, "ff2a1a"]]:
			var lamp := SphereMesh.new()
			lamp.radius = 0.09
			lamp.height = 0.18
			_mesh(lamp, spot[1], Vector3(spot[0], 0.95, z), lorry).material_override = _mat(spot[1], true)

# ---------------------------------------------------------------- talking
func say(line: String, secs := 2.6, clip := "") -> void:
	if clip != "" and voice_lines:
		secs = g.voice(clip) + 0.45
	g.ui.subtitle(line, secs)
	var who: String = SPEAKERS.get(line.get_slice(":", 0), "")
	if who != "" and npc(who).visible:
		var far := Vector2(npc(who).position.x - g.px, npc(who).position.z - g.pz).length()
		var db := linear_to_db(clampf(2.2 / (1.0 + far), 0.15, 1.0)) - 6.0
		npc(who).talk(clampf(line.length() * 0.06, 0.8, secs - 0.3), clip == "", func(n, p): g.sfx(n, db, p))
	await g.wait(secs)

func objective(t: String) -> void:
	g.ui.set_objective(t)

func clock(t: String) -> void:
	g.ui.set_clock(t)
	var hm := t.split(" ")[0].split(":")
	var h := int(hm[0]) % 12
	var m := int(hm[1])
	var hh: Node3D = g.node("HourHand")
	var mh: Node3D = g.node("MinuteHand")
	if hh and mh:
		hh.rotation.z = -(h + m / 60.0) * PI / 6.0
		mh.rotation.z = -m * PI / 30.0

func walk(who: Node3D, path: Array, speed := 1.8, watch := false) -> void:
	for p in path:
		var from := Vector2(who.position.x, who.position.z)
		var to := Vector2(p[0], p[1])
		var d := to - from
		if d.length() < 0.01:
			continue
		var r0 := who.rotation.y
		var turn := wrapf(atan2(-d.x, -d.y) - r0, -PI, PI)
		who.pose("walk")
		await g.tween(d.length() / speed, func(k):
			var q := from.lerp(to, k)
			who.position = Vector3(q.x, 0, q.y)
			who.rotation.y = r0 + turn * minf(1.0, k * 5)
			if watch:
				g.yaw = lerp_angle(g.yaw, g.yaw_from(g.px, g.pz, q.x, q.y), 0.08))
	who.pose("stand")

func _shutter_to(y: float, secs: float) -> void:
	var s: Node3D = g.node("Shutter")
	var y0 := s.position.y
	await g.tween(secs, func(k): s.position.y = lerpf(y0, y, k))

func _shutter_shut(on: bool) -> void:
	g.set_block("shutter", [-2.0, 2.0, 3.8, 4.1], on)

func _door(n: String, to: float, secs: float) -> void:
	var d: Node3D = g.node(n)
	var from := d.rotation.y
	await g.tween(secs, func(k): d.rotation.y = lerp_angle(from, to, k))

func _front_door(open: bool, secs := 0.8) -> void:
	g.set_block("front", [5.5, 6.7, 14.85, 15.2], not open)
	if secs > 0.1:
		if open:
			g.sfx("door_squeak", -3.0)
		else:
			g.sfx("thud", -4.0)
	await _door("FrontDoor", -1.25 if open else 0.0, secs)

func _fade(a: float, secs: float) -> void:
	g.ui.fade(a, secs)
	await g.wait(secs)

func _seat_all() -> void:
	for n in CUSTOMERS:
		npc(n).visible = true
		npc(n).place(HOME[n][0], HOME[n][1], HOME[n][2], "sit")

func _hide_crowd() -> void:
	for n in CUSTOMERS:
		npc(n).visible = false

# ---------------------------------------------------------------- title and intro
func _title() -> void:
	g.cine = true
	g.ui.clock_box.visible = false
	objective("")
	g.ui.show_card("res://ui/cover.jpg", "", "", "Best in landscape, two thumbs. Headphones recommended.", "TAP TO BEGIN")
	await _tap()
	g.ui.close_card()
	begin()

func _tap() -> void:
	await g.wait(0.4)
	var n: int = g.taps
	while g.taps == n and not Input.is_action_pressed("ui_accept"):
		await get_tree().process_frame

func begin() -> void:
	g.set_time("day")
	clock("6:30 AM")
	g.ui.fade_rect.modulate.a = 1.0
	_shutter_shut(true)
	_front_door(false, 0.01)
	g.set_block("lane", [4.92, 5.18, -5.68, -4.52], true)
	npc("atuk").visible = true
	npc("atuk").place(1.9, 5.0, g.yaw_from(1.9, 5.0, 0.3, 4.6))
	_hide_crowd()
	await _intro()
	g.ui.show_card("res://ui/d1.jpg", "DAY", "1", "Opening · a normal day · 6:30 AM", "TAP TO CONTINUE")
	await _tap()
	g.ui.close_card()
	await _wake_up()
	state = "d1_go"
	g.ui.clock_box.visible = true
	objective("Go to the kopitiam")
	say("Atuk's bed is empty. He must be waiting outside already.", 3.2)

var _skip := false

func _intro() -> void:
	_skip = false
	g.cine = true
	g.noclip = true
	g.ui.bars(true)
	g.ui.skip_btn.visible = true
	g.ui.skipped.connect(_do_skip, CONNECT_ONE_SHOT)
	g.music(true, 2.0)
	await _pause(1.2)
	await _shot([0.9, 9.5, g.yaw_from(0.9, 9.5, 0.9, 3.9)], [0.9, 6.8, g.yaw_from(0.9, 9.5, 0.9, 3.9)], 8.2,
		[["This is Atuk’s kopitiam. My family built it before I was born.", "v2_1"]])
	await _shot([2.8, 3.0, g.yaw_from(2.8, 3.0, -1.4, -8.4)], [1.6, 0.6, g.yaw_from(1.6, 0.6, -1.4, -8.4)], 11.5,
		[["Every morning it smells of kopi and toast.", "v2_2"], ["Mama says I should find a real job. But I like it here.", "v2_3"]])
	await _shot([-4.0, 3.2, g.yaw_from(-4, 3.2, 0, -2)], [-2.0, 2.2, g.yaw_from(-2, 2.2, 1.5, -3)], 6.0,
		[["Tomorrow, I will open on time.", "v2_4"]])
	g.music(false)
	if not _skip:
		g.alarm(true)
		await _pause(1.7)
		g.alarm(false)
		await say("YOU: ...Okay. Maybe the day after.", 4.0, "v2_5")
	g.stop_voice()
	g.ui.clear_subtitle()
	g.ui.skip_btn.visible = false
	g.ui.fade_rect.modulate.a = 1.0
	g.ui.bars(false)
	g.noclip = false

func _do_skip() -> void:
	_skip = true
	g.alarm(false)
	g.stop_voice()
	g.ui.clear_subtitle()
	g.music(false, 0.5)

func _pause(secs: float) -> void:
	var t := 0.0
	while t < secs and not _skip:
		await get_tree().process_frame
		t += get_process_delta_time()

# one slow camera drift with its spoken lines
func _shot(a: Array, b: Array, secs: float, lines: Array) -> void:
	if _skip:
		return
	g.px = a[0]
	g.pz = a[1]
	g.yaw = a[2]
	g.pitch = 0.0
	g.ui.fade(0.0, 1.0)
	var t := 0.0
	var next := 0.6
	var i := 0
	while (t < secs or i < lines.size() or t < next) and not _skip:
		await get_tree().process_frame
		t += get_process_delta_time()
		var k := minf(1.0, t / secs)
		g.px = lerpf(a[0], b[0], k)
		g.pz = lerpf(a[1], b[1], k)
		g.yaw = lerp_angle(a[2], b[2], k)
		if i < lines.size() and t >= next:
			var len: float = g.voice(lines[i][1]) + 0.5
			g.ui.subtitle("YOU: " + lines[i][0], len)
			next = t + len + 0.2
			i += 1
	if not _skip:
		await _fade(1.0, 0.6)

func _wake_up() -> void:
	g.cine = true
	g.noclip = true
	g.eye = 0.62
	g.px = 14.5
	g.pz = 17.0
	g.yaw = 0.0
	g.pitch = 1.1
	g.ui.lids(0.0, 0.0)
	await g.cine_in()
	g.ui.fade(0.0, 1.2)
	g.alarm(true)
	await g.wait(1.8)
	for step in [[0.16, 0.52], [0.0, 0.24], [0.5, 0.62], [0.0, 0.2], [1.0, 0.9]]:
		await g.ui.lids(step[0], step[1])
		await g.wait(0.25)
	await say("YOU: Mmm... what is that noise...", 2.0, "p1_1")
	await g.cam_to(14.5, 17.0, 0.0, -0.02, 1.1)
	await say("YOU: Five more minutes...", 1.6, "p1_2")
	g.alarm(false)
	g.sfx("switch", -6.0)
	await g.ui.lids(0.0, 0.65)
	clock("6:55 AM")
	await g.wait(1.6)
	await g.ui.lids(1.0, 0.7)
	await say("YOU: 6:55?!", 1.5, "p1_3")
	await say("YOU: Atuk opens at seven... I'm late!", 2.4, "p1_4")
	g.tween(1.3, func(k): g.eye = lerpf(0.62, 1.6, k))
	await g.cam_to(13.1, 18.2, PI, 0.0, 1.3)
	g.noclip = false
	await g.cine_out()

# ---------------------------------------------------------------- arriving
func _ride(to: String) -> void:
	g.busy = true
	await _fade(1.0, 0.25)
	if to == "home":
		g.px = 6.1
		g.pz = 14.5
		g.yaw = PI
	else:
		_front_door(false, 0.01)    # you shut the house behind you
		g.px = 0.9 if state == "d1_go" else -0.8
		g.pz = 9.5 if state == "d1_go" else 7.0
		g.yaw = 0.0
	g.pitch = 0.0
	await _fade(0.0, 0.5)
	g.busy = false

func _knock_scene() -> void:
	g.busy = true
	state = "d1_knock"
	await g.cine_in()
	npc("atuk").visible = true
	await g.cam_to(0.9, 5.5, g.yaw_from(0.9, 5.5, 1.9, 5.0), -0.12, 1.2)
	await say("ATUK: Oh, the owner has arrived. The shutter has been waiting for you.", 3.0, "p1_5")
	await say("YOU: Sorry, Atuk. My alarm clock betrayed me.", 2.4, "p1_6")
	await say("ATUK: Every morning, your alarm clock betrays you.", 2.6, "p1_7")
	await g.cam_to(0.9, 5.5, 0.0, 0.03, 0.8)
	state = "d1_open"
	clock("7:00 AM")
	objective("Lift the shutter")
	await g.cine_out()
	g.busy = false

func _open_shutter() -> void:
	g.busy = true
	await g.cine_in()
	await g.cam_to(g.px, g.pz, g.yaw_from(g.px, g.pz, 0, 3.9), 0.05, 0.7)
	_shutter_shut(false)
	g.sfx("screech_drag", -5.0)
	await _lift(3.6, 1.9)
	_atuk_walks_in()
	await g.cam_to(g.px, g.pz, 0.0, 0.03, 0.5)
	state = "d1_greet"
	clock("7:02 AM")
	objective("Go inside")
	await say("Warm air. The shop is still empty.", 2.4)
	await g.cine_out()
	g.busy = false

func _atuk_walks_in() -> void:
	await walk(npc("atuk"), [[1.5, 4.9], [1.4, 3.4], [3.9, 3.5]], 1.7)
	npc("atuk").rotation.y = 1.0

# ---------------------------------------------------------------- talking to Atuk
func _talk_atuk() -> void:
	g.busy = true
	var was := state
	await g.cine_in()
	var a := npc("atuk")
	await g.cam_to(2.95, 3.05, g.yaw_from(2.95, 3.05, a.position.x, a.position.z), -0.08, 0.9)
	match was:
		"d1_greet":
			await say("ATUK: Come in, come in. The sugar is empty and the kopi powder is low. Kitchen first, please.", 3.4)
			await say("ATUK: The customers can wait. Rules, quickly: shutter down at six, nobody comes in after dark, and kopi for everyone. Even the ones you do not see.", 5.2)
			state = "d1_chores"
			clock("7:10 AM")
			objective(chores[ci].obj)
		"d1_report":
			for c in served_cups:
				c.visible = false
			await say("ATUK: Not bad at all. One day you may become a kopi master. One day.", 3.2)
			await say("ATUK: The bathroom light is flickering again. Please look at it. And please do not break it this time.", 3.8)
			state = "d1_bath"
			clock("11:40 AM")
			objective("Check the bathroom light")
			await g.cam_to(-1.2, 2.5, g.yaw_from(-1.2, 2.5, -8.25, 2.5), 0.1, 1.7)
			await g.flicker(["bath"], [1.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 1.0], 0.16)
			bulb_loose = true
		"d1_back":
			await say("ATUK: Is it fixed? Wonderful. We may keep you after all.", 2.8)
			await say("ATUK: Now sit down. Let Atuk look at the customers for a while.", 2.8)
			await _to_evening()
		"d1_rule":
			await _evening()
	await g.cine_out()
	g.busy = false

# ---------------------------------------------------------------- morning chores
func _build_chores() -> void:
	chores = [
		{"at": [0.6, -5.4], "to": [0.6, -6.3], "obj": "Refill the sugar", "run": _ch_sugar},
		{"at": [2.8, -0.8], "to": [2.8, -1.8], "obj": "Wipe the table", "run": _ch_wipe},
		{"at": [-3.4, -5.45], "to": [-3.75, -6.6], "obj": "Get kopi powder from the store room", "run": _ch_stock},
		{"at": [-1.4, -7.7], "to": [-1.4, -8.4], "obj": "Refill the kopi machine", "run": _ch_refill},
	]
	for k in ["mak", "seng"]:
		var d: Dictionary = DRINKS[k]
		chores.append({"at": [d.hx, -5.0], "to": [d.hx, -3.3], "obj": "Serve the customer", "arrive": k, "run": _take_order.bind(k)})
	for k in ["mak", "seng"]:
		var d: Dictionary = DRINKS[k]
		if d.toast:
			chores.append({"at": [1.62, -5.35], "to": [1.62, -6.25], "obj": "Toast the roti bakar", "run": _toast})
		chores.append({"at": [-0.5 if k == "mak" else -0.95, -7.7], "to": [-0.95 if k == "mak" else -1.4, -8.4], "obj": "Make " + d.name, "run": _make.bind(k)})
		chores.append({"at": d.stand, "to": d.table, "obj": "Serve " + d.who.capitalize(), "run": _serve.bind(k)})

var _arriving := false
var _arrived := {}

func _customer_arrives(k: String) -> void:
	_arriving = true
	var d: Dictionary = DRINKS[k]
	await g.wait(1.0)
	# they come along the pavement, from behind the wall, only now that the kopi is ready
	npc(k).visible = true
	npc(k).place(ARRIVE_FROM.x, ARRIVE_FROM.y, -PI / 2)
	g.sfx("bell", -6.0)
	await walk(npc(k), WALK_IN + [[d.hx, -3.1]])
	npc(k).rotation.y = 0.0
	_arrived[k] = true
	_arriving = false

func _run_chore() -> void:
	if g.busy or g.cine or ci >= chores.size():
		return
	g.busy = true
	var i := ci
	await g.cine_in()
	await chores[i].run.call()
	if i < 2:
		clock(["7:20 AM", "8:05 AM"][i])
	ci += 1
	if ci >= chores.size():
		clock("11:30 AM")
		state = "d1_report"
		objective("Tell Atuk")
		g.ui.order_reset()
	else:
		objective("Wait for the customer" if chores[ci].has("arrive") and not _arrived.get(chores[ci].arrive, false) else chores[ci].obj)
	await g.cine_out()
	g.busy = false

# a gold button you tap for each step
func _gate(label: String) -> void:
	g.ui.set_gate(label)
	await g.ui.gate_btn.pressed
	g.ui.gate_btn.visible = false
	g.sfx("switch", -10.0)

# move the camera in close so you can see what your chore does
func _lean(px: float, pz: float, at: Vector3, eye: float, fov: float, secs := 1.0) -> void:
	var tall: bool = g.camera.fov > 70.0 and get_tree().root.size.y > get_tree().root.size.x
	var f0: float = g.camera.fov
	var f1 := fov * (1.6 if tall else 1.0)
	var e0: float = g.eye
	g.tween(secs, func(k):
		g.camera.fov = lerpf(f0, f1, g.ease_io(k))
		g.eye = lerpf(e0, eye, g.ease_io(k)))
	var pitch := atan2(at.y - eye, Vector2(at.x - px, at.z - pz).length())
	await g.cam_to(px, pz, g.yaw_from(px, pz, at.x, at.z), pitch, secs)

# back to normal height and width, standing where the chore started
func _lean_back(px: float, pz: float, secs := 0.7) -> void:
	var f0: float = g.camera.fov
	var tall: bool = get_tree().root.size.y > get_tree().root.size.x
	var f1 := 88.0 if tall else 68.0
	var e0: float = g.eye
	g.tween(secs, func(k):
		g.camera.fov = lerpf(f0, f1, g.ease_io(k))
		g.eye = lerpf(e0, 1.6, g.ease_io(k)))
	await g.cam_to(px, pz, g.yaw, -0.3, secs)

func _stream(from: Vector3, to: Vector3, mesh: Mesh, mat: Material, n: int, spread: float, scl := Vector3.ONE, tumble := true) -> Node3D:
	var fx = FX.new()
	g.add_child(fx)
	fx.spread = spread
	fx.tumble = tumble
	fx.stream(from, to, mesh, mat, n, scl)
	return fx

# carry a prop from one spot and tilt to another
func _move(n: Node3D, to: Vector3, tilt: float, secs: float) -> void:
	var from := n.position
	var t0 := n.rotation.z
	await g.tween(secs, func(k):
		n.position = from.lerp(to, g.ease_io(k))
		n.rotation.z = lerpf(t0, tilt, g.ease_io(k)))

func _ch_sugar() -> void:
	await _lean(0.68, -5.65, Vector3(0.66, 1.17, -6.3), 1.45, 48.0)
	var lid: Node3D = g.node("JarLid")
	var p := lid.position
	await _gate("Open the jar")
	g.hands.act("reach", 0.9)
	await g.tween(0.4, func(k): lid.position = p + Vector3(-0.27, -0.2, 0.1) * k)
	await _gate("Pour the sugar")
	g.hands.act("kopi", 2.6)
	var box := FX.sugar_box()
	g.add_child(box)
	box.position = Vector3(1.0, 1.2, -6.3)
	await _move(box, Vector3(0.75, 1.3, -6.3), 1.9, 0.7)
	var white: StandardMaterial3D = FX.mat("fffaf0", 0.5)
	white.emission_enabled = true
	white.emission = Color("6a655c")
	g.sfx("pour", -8.0)
	var fall := _stream(Vector3(0.66, 1.27, -6.3), Vector3(0.6, 1.0, -6.3), FX.box(Vector3.ONE * 0.008), white, 150, 0.01)
	var heap: MeshInstance3D = FX.part(g, FX.cyl(0.012, 0.062, 0.05), white, Vector3(0.6, 0.98, -6.3))
	heap.scale.y = 0.1
	await g.tween(2.6, func(k):
		var h := 0.1 + 1.9 * maxf(0.0, k - 0.15) / 0.85
		heap.scale.y = h
		heap.position.y = 0.975 + 0.025 * h)
	fall.stop()
	await g.wait(0.6)
	await _move(box, Vector3(1.0, 1.2, -6.3), 0.0, 0.5)
	box.queue_free()
	await g.tween(0.4, func(k): lid.position = p + Vector3(-0.27, -0.2, 0.1) * (1.0 - k))
	await say("The jar was nearly empty. It never runs out, somehow.", 2.4)
	await _lean_back(0.6, -5.4)

func _ch_wipe() -> void:
	await _lean(2.8, -0.95, Vector3(2.8, 0.79, -1.78), 1.45, 56.0)
	var stain: MeshInstance3D = g.node("Stain") as MeshInstance3D
	var cloth: MeshInstance3D = FX.cloth()
	g.add_child(cloth)
	cloth.position = Vector3(2.9, 0.79, -1.74)
	cloth.rotation.y = 0.35
	cloth.scale = Vector3(1.15, 1.2, 1.15)
	g.hands.hold("wipe")
	await _swipe("Swipe left and right to wipe", 3.0, func(k, s):
		g.hands.sweep = s
		cloth.position = Vector3(2.8 + s * 0.27, 0.79, -1.76 + sin(k * TAU * 2.5) * 0.13)
		cloth.rotation.y = 0.35 + s * 0.5
		if stain:
			stain.transparency = k)
	g.hands.release()
	if stain:
		stain.visible = false
	await g.wait(0.4)
	cloth.queue_free()
	await say("Wipe, wipe. Somebody always spills the teh.", 2.4)
	await _lean_back(2.8, -0.9)

func _ch_stock() -> void:
	await g.cam_to(-3.45, -5.55, g.yaw_from(-3.45, -5.55, -3.75, -6.6), -0.12, 1.1)
	var bag := FX.kopi_sack()
	g.add_child(bag)
	bag.position = Vector3(-3.75, 1.05, -6.5)
	await _gate("Take the bag")
	g.hands.act("reach", 1.0)
	await g.tween(0.7, func(k): bag.position = Vector3(-3.75, 1.05, -6.5).lerp(Vector3(-3.56, 1.38, -6.2), k))
	await say("The last bag of kopi powder.", 1.9)
	await say("Taped to the sack, in Atuk's writing: \"Driver always tired. Give him free kopi.\"", 3.8)
	bag.queue_free()

func _ch_refill() -> void:
	var pot := Vector3(-1.38, 1.3, -8.46)
	await _lean(-1.05, -7.8, pot + Vector3(0.04, 0.12, 0), 1.6, 48.0)
	var sack := FX.kopi_sack()
	g.add_child(sack)
	sack.position = pot + Vector3(0.38, 0.12, 0.05)
	await _gate("Pour the powder")
	g.hands.act("kopi", 2.6)
	await _move(sack, pot + Vector3(0.2, 0.2, 0.03), 1.75, 0.8)
	g.sfx("pour", -8.0)
	var fall := _stream(pot + Vector3(0.07, 0.19, 0.02), pot, FX.ball(0.012), FX.mat("4a2610", 0.4), 70, 0.018, Vector3(1.0, 0.75, 1.35))
	await g.tween(2.4, func(k): sack.rotation.z = 1.75 + 0.2 * k)
	fall.stop()
	await g.wait(0.6)
	await _move(sack, pot + Vector3(0.38, 0.12, 0.05), 0.0, 0.5)
	sack.queue_free()
	await say("Full again. The machine never runs dry, somehow.", 2.6)
	await _lean_back(-0.95, -7.7)

func _take_order(k: String) -> void:
	var d: Dictionary = DRINKS[k]
	var x: float = d.hx * 0.5
	await g.cam_to(x, -5.0, g.yaw_from(x, -5.0, d.hx, -3.3), -0.02, 0.9)
	await say("%s: %s" % [d.who, d.ord], maxf(2.8, d.ord.length() * 0.065))
	order_labels[k] = g.ui.order_add(d.note)
	npc(k).nod()
	await g.wait(0.8)
	await say("YOU: Coming right up.", 1.8)
	_sit_down(k)

func _sit_down(k: String) -> void:
	await walk(npc(k), DRINKS[k].seat_path + [[HOME[k][0], HOME[k][1]]], 1.5)
	npc(k).rotation.y = HOME[k][2]
	npc(k).pose("sit")

func _toast() -> void:
	await g.cam_to(1.62, -5.35, g.yaw_from(1.62, -5.35, 1.62, -6.25), -0.62, 1.1)
	var bread := _box(Vector3(0.1, 0.1, 0.02), "d09a48", Vector3(1.62, 1.3, -6.3))
	await _gate("Put the bread in")
	g.hands.act("reach", 0.9)
	await g.tween(0.5, func(k): bread.position.y = lerpf(1.3, 1.07, k))
	await _gate("Push the lever")
	g.hands.act("reach", 0.8)
	await g.tween(0.3, func(k): bread.position.y = lerpf(1.07, 1.02, k))
	await g.wait(2.0)
	g.sfx("ting", -8.0, 0.8)
	await g.tween(0.25, func(k): bread.position.y = lerpf(1.02, 1.16, k))
	await say("Golden. Atuk would still say one more minute.", 2.0)
	bread.queue_free()

func _make(k: String) -> void:
	var d: Dictionary = DRINKS[k]
	var x := -0.95 if k == "mak" else -1.4
	var from := x + 0.45
	await g.cam_to(from, -7.7, g.yaw_from(from, -7.7, x, -8.4), -0.5, 1.1)
	var atuk := npc("atuk")
	var seat := atuk.position
	var seat_ry := atuk.rotation.y
	var watching := k == "mak"
	if watching:
		await _fade(1.0, 0.25)
		atuk.place(-1.9, -7.75, g.yaw_from(-1.9, -7.75, x, -8.2))
		await _fade(0.0, 0.35)
	var cup := _cup("2a1608", Vector3(x, 0.965, -8.36))
	var liquid: MeshInstance3D = cup.get_child(2)
	liquid.visible = false
	await _lean(x + 0.17, -7.96, Vector3(x + 0.02, 1.09, -8.36), 1.42, 44.0)
	var powder: StandardMaterial3D = FX.mat("5a3015", 0.9)
	var heap: MeshInstance3D = FX.part(g, FX.cyl(0.006, 0.042, 0.022), powder, Vector3(x, 1.066, -8.36))
	heap.visible = false
	await _gate("Scoop 1 of 2")
	g.hands.act("reach", 0.8)
	await _scoop(x, powder, heap, 0.55)
	await _gate("Scoop 2 of 2")
	g.hands.act("reach", 0.8)
	await _scoop(x, powder, heap, 1.0)
	if k == "mak":
		await _lean_back(from, -7.7)
		await g.look(-1.9, -7.75, -0.08, 0.6)
		atuk.act.reach_to = Vector3(x, 1.35, -8.3)
		await say("ATUK: Higher, cucu. Pull it higher. My father taught me this. Now I teach you.", 3.6)
		atuk.act.reach_to = null
		await say("ATUK: Your mama says I should rest. But who will teach you my kopi?", 3.4)
		await g.look(x, -8.4, -0.5, 0.6)
	await _lean(x + 0.21, -7.9, Vector3(x + 0.08, 1.13, -8.36), 1.45, 48.0)
	await _gate("Pour hot water")
	g.hands.act("kopi", 2.6)
	var kettle := FX.kettle()
	g.add_child(kettle)
	kettle.position = Vector3(x + 0.42, 1.2, -8.36)
	await _move(kettle, Vector3(x + 0.18, 1.25, -8.36), 0.5, 0.7)
	var water: StandardMaterial3D = FX.mat("9fd4ee", 0.02, 0.2)
	water.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	water.albedo_color.a = 0.55
	water.emission_enabled = true
	water.emission = Color("3a5a6a")
	g.sfx("pour", -6.0)
	var fall := _stream(Vector3(x + 0.034, 1.22, -8.36), Vector3(x, 1.045, -8.36), FX.ball(0.0055), water, 160, 0.0, Vector3(1.0, 2.6, 1.0), false)
	await g.wait(0.6)
	liquid.visible = true
	liquid.material_override = _mat(d.col)
	_steam(cup)
	await g.tween(2.0, func(t):
		liquid.position.y = 0.03 + 0.068 * t
		heap.scale = Vector3.ONE * maxf(0.01, 1.0 - t * 1.6))
	heap.queue_free()
	fall.stop()
	await g.wait(0.4)
	await _move(kettle, Vector3(x + 0.42, 1.2, -8.36), 0.0, 0.5)
	kettle.queue_free()
	await say(d.done, 2.6)
	await _lean_back(from, -7.7)
	cup.queue_free()
	if watching:
		atuk.nod()
		await g.wait(0.7)
		await _fade(1.0, 0.25)
		atuk.place(seat.x, seat.z, seat_ry)
		await _fade(0.0, 0.35)
	_hold_tray(d)
	await say("On the tray. Now take it over.", 1.8)

func _hold_tray(d: Dictionary) -> void:
	g.hands.hold("tray")
	held = Node3D.new()
	g.camera.add_child(held)
	held.position = Vector3(0, -0.4, -0.72)
	held.rotation.x = 0.1
	_box(Vector3(0.5, 0.02, 0.34), "8a6a44", Vector3.ZERO, held)
	var c := _cup(d.col, Vector3.ZERO)
	c.reparent(held, false)
	c.position = Vector3(-0.06, 0.012, 0)
	_steam(c)
	if d.toast:
		_cyl(0.09, 0.07, 0.014, "e9e6dc", Vector3(0.13, 0.017, 0.02), held)
		_box(Vector3(0.09, 0.014, 0.09), "d09a48", Vector3(0.13, 0.031, 0.02), held)

func _serve(k: String) -> void:
	var d: Dictionary = DRINKS[k]
	await g.cam_to(d.stand[0], d.stand[1], g.yaw_from(d.stand[0], d.stand[1], d.table[0], d.table[1]), -0.3, 1.0)
	await _gate("Put it down")
	g.hands.release()
	g.hands.act("serve", 0.9)
	var seat: Vector3 = npc(k).position    # a little toward the drinker, so the hand reaches it
	var at := Vector3(lerpf(d.table[0], seat.x, 0.25) + 0.14, 0.78, lerpf(d.table[1], seat.z, 0.25))
	var c := _cup(d.col, at)
	g.sfx("clink", -5.0)
	g.sfx("ting", -10.0)
	served_cups.append(c)
	_steam(c)
	if d.toast:
		served_cups.append(_box(Vector3(0.09, 0.014, 0.09), "d09a48", at + Vector3(0.14, 0.01, 0)))
	held.queue_free()
	held = null
	var note: Label = order_labels[k]
	note.modulate.a = 0.45
	await g.look(d.table[0], d.table[1], -0.4, 0.6)
	npc(k).nod()
	await say("%s: %s" % [d.who, d.line], clampf(d.line.length() * 0.07, 3.0, 6.5))
	await _drink(k, c)

# drag left and right until the bar fills
func _swipe(text: String, screens: float, apply: Callable) -> void:
	var prog := 0.0
	var side := 0.0
	var last := -1.0
	var rub := 0.0
	while prog < 1.0:
		await get_tree().process_frame
		var down: bool = g.ptr_down
		var x: float = g.ptr_pos.x
		if down and last >= 0.0:
			var dx: float = (x - last) / g.ui.size().x
			prog = minf(1.0, prog + absf(dx) / screens)
			side = clampf(side + dx * 8.0, -1.0, 1.0)
			rub += absf(dx)
			if rub > 0.16:
				rub = 0.0
				g.sfx("slosh", -12.0, randf_range(0.9, 1.1))
		last = x if down else -1.0
		side *= 0.92
		g.ui.help(text, prog)
		apply.call(prog, side)
	g.ui.help("", 0)

func _steam(cup: Node3D) -> void:
	var st: CPUParticles3D = FX.steam(14)
	cup.add_child(st)
	st.position = Vector3(0, 0.12, 0)

# a spoonful of powder tipped into the cup
func _scoop(x: float, powder: Material, heap: MeshInstance3D, size: float) -> void:
	var spoon := FX.spoon()
	g.add_child(spoon)
	spoon.position = Vector3(x + 0.2, 1.2, -8.36)
	await _move(spoon, Vector3(x + 0.02, 1.16, -8.36), 0.2, 0.4)
	var fall := _stream(Vector3(x + 0.005, 1.15, -8.36), Vector3(x, 1.05, -8.36), FX.box(Vector3.ONE * 0.007), powder, 60, 0.009)
	await _move(spoon, spoon.position, 0.6, 0.5)
	heap.visible = true
	heap.scale = Vector3.ONE * size
	await g.wait(0.3)
	fall.stop()
	await _move(spoon, Vector3(x + 0.2, 1.2, -8.36), 0.0, 0.35)
	spoon.queue_free()

# reach for the cup, lift it, sip, put it back
func _drink(k: String, cup: Node3D) -> void:
	var p := npc(k)
	var home: Vector3 = cup.position
	var front := Vector3(-sin(p.rotation.y), 0, -cos(p.rotation.y))
	var grip := front * 0.035 + Vector3(0, 0.045, 0)   # where the cup sits in the hand
	var at_table: Vector3 = home - grip
	var saucer: Node3D = cup.get_child(0)
	p.act.reach_to = at_table
	await g.wait(0.6)
	var mouth: Vector3 = p.bone_world("Head") + front * 0.11 + Vector3(0, -0.06, 0)
	saucer.reparent(g)    # the saucer stays on the table
	await g.tween(0.7, func(t):
		p.act.reach_to = at_table.lerp(mouth, g.ease_io(t))
		cup.position = home.lerp(p.act.hand_at + grip, minf(1.0, t * 4.0)))
	g.sfx("ting", -22.0, 0.6)
	var tip := Vector3.UP.cross(-front).normalized()
	await g.tween(0.9, func(t):
		cup.basis = Basis(tip, sin(t * PI) * 0.6)
		cup.position = p.act.hand_at + grip)
	cup.basis = Basis.IDENTITY
	await g.tween(0.7, func(t):
		p.act.reach_to = mouth.lerp(at_table, g.ease_io(t))
		cup.position = (p.act.hand_at + grip).lerp(home, maxf(0.0, t * 3.0 - 2.0)))
	cup.position = home
	saucer.reparent(cup)
	cup.move_child(saucer, 0)
	g.sfx("clink", -12.0)
	p.act.reach_to = null

# hands on the shutter handle while it moves
func _hands_follow_shutter(secs: float) -> void:
	var s: Node3D = g.node("Shutter")
	g.hands.act("lift", secs * 0.65)
	await g.tween(secs, func(_k):
		var handle := Vector3(0, s.position.y - 1.12, 3.96)
		g.hands.lift_target = g.camera.global_transform.affine_inverse() * handle)

func _lift(y: float, secs: float) -> void:
	_hands_follow_shutter(secs)
	await _shutter_to(y, secs)

# ---------------------------------------------------------------- bathroom, evening, lorry, blackout
func _bath() -> void:
	g.busy = true
	await g.cine_in()
	await g.cam_to(-7.4, 2.5, g.yaw_from(-7.4, 2.5, -8.25, 2.5), 0.45, 1.5)
	await g.flicker(["bath"], [1.0, 0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 1.0], 0.16)
	await say("YOU: Loose bulb again...", 1.8)
	await _gate("Tighten the bulb")
	bulb_loose = false
	g.hands.act("reach", 0.9)
	await g.flicker(["bath"], [0.0, 1.0, 0.0, 1.0, 1.0], 0.12)
	var tap: Node3D = g.node("TapStream")
	if tap:
		tap.visible = true
	g.sfx("pour", -10.0)
	await g.wait(1.2)
	await g.cam_to(-8.2, 2.4, g.yaw_from(-8.2, 2.4, -7.7, 1.2), -0.35, 1.1)
	await say("YOU: ...the tap is running.", 1.8)
	await say("You didn't turn it on.", 2.2)
	await _gate("Turn it off")
	g.hands.act("reach", 0.9)
	if tap:
		tap.visible = false
	await g.wait(0.9)
	await say("YOU: Okay. Done.", 1.6)
	await g.cam_to(-8.2, 2.6, g.yaw_from(-8.2, 2.6, -6, 2.5), 0.0, 1.0)
	state = "d1_back"
	clock("11:50 AM")
	objective("Tell Atuk")
	await g.cine_out()
	g.busy = false

func _to_evening() -> void:
	await say("The day goes by. Kopi, toast, the same faces.", 2.2)
	await _fade(1.0, 1.4)
	_seat_all()
	npc("atuk").place(3.9, 3.5, 1.0)
	g.set_time("dusk")
	clock("5:40 PM")
	g.px = 0.6
	g.pz = 2.3
	g.yaw = -2.14
	g.pitch = 0.0
	g.ui.show_card("", "", "EVENING", "5:40 PM", "")
	await g.wait(1.8)
	g.ui.close_card()
	await _fade(0.0, 1.4)
	state = "d1_rule"
	objective("Talk to Atuk")

func _evening() -> void:
	await say("ATUK: Still a full house. Nobody wants to go home today.", 2.8)
	await say("YOU: It is nearly six, Atuk. Should I tell them we are closing?", 3.0)
	await say("ATUK: Let them sit. Customers are customers.", 2.4)
	await say("ATUK: See? The kopi is still hot. Since mor--", 1.7)
	await _lorry_passes()
	await say("ATUK: ...Since morning. It has never gone cold.", 2.4)
	await say("YOU: Atuk... what did we do before we opened today?", 2.8)
	await say("ATUK: Hm? The usual, cucu. Kopi and toast.", 2.4)
	await say("ATUK: That lorry drove like a madman. Go and look outside.", 3.0)
	state = "d1_look"
	objective("Look outside")

func _lorry_passes() -> void:
	var back := [g.px, g.pz, g.yaw, g.pitch]
	lorry.position = Vector3(26, 0, 10.8)
	lorry.visible = true
	g.sfx("truck_pass", -1.0, 1.0, 3.0)
	g.sfx("horn", -4.0)
	g.tween(5.6, func(k): lorry.position.x = 26.0 - 84.0 * k)
	# step over to the doorway so the lorry can actually be seen
	await g.cam_to(0.6, 2.6, g.yaw_from(0.6, 2.6, 1.5, 10.8), 0.0, 0.7)
	await say("AH SENG: That vehicle was moving quickly.", 2.2)
	await say("MEI LING: The road is busy at this hour.", 2.4)
	await g.cam_to(back[0], back[1], back[2], back[3], 0.9)
	lorry.visible = false

func _look_outside() -> void:
	g.busy = true
	state = "d1_looking"
	await g.cine_in()
	# nothing there: look up the road, then down it
	await g.cam_to(0.9, 5.2, g.yaw_from(0.9, 5.2, -9, 10.4), 0.03, 1.1)
	await g.wait(1.6)
	await g.cam_to(0.9, 5.2, g.yaw_from(0.9, 5.2, 11, 10.4), 0.03, 3.0)
	await g.wait(1.8)
	await g.cam_to(0.9, 5.2, g.yaw_from(0.9, 5.2, -0.6, -1), 0.0, 1.4)
	await say("AH SENG: Still no delivery. My boss will complain again.", 2.6)
	await say("MAK CIK: Then drink first, complain later.", 2.4)
	g.set_light(0.0)
	g.sfx("rumble", -3.0)
	g.sfx("metal_resonance", -5.0, 0.75)
	g.sfx("drone_doom", -6.0)
	await g.wait(1.4)
	g.sfx("switch", -4.0)
	await say("RAJ: Hello? What happened to the lights?", 2.2)
	await say("MEI LING: A power cut...?", 1.8)
	await g.look(npc("atuk").position.x, npc("atuk").position.z, 0.0, 1.2)
	await say("ATUK: Quiet, quiet. Cucu, turn the power back on. The fuse box is in the same place.", 3.4)
	state = "d1_fuse"
	clock("5:48 PM")
	objective("Check the fuse box")
	await g.cine_out()
	g.busy = false

func _fuse() -> void:
	g.busy = true
	await g.cine_in()
	await g.cam_to(-4.15, 0.5, g.yaw_from(-4.15, 0.5, -4.9, 0.5), -0.1, 1.5)
	await say("The breaker is warm to the touch.", 2.0)
	await _gate("Flip the breaker")
	g.hands.act("reach", 0.9)
	_hide_crowd()
	await g.flicker(["shop", "kitchen", "shrine", "bath"], [0.3, 0.0, 0.8, 0.0, 0.0, 0.6, 1.0, 0.2, 1.0])
	g.set_light(1.0)
	clock("5:55 PM")
	await g.cam_to(-4.5, 2.5, g.yaw_from(-4.5, 2.5, 0, -0.6), 0.0, 1.5)
	await g.wait(1.8)
	await say("YOU: Atuk... where did everybody go?", 2.4)
	await say("ATUK: They have all gone home, cucu. Everyone has gone home.", 3.0)
	await g.look(npc("atuk").position.x, npc("atuk").position.z)
	for l in [["ATUK: Okay. The shop is closed now. Tonight, if anybody knocks on our door...", 3.2],
			["ATUK: Do not open it. It does not matter who it is, or what they say.", 3.2],
			["ATUK: Only three knocks. That one is us. Understood?", 3.4], ["YOU: Understood, Atuk.", 1.8],
			["ATUK: Tomorrow, open the shop at seven. Same as today.", 2.6],
			["ATUK: And listen. Atuk will not be here for the next two days. An old friend in Ipoh asked me to visit. A short holiday.", 3.8],
			["YOU: You never rest, Atuk. Even on Sundays.", 2.4],
			["ATUK: Your Mama says it is time. I will telephone the shop in the evening.", 3.2],
			["ATUK: You run the shop alone. You can do it.", 2.4],
			["ATUK: Good. Atuk is going home now. Before you lock up: mop the floor, clear the cups, and take the rubbish out the back.", 3.8]]:
		await say(l[0], l[1])
	_closing_start()
	_atuk_leaves()
	await g.cine_out()
	g.busy = false

func _atuk_leaves() -> void:
	await walk(npc("atuk"), [[1.0, 3.6], [0.9, 5.0], [5.8, 13.2]], 2.2)
	npc("atuk").visible = false

# ---------------------------------------------------------------- closing chores
const CLOSE := [
	{"at": [0.6, 1.0], "to": [-1.0, 1.0], "obj": "Mop the floor", "time": "6:12 PM"},
	{"at": [-3.0, -0.2], "to": [-3.7, -0.2], "obj": "Clear the cups", "time": "6:20 PM"},
	{"at": [3.0, -2.3], "to": [4.5, -2.2], "obj": "Take the trash out", "time": "6:24 PM"},
	{"at": [4.15, -5.1], "to": [5.0, -5.1], "obj": "Open the back door", "time": "6:27 PM"},
	{"at": [8.1, -7.5], "to": [8.9, -8.7], "obj": "Throw the trash", "time": "6:36 PM"},
]

func _closing_start() -> void:
	state = "d1_close"
	close_i = 0
	bin.visible = true
	for c in cup_dirty:
		if c:
			c.visible = false
	for c in cups2:
		c.visible = true
	clock("6:05 PM")
	objective(CLOSE[0].obj)

func _run_close() -> void:
	if g.busy or g.cine:
		return
	g.busy = true
	await g.cine_in()
	var run: Array = [_mop, _cups, _bag_up, _back_door, _throw_bag]
	await run[close_i].call()
	clock(CLOSE[close_i].time)
	close_i += 1
	if close_i >= CLOSE.size():
		state = "d1_lock"
		objective("Lock up")
	else:
		objective(CLOSE[close_i].obj)
	await g.cine_out()
	g.busy = false

func _mop() -> void:
	g.tween(1.0, func(k): g.eye = 1.6 - 0.28 * k)
	await g.cam_to(1.7, 1.9, PI / 2 + 0.1, -0.5, 1.0)
	await say("Mop the floor. Every night, same thing.", 2.2)
	var mop := Node3D.new()
	g.camera.add_child(mop)
	mop.position = Vector3(0.24, -0.22, -0.8)
	_cyl(0.018, 0.018, 1.15, "8a6a44", Vector3(0, -0.1, 0), mop)
	_box(Vector3(0.3, 0.12, 0.14), "d8d6cc", Vector3(0, -0.7, 0), mop)
	wet.visible = true
	g.hands.hold("mop")
	var m: StandardMaterial3D = wet.material_override
	await _swipe("Swipe left and right to mop", 5.0, func(k, s):
		g.hands.sweep = s
		mop.position.x = 0.24 + s * 0.1
		g.px = lerpf(g.px, 1.7 - 2.7 * k, 0.1)
		g.yaw = PI / 2 + 0.1 + s * 0.16
		mop.rotation = Vector3(-0.3, 0, -0.12 + s * 0.2)
		mop.position.x = 0.24 + s * 0.1
		m.albedo_color.a = minf(0.3, k * 0.9))
	mop.queue_free()
	g.hands.release()
	await g.tween(0.9, func(k): m.albedo_color.a = 0.3 * (1.0 - k))
	wet.visible = false
	await g.tween(0.4, func(k): g.eye = 1.32 + 0.28 * k)
	await say("Wet floor. It will be dry by morning.", 2.2)

func _cups() -> void:
	var stops := [[[-2.2, 1.2], [0, 1], [-3.0, 1.2]], [[0.0, -0.5], [2], [-0.7, -0.1]], [[-2.0, -1.8], [3, 4], [-3.0, -1.8]]]
	var got := 0
	var tray := _clear_tray()
	var slots := [Vector3(-0.14, 0.012, -0.055), Vector3(0.0, 0.012, -0.055), Vector3(0.14, 0.012, -0.055),
			Vector3(-0.07, 0.012, 0.06), Vector3(0.07, 0.012, 0.06)]
	var homes: Array = []
	for c in cups2:
		homes.append(c.transform)
	for s in stops:
		var at: Array = s[0]
		await g.cam_to(at[0], at[1], g.yaw_from(at[0], at[1], s[2][0], s[2][1]), -0.55, 1.0)
		var left: Array = []
		for j in s[1]:
			left.append([cups2[j], g.ui.ring()])
		var seen: int = g.taps
		while not left.is_empty():
			await get_tree().process_frame
			g.ui.help("Tap each cup", got / 5.0)
			var mouse: Vector2 = g.ptr_pos
			var hit: Array = []
			for c in left:
				var sp: Vector2 = g.camera.unproject_position(c[0].global_position)
				c[1].position = sp - Vector2(24, 24)
				if g.taps != seen and sp.distance_to(mouse) < 90:
					hit = c
			seen = g.taps
			if not hit.is_empty():
				left.erase(hit)
				g.sfx("clink", -7.0, randf_range(0.9, 1.2))
				g.hands.act("reach", 0.7)
				hit[1].queue_free()
				var m: Node3D = hit[0]
				m.reparent(tray)
				var p0 := m.position
				var slot: Vector3 = slots[got]
				await g.tween(0.45, func(k):
					m.position = p0.lerp(slot, g.ease_io(k)) + Vector3(0, sin(k * PI) * 0.1, 0)
					m.scale = Vector3.ONE * lerpf(1.0, 0.68, k)
					m.basis = Basis(Vector3.UP, m.position.x * 9.0).scaled(Vector3.ONE * lerpf(1.0, 0.68, k)))
				got += 1
	g.ui.help("", 0)
	await g.wait(0.8)
	for i in cups2.size():
		cups2[i].reparent(g)
		cups2[i].transform = homes[i]
		cups2[i].visible = false
	tray.queue_free()
	await g.cam_to(3.0, -2.3, g.yaw_from(3.0, -2.3, 4.35, -1.95), -0.66, 1.3)
	trash_bag.visible = true
	await say("All the cups. Into the bin. The bag is full.", 2.4)

func _clear_tray() -> Node3D:
	var t := Node3D.new()
	g.camera.add_child(t)
	t.position = Vector3(0, -0.27, -0.68)
	t.rotation.x = 0.22
	var wood: StandardMaterial3D = FX.mat("8a6a44", 0.7)
	FX.part(t, FX.box(Vector3(0.46, 0.02, 0.26)), wood)
	for z in [-0.13, 0.13]:
		FX.part(t, FX.box(Vector3(0.46, 0.04, 0.012)), wood, Vector3(0, 0.012, z))
	return t

func _bag_up() -> void:
	await g.cam_to(g.px, g.pz, g.yaw_from(g.px, g.pz, 4.3, -1.9), -0.64, 0.8)
	await _gate("Pick up the bag")
	g.hands.hold("bag")
	trash_bag.visible = false
	g.sfx("bag", -3.0)
	held = FX.rubbish_bag(0.8)
	g.camera.add_child(held)
	held.position = Vector3(0.24, -0.44, -0.68)
	await say("Heavy. Out the back, then.", 1.9)

func _back_door() -> void:
	g.noclip = true
	await g.cam_to(g.px, g.pz, g.yaw_from(g.px, g.pz, 5.05, -5.1), -0.08, 0.7)
	await _gate("Open the door")
	g.hands.act("reach", 0.9)
	g.sfx("door_squeak", -2.0)
	await _door("LaneDoor", 0.35, 0.9)
	g.set_block("lane", [4.92, 5.18, -5.68, -4.52], false)
	g.noclip = false
	await g.flicker(["kitchen", "lane"], [0.5, 0.0, 0.7, 0.2, 1.0])
	await say("Cold air from the lane. The lights flicker once.", 2.2)

func _throw_bag() -> void:
	g.noclip = true
	await g.cam_to(8.2, -7.4, g.yaw_from(8.2, -7.4, 8.9, -8.7), -0.3, 1.2)
	await _gate("Throw it in")
	g.hands.release()
	g.hands.act("reach", 0.8)
	g.sfx("bag", -3.0)
	g.sfx("thud", -6.0)
	if held:
		held.queue_free()
		held = null
	await say("Done. Shutter, then home.", 1.7)
	await g.cam_to(6.4, -5.1, PI / 2, 0.0, 1.5)
	await g.cam_to(4.1, -5.1, PI / 2, 0.0, 1.8)
	await g.cam_to(g.px, g.pz, g.yaw_from(g.px, g.pz, 3.2, -8.2), -0.3, 0.8)
	await g.wait(0.9)
	var cup := _cyl(0.1, 0.085, 0.15, "e4e0d2", Vector3(3.3, 0.97, -8.45))
	await g.tween(0.5, func(k): cup.position.z = -8.45 + 0.1 * k)
	g.tween(0.9, func(k): g.pitch = lerpf(-0.3, -0.55, k))
	await g.tween(0.42, func(k):
		cup.position = Vector3(3.3, 0.97 - 0.9 * k * k, -8.35 + 0.25 * k)
		cup.rotation.x = 2.8 * k)
	g.sfx("clink", -2.0, 0.8)
	await g.wait(1.2)
	await say("A cup rolls off the counter. Nobody touched it.", 2.4)
	cup.queue_free()
	await g.cam_to(g.px, g.pz, g.yaw_from(g.px, g.pz, 5.1, -5.1), 0.0, 0.7)
	await _door("LaneDoor", PI / 2, 0.7)
	g.set_block("lane", [4.92, 5.18, -5.68, -4.52], true)
	bin.visible = false
	g.noclip = false

# ---------------------------------------------------------------- the stare, lock up, home
func _stare_start() -> void:
	stared = true
	npc("shadow").place(SHADOW_AT.x, SHADOW_AT.y, 0.0)
	npc("shadow").visible = true

func _lock_up() -> void:
	if g.pz < 4.3:
		say("Lock up from the outside.", 2.2)
		return
	if not stared:
		_stare_start()
	g.busy = true
	await g.cine_in()
	# turn round: something is standing inside, looking out at you
	await g.cam_to(0.3, 5.6, g.yaw_from(0.3, 5.6, SHADOW_AT.x, SHADOW_AT.y), 0.0, 1.1)
	await g.wait(1.6)
	await say("YOU: We... we are closing.", 2.2)
	await g.cam_to(0.3, 5.2, g.yaw_from(0.3, 5.2, 0, 3.9), 0.1, 0.7)
	g.tween(1.8, func(k): g.pitch = 0.1 - 0.25 * k)
	g.sfx("shutter_motor", -2.0)
	_hands_follow_shutter(1.8)
	await _shutter_to(1.2, 1.8)
	_shutter_shut(true)
	_front_door(false, 0.01)
	g.sfx("switch", -4.0)
	npc("shadow").visible = false
	await say("You pull the padlock through. Click.", 2.2)
	await say("YOU: ...Did I not sleep enough?", 2.6)
	await g.cam_to(0.3, 5.2, g.yaw_from(0.3, 5.2, 6.1, 14), 0.0, 1.2)
	state = "d1_home"
	clock("6:45 PM")
	objective("Go home")
	await g.cine_out()
	g.busy = false

func _come_home() -> void:
	g.busy = true
	await g.cine_in()
	await g.cam_to(6.3, 12.6, g.yaw_from(6.3, 12.6, 6.1, 15), 0.0, 0.9)
	await say("The door is locked. Atuk is already home.", 2.2)
	g.hands.act("knock", 2.3)
	g.knock(3)
	await say("Knock. Knock. Knock.", 2.4)
	var a := npc("atuk")
	a.visible = true
	a.place(6.1, 15.85, 0.0)
	await _front_door(true, 0.9)
	await g.cam_to(6.4, 12.4, g.yaw_from(6.4, 12.4, 6.1, 15.8), -0.03, 0.9)
	await say("ATUK: Three knocks. Okay. Come in.", 2.4)
	g.noclip = true
	await g.cam_to(6.1, 15.4, PI, 0.0, 0.9)
	await walk(a, [[6.1, 17.0], [6.5, 20.5], [7.2, 20.5], [9.1, 20.4], [9.1, 18.3]], 2.0, true)
	a.visible = false
	await g.cam_to(6.1, 16.3, PI, 0.0, 0.7)
	await _front_door(false, 0.7)
	await g.cam_to(6.1, 17.3, 0.0, -0.42, 1.1)
	await g.flicker(["home"], [0.45, 1.0, 0.3, 0.8])
	await g.wait(0.9)
	var feet: Array = [_box(Vector3(1.15, 0.01, 0.5), "f2d48a", Vector3(6.1, 0.03, 15.35))]
	for dx in [-0.3, 0.3]:
		feet.append(_box(Vector3(0.2, 0.01, 0.3), "050506", Vector3(6.1 + dx, 0.045, 15.2)))
	await g.wait(2.0)
	g.knock(1)
	await say("Knock.", 1.5)
	await say("ATUK: Do not open it. Go to sleep.", 2.6)
	await _fade(1.0, 1.6)
	for f in feet:
		f.queue_free()
	await _midnight()

func _midnight() -> void:
	g.set_time("night")
	g.set_light(0.0)
	clock("12:00 AM")
	g.node("DoorMe").rotation.y = 0.0
	g.node("DoorAtuk").rotation.y = 1.45
	g.eye = 0.62
	g.px = 14.5
	g.pz = 17.0
	g.yaw = PI
	g.pitch = 0.9
	g.ui.show_card("", "", "MIDNIGHT", "12:00 AM", "")
	await g.wait(2.2)
	g.ui.close_card()
	await _fade(0.0, 1.2)
	g.knock(3, 0.7)
	await say("Knock. Knock. Knock.", 2.4)
	await say("ATUK: Cucu. Bangun.", 1.8)
	g.tween(1.4, func(k): g.eye = lerpf(0.62, 1.6, k))
	await g.cam_to(13.7, 17.8, g.yaw_from(13.7, 17.8, 13.1, 19.4), 0.02, 1.4)
	g.noclip = false
	await say("YOU: ...Somebody is knocking.", 1.8)
	state = "d1_midnight"
	objective("Open the door")
	await g.cine_out()
	g.busy = false

func _midnight_door() -> void:
	g.busy = true
	g.noclip = true
	await g.cine_in()
	await g.cam_to(13.1, 18.4, g.yaw_from(13.1, 18.4, 13.1, 19.6), 0.02, 0.8)
	var a := npc("atuk")
	a.visible = true
	a.place(13.1, 19.7, 0.0)
	g.set_light(0.5)
	g.sfx("door_squeak", -3.0)
	var me: Node3D = g.node("DoorMe")
	await g.tween(0.8, func(k):
		var e: float = k * k * (3.0 - 2.0 * k)
		me.rotation.y = 1.45 * e
		hall_glow.light_energy = 1.3 * minf(1.0, e * 1.6))
	await say("YOU: Atuk...? What time is it?", 2.2)
	await say("ATUK: It is late, cucu. I leave before sunrise. The old friend in Ipoh is waiting.", 3.4)
	await say("YOU: Be safe, Atuk.", 1.8)
	await say("ATUK: Open the shop at seven. And remember the rules on the wall. Nobody comes in after dark.", 3.8)
	await walk(a, [[13.1, 20.0], [9.1, 20.0], [9.1, 19.4], [9.1, 18.3]], 1.6, true)
	a.visible = false
	g.sfx("door_squeak", -4.0)
	var his: Node3D = g.node("DoorAtuk")
	await g.tween(0.9, func(k):
		hall_glow.light_energy = 1.3 * (1.0 - k)
		his.rotation.y = 1.45 * (1.0 - minf(1.0, k * 1.4)))
	g.sfx("thud", -6.0)
	await say("Atuk's door closes. The hall goes quiet.", 2.4)
	await say("YOU: He looks so tired. He has never taken a holiday.", 2.8)
	await _fade(1.0, 1.6)
	state = "end"
	g.ui.show_card("", "END OF DAY 1", "Kopitiam Horror", "Days 2 to 5 are being rebuilt.", "TAP TO PLAY AGAIN")
	await _tap()
	get_tree().reload_current_scene()

# ---------------------------------------------------------------- buttons, goals, triggers
func _item(id: String, pos: Vector3, label: String, when: String, act: Callable) -> void:
	g.add_item(id, pos, func(): return label, func(): return state == when, act)

func _add_items() -> void:
	_item("shutter", Vector3(0, 1.3, 3.96), "Lift the shutter", "d1_open", _open_shutter)
	_item("lock", Vector3(0, 1.3, 3.96), "Lock the shutter", "d1_lock", _lock_up)
	_item("house", Vector3(6.1, 1.2, 15.1), "Knock on the door", "d1_home", _come_home)
	g.add_item("leave", Vector3(6.1, 1.2, 15.1), func(): return "Open the door",
		func(): return state == "d1_go" and g.pz > 15.3 and g.blocks.has("front"), func(): _front_door(true))
	g.add_item("bikeH", Vector3(3.4, 0.7, 12.3), func(): return "Ride to the shop",
		func(): return state.begins_with("d1_") and g.pz > 11 and g.pz < 14.9, func(): _ride("shop"))
	g.add_item("bikeS", Vector3(-2.2, 0.7, 8.2), func(): return "Ride home",
		func(): return state in ["d1_go", "d1_home"] and g.pz < 11 and g.pz > 5.2, func(): _ride("home"))
	g.add_item("chore", Vector3.ZERO, func(): return chores[ci].obj,
		func(): return state == "d1_chores" and ci < chores.size() and (not chores[ci].has("arrive") or _arrived.get(chores[ci].arrive, false)), _run_chore)
	g.add_item("close", Vector3.ZERO, func(): return CLOSE[close_i].obj, func(): return state == "d1_close" and close_i < CLOSE.size(), _run_close)
	g.add_item("midnight", Vector3(13.1, 1.2, 19.4), func(): return "Open the door", func(): return state == "d1_midnight", _midnight_door)

# where the gold marker points
func goal():
	var at = null
	match state:
		"d1_go": at = [3.4, 12.3] if g.pz > 11 else [0.9, 5.5]
		"d1_open": at = [0.0, 3.9]
		"d1_greet", "d1_report", "d1_back", "d1_rule": at = [2.8, 3.05]
		"d1_chores": at = chores[ci].to if ci < chores.size() else null
		"d1_bath": at = [-8.2, 2.5]
		"d1_look": at = [0.9, 5.2]
		"d1_fuse": at = [-4.0, 0.5]
		"d1_close": at = CLOSE[close_i].to if close_i < CLOSE.size() else null
		"d1_lock": at = [0.0, 4.5]
		"d1_home": at = [-2.2, 8.2] if g.pz < 11 else [6.1, 15.1]
		"d1_midnight": at = [13.1, 19.4]
	return null if at == null else Vector3(at[0], 1.1, at[1])

func _near(x: float, z: float, r := 0.7) -> bool:
	return Vector2(g.px - x, g.pz - z).length() < r

func _process(dt: float) -> void:
	# chore buttons follow the current chore
	for it in g.items:
		if it.id == "chore" and ci < chores.size():
			it.pos = Vector3(chores[ci].to[0], 1.1, chores[ci].to[1])
		elif it.id == "close" and close_i < CLOSE.size():
			it.pos = Vector3(CLOSE[close_i].to[0], 1.1, CLOSE[close_i].to[1])
	if state == "d1_chores" and ci < chores.size() and chores[ci].has("arrive"):
		var k: String = chores[ci].arrive
		if not _arrived.get(k, false) and not _arriving and not g.busy:
			_customer_arrives(k)
		elif _arrived.get(k, false) and g.ui.obj_label.text == "Wait for the customer":
			objective(chores[ci].obj)
	if bulb_loose:
		bulb_t -= dt
		if bulb_t < 0:
			var on := randf() < 0.6
			g.lamp(["bath"], 1.0 if on else 0.0)
			bulb_t = randf_range(0.08, 0.5) if on else randf_range(0.05, 0.22)
	if g.busy or g.cine:
		return
	# walk-into triggers
	match state:
		"d1_go":
			if _near(0.9, 5.5, 0.9):
				_knock_scene()
		"d1_greet", "d1_report", "d1_back", "d1_rule":
			if _near(2.8, 3.05):
				_talk_atuk()
		"d1_bath":
			if _near(-8.2, 2.5, 0.9):
				_bath()
		"d1_look":
			if _near(0.9, 5.2, 0.9) or g.pz > 4.6:
				_look_outside()
		"d1_fuse":
			if _near(-4.0, 0.5):
				_fuse()
		"d1_lock":
			# appears only after you are outside, while your back is to the shop
			if not stared and g.pz > 4.6 and absf(wrapf(g.yaw, -PI, PI)) > 1.3:
				_stare_start()
	# if you go back inside, it is not there any more
	if stared and state == "d1_lock" and g.pz < 3.8 and not g.cine:
		npc("shadow").visible = false
		stared = false
	# the regulars chat when you pass by
	chat_t -= dt
	if chat_t < 0 and state in ["d1_greet", "d1_chores", "d1_report", "d1_bath", "d1_back"] and not g.ui.sub_box.visible:
		for n in CHAT:
			var c := npc(n)
			if c.visible and _near(c.position.x, c.position.z, 2.4):
				var used: int = chat_used.get(n, 0)
				if used < CHAT[n].size():
					chat_used[n] = used + 1
					g.ui.subtitle("\"%s\"" % CHAT[n][used], 2.6)
					chat_t = 9.0 + randf() * 7.0
					break
