extends Node3D
# World, lights, player, collisions, sound and the helpers the story script uses.

const NPC := preload("res://npc.gd")
const UI := preload("res://ui.gd")
const STORY := preload("res://day1.gd")
const HANDS := preload("res://hands.gd")
const EYE_H := 1.6
const RADIUS := 0.32
const LEAF := 0.24
const SKY := {
	"day": {"bg": "9ea29f", "fog": 0.012, "amb": "c4b8a8", "ab": 0.65, "sun": 0.5},
	"dusk": {"bg": "b38d73", "fog": 0.015, "amb": "e6c5ab", "ab": 0.58, "sun": 0.3},
	"night": {"bg": "05070a", "fog": 0.04, "amb": "4d62a0", "ab": 0.3, "sun": 0.0},
}

var ui: CanvasLayer
var story: Node
var world: Node3D
var only_shop: Array = []
var only_home: Array = []
var camera := Camera3D.new()
var hands: Node3D
var env := Environment.new()
var sun := DirectionalLight3D.new()
var lamps: Array = []
var bulb_mat: StandardMaterial3D
var halo: Sprite3D
var tube_mat := StandardMaterial3D.new()
var tube_halos: Array = []
var fan_speed := 2.2
var light_level := 1.0
var time_of_day := "day"

var px := 13.0
var pz := 17.4
var yaw := PI / 2
var pitch := 0.0
var eye := EYE_H
var cine := false
var noclip := false
var busy := false

var zones: Array = []
var blocks: Dictionary = {}
var items: Array = []
var current: Dictionary = {}
var place := ""
var npcs: Dictionary = {}

var ptr_down := false
var taps := 0
var ptr_pos := Vector2.ZERO
var _stick_id := -1
var _stick_from := Vector2.ZERO
var _stick := Vector2.ZERO
var _look_id := -1
var _bob := 0.0
var _voice := AudioStreamPlayer.new()
var _sounds: Array = []
var _next_sound := 0
var _hum := AudioStreamPlayer.new()
var _walk_t := 0.0
var _alarm_on := false
var _alarm_t := 0.0
var _room_t := 4.0
var _music := AudioStreamPlayer.new()

func _ready() -> void:
	world = load("res://world/world.glb").instantiate()
	add_child(world)
	# the ceilings are one-sided, so the sun shone straight through them onto the walls
	for o in world.find_children("*", "MeshInstance3D", true, false):
		if (o.global_transform * o.get_aabb()).position.y > 2.4:
			o.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_DOUBLE_SIDED
	_finish_rooms()
	# some of these sit inside other nodes, so look all the way down
	only_shop = world.find_children("L1_*", "Node3D", true, false)
	only_home = world.find_children("L2_*", "Node3D", true, false)
	var meta: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://world/meta.json"))
	zones = meta.zones
	# doors and the shutter block you only while they are shut
	var moving := [[-2.0, 2.0, 3.8, 4.1], [5.5, 6.7, 14.85, 15.2], [4.92, 5.18, -5.68, -4.52]]
	var n := 0
	for a in meta.aabb:
		if moving.any(func(m): return absf(a[0] - m[0]) < 0.01 and absf(a[2] - m[2]) < 0.01):
			continue
		blocks["w%d" % n] = a
		n += 1

	add_child(camera)
	camera.fov = 68
	camera.near = 0.1
	camera.far = 90
	camera.current = true

	hands = HANDS.new()
	camera.add_child(hands)

	env.background_mode = Environment.BG_COLOR
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.fog_enabled = true
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	add_child(sun)
	sun.rotation = Vector3(deg_to_rad(-40), 0, 0)
	sun.light_color = Color("ffe4b0")
	sun.shadow_enabled = true
	sun.directional_shadow_max_distance = 18
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL

	# name, position, colour, energy, range
	for l in [["shop", Vector3(0, 2.6, 0.2), "cfe8ff", 0.25, 8.0], ["shop", Vector3(0, 2.6, 1.4), "dff0ff", 0.55, 4.5],
			["shop", Vector3(0, 2.6, -1.7), "dff0ff", 0.55, 4.5], ["kitchen", Vector3(1.25, 2.5, -6.0), "dfeee0", 1.15, 7.0],
			["bath", Vector3(-8.25, 2.3, 2.5), "fff0c0", 0.8, 5.0], ["home", Vector3(9.1, 2.3, 18.0), "f0f7f1", 0.9, 8.0],
			["room", Vector3(13.1, 2.3, 17.4), "f0f7f1", 0.7, 6.0], ["lane", Vector3(5.6, 2.3, -5.1), "ffd8a0", 0.8, 7.0],
			["shrine", Vector3(-2.62, 1.35, -2.88), "ff4a26", 1.2, 3.6]]:
		var o := OmniLight3D.new()
		o.name = "Lamp_%s%d" % [l[0], lamps.size()]
		o.position = l[1]
		o.light_color = Color(l[2])
		o.omni_range = l[4]
		add_child(o)
		lamps.append([o, l[3], l[0]])
	_setup_bulb()
	_setup_tubes()

	for bus in [_voice, _music]:
		add_child(bus)
	_voice.volume_db = 3.0

	for i in 10:
		var p := AudioStreamPlayer.new()
		add_child(p)
		_sounds.append(p)
	var hum: AudioStreamMP3 = load("res://sfx/loop_fluor.mp3")
	hum.loop = true
	_hum.stream = hum
	_hum.volume_db = -60
	add_child(_hum)
	_hum.play()

	for c in [["seng", "seng", 1.66], ["mak", "mak", 1.47], ["raj", "raj", 1.70], ["hassan", "hassan", 1.59], ["mei", "mei", 1.56], ["atuk", "atuk", 1.55], ["shadow", "shadow", 1.85]]:
		var p: Node3D = NPC.new()
		add_child(p)
		p.setup("res://models/%s.glb" % c[1], c[2])
		p.visible = false
		p.f0 = {"seng": 118.0, "mak": 196.0, "raj": 135.0, "hassan": 108.0, "mei": 185.0}.get(c[0], 92.0)
		npcs[c[0]] = p

	_fit_resolution()
	set_time("day")
	ui = UI.new()
	add_child(ui)
	ui.prompt.pressed.connect(_use_prompt)
	get_tree().root.size_changed.connect(_reshape)
	_reshape()
	story = STORY.new()
	story.g = self
	add_child(story)

# held upright or sideways: keep buttons readable and the view wide enough
func _reshape() -> void:
	var w := get_tree().root
	var tall := w.size.y > w.size.x
	w.content_scale_size = Vector2i(440, 960) if tall else Vector2i(960, 440)
	camera.fov = 88.0 if tall else 68.0
	ui.fit_width()

# phone screens are very sharp; drawing 3D at about 800 lines keeps the frame rate up
func _fit_resolution() -> void:
	if OS.has_feature("mobile"):
		var s := get_tree().root.size
		get_viewport().scaling_3d_scale = clampf(800.0 / minf(s.x, s.y), 0.5, 1.0)

func node(n: String) -> Node3D:
	return world.find_child(n, true, false) as Node3D

func set_time(t: String) -> void:
	time_of_day = t
	var k: Dictionary = SKY[t]
	env.background_color = Color(k.bg)
	env.fog_light_color = Color(k.bg)
	env.fog_density = k.fog
	env.ambient_light_color = Color(k.amb)
	sun.light_energy = k.sun
	sun.visible = k.sun > 0.0
	set_light(light_level)

# 1 = lamps on, 0 = power cut
func set_light(f: float) -> void:
	light_level = f
	var k: Dictionary = SKY[time_of_day]
	# a power cut only takes the lamps: it is still daylight outside
	env.ambient_light_energy = k.ab * lerpf(0.72, 1.0, clampf(f, 0, 1))
	sun.light_energy = k.sun
	env.ambient_light_color = Color(k.amb)
	env.fog_light_color = Color(k.bg)
	env.background_color = Color(k.bg)
	for l in lamps:
		var on := f
		if l[2] == "lane" and time_of_day == "day":
			on = f * 0.4
		(l[0] as OmniLight3D).light_energy = l[1] * on
	_bulb(f)
	_tubes(f)

# flickers the named lamps only, never the whole screen
func flicker(names: Array, pattern: Array, gap := 0.09) -> void:
	for v in pattern:
		lamp(names, v)
		await wait(gap + randf() * 0.05)
	set_light(light_level)

func lamp(names: Array, f: float) -> void:
	for l in lamps:
		if l[2] in names:
			(l[0] as OmniLight3D).light_energy = l[1] * f
	if "bath" in names:
		_bulb(f)
	if "shop" in names:
		_tubes(f)

# the bathroom bulb and the glow around it, so you can see it is the lamp
func _bulb(f: float) -> void:
	if bulb_mat:
		bulb_mat.emission_energy_multiplier = 2.2 * f
		bulb_mat.albedo_color = Color("5a564c").lerp(Color("fff8e1"), f)
		halo.modulate.a = f

func set_block(key: String, box: Array, on: bool) -> void:
	if on:
		blocks[key] = box
	else:
		blocks.erase(key)

# ---------- time helpers ----------
func wait(secs: float) -> void:
	await get_tree().create_timer(secs).timeout

func tween(secs: float, fn: Callable) -> void:
	var t := 0.0
	while t < secs:
		await get_tree().process_frame
		t += get_process_delta_time()
		fn.call(minf(1.0, t / secs))

func ease_io(k: float) -> float:
	return 2 * k * k if k < 0.5 else 1 - pow(-2 * k + 2, 2) / 2

# ---------- camera ----------
func yaw_from(fx: float, fz: float, tx: float, tz: float) -> float:
	return atan2(-(tx - fx), -(tz - fz))

func cam_to(x: float, z: float, to_yaw: float, to_pitch: float, secs: float) -> void:
	var x0 := px
	var z0 := pz
	var y0 := yaw
	var p0 := pitch
	var dy := wrapf(to_yaw - y0, -PI, PI)
	await tween(secs, func(k):
		var e := ease_io(k)
		px = lerpf(x0, x, e)
		pz = lerpf(z0, z, e)
		yaw = y0 + dy * e
		pitch = lerpf(p0, to_pitch, e))

func look(x: float, z: float, to_pitch := 0.0, secs := 0.8) -> void:
	await cam_to(px, pz, yaw_from(px, pz, x, z), to_pitch, secs)

func cine_in() -> void:
	cine = true
	_stick_id = -1
	_look_id = -1
	_stick = Vector2.ZERO
	ui.stick(Vector2.ZERO, Vector2.ZERO, false)
	ui.prompt.visible = false
	ui.bars(true)
	await wait(0.45)

func cine_out() -> void:
	ui.bars(false)
	await wait(0.45)
	cine = false

# ---------- sound ----------
func voice(name: String) -> float:
	var s: AudioStream = load("res://voice/%s.mp3" % name)
	_voice.stream = s
	_voice.play()
	return s.get_length()

func stop_voice() -> void:
	_voice.stop()

func music(on: bool, fade_secs := 1.5) -> void:
	if on:
		var s: AudioStreamMP3 = load("res://music/kopi_intro.mp3")
		s.loop = true
		_music.stream = s
		_music.volume_db = -30
		_music.play()
		create_tween().tween_property(_music, "volume_db", -9.0, fade_secs)
	elif _music.playing:
		var tw := create_tween()
		tw.tween_property(_music, "volume_db", -40.0, fade_secs)
		tw.tween_callback(_music.stop)

# one-off sound; "from" skips into the recording
func sfx(name: String, db := 0.0, pitch := 1.0, from := 0.0) -> void:
	var path := "res://sfx/%s.wav" % name
	if not ResourceLoader.exists(path):
		path = "res://sfx/%s.mp3" % name
	var p: AudioStreamPlayer = _sounds[_next_sound]
	_next_sound = (_next_sound + 1) % _sounds.size()
	p.stream = load(path)
	p.volume_db = db
	p.pitch_scale = pitch
	p.play(from)

func knock(times := 1, gap := 0.65) -> void:
	for i in times:
		sfx("knock_%d" % (1 + randi() % 4), -1.0, randf_range(0.95, 1.05))
		await wait(gap)

func alarm(on: bool) -> void:
	_alarm_on = on
	_alarm_t = 0.0
	if not on:
		var c := node("AlarmClock")
		if c:
			c.rotation.z = 0.0

# alarm, room hum and the chatter of a shop with people in it
func _ambience(dt: float) -> void:
	if _alarm_on:
		_alarm_t -= dt
		if _alarm_t <= 0.0:
			_alarm_t = 1.1
			sfx("alarm", -8.0)
		var c := node("AlarmClock")
		if c:
			c.rotation.z = sin(Time.get_ticks_msec() * 0.075) * 0.07
	_hum.volume_db = -20.0 if light_level > 0.5 and place == "shop" and pz < 4.0 else -60.0
	_room_t -= dt
	if _room_t < 0.0:
		_room_t = randf_range(3.0, 7.0)
		if place == "shop" and light_level > 0.5 and npcs.mak.visible and npcs.mak.mode == "sit":
			if randf() < 0.3:
				sfx("clink", -14.0, randf_range(0.9, 1.2))
			else:
				sfx("murmur%d" % (randi() % 3), -13.0)

# ---------- things you can press ----------
func add_item(id: String, pos: Vector3, label: Callable, enabled: Callable, act: Callable) -> void:
	items.append({"id": id, "pos": pos, "label": label, "enabled": enabled, "act": act})

func _use_prompt() -> void:
	if current.is_empty() or busy or cine:
		return
	var it := current
	current = {}
	ui.prompt.visible = false
	sfx("switch", -10.0)
	it.act.call()

# one finger (or the mouse), for tap and swipe mini games
func _input(e: InputEvent) -> void:
	if e is InputEventMouseButton and e.button_index == MOUSE_BUTTON_LEFT:
		ptr_down = e.pressed
		if e.pressed:
			taps += 1
		ptr_pos = e.position
	elif e is InputEventMouseMotion:
		ptr_pos = e.position

# ---------- input: left thumb walks, right thumb looks ----------
func _unhandled_input(e: InputEvent) -> void:
	if e is InputEventScreenTouch:
		if e.pressed and not cine:
			if e.position.x < ui.size().x * 0.45 and _stick_id < 0:
				_stick_id = e.index
				_stick_from = e.position
				ui.stick(e.position, e.position, true)
			elif _look_id < 0:
				_look_id = e.index
		elif not e.pressed:
			if e.index == _stick_id:
				_stick_id = -1
				_stick = Vector2.ZERO
				ui.stick(Vector2.ZERO, Vector2.ZERO, false)
			elif e.index == _look_id:
				_look_id = -1
	elif e is InputEventScreenDrag:
		if e.index == _stick_id:
			var d: Vector2 = (e.position - _stick_from).limit_length(52)
			_stick = d / 52.0
			ui.stick(_stick_from, _stick_from + d, true)
		elif e.index == _look_id and not cine:
			yaw -= e.relative.x * 0.0062
			pitch = clampf(pitch - e.relative.y * 0.0062, -0.85, 0.85)

func _setup_bulb() -> void:
	for c in node("BathBulb").find_children("*", "MeshInstance3D", true, false):
		if c.get_aabb().size.y > 0.1 and c.get_aabb().size.x > 0.1:
			bulb_mat = StandardMaterial3D.new()
			bulb_mat.albedo_color = Color("fff8e1")
			bulb_mat.emission_enabled = true
			bulb_mat.emission = Color("ffe9a8")
			c.material_override = bulb_mat
			var g := GradientTexture2D.new()
			g.gradient = Gradient.new()
			g.gradient.colors = PackedColorArray([Color(1, 0.9, 0.6, 0.75), Color(1, 0.85, 0.5, 0.0)])
			g.fill = GradientTexture2D.FILL_RADIAL
			g.fill_from = Vector2(0.5, 0.5)
			g.fill_to = Vector2(1.0, 0.5)
			halo = Sprite3D.new()
			halo.texture = g
			halo.pixel_size = 0.011
			halo.billboard = BaseMaterial3D.BILLBOARD_ENABLED
			halo.shaded = false
			c.add_child(halo)
			halo.position = c.get_aabb().get_center()
			return

# one plain box, added to the map
func _slab(group: Node3D, x0: float, x1: float, y0: float, y1: float, z0: float, z1: float, col: String) -> MeshInstance3D:
	var b := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = Vector3(x1 - x0, y1 - y0, z1 - z0)
	b.mesh = bm
	var mt := StandardMaterial3D.new()
	mt.albedo_color = Color(col)
	mt.roughness = 1.0
	b.material_override = mt
	b.position = Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
	b.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	group.add_child(b)
	return b

# solid thick walls in place of the flat ones, one border per room, and the altar corner
const THICK := 0.090
# wall plane -> which way it grows ("x" walls face along x). Planes not listed stay as they are.
const GROW := {"x-5.00": -1, "x5.00": 1, "x-2.50": -1, "x-9.50": -1, "x-7.00": 1,
	"z-4.00": -1, "z-7.00": -1, "z-9.00": -1, "z1.00": -1, "z2.00": -1, "z3.00": 1,
	"x3.00": -1, "x15.00": 1, "x7.20": 1, "x11.20": 1, "z15.00": -1, "z23.00": 1, "z19.40": -1}

func _finish_rooms() -> void:
	for n in ["L1_static250", "L1_static251", "L1_static252"]:
		var old := world.find_child(n, true, false)
		if old:
			old.free()
	var shop := Node3D.new()
	shop.name = "L1_finish"
	world.add_child(shop)
	var home := Node3D.new()
	home.name = "L2_finish"
	world.add_child(home)
	# read every flat wall first, so each thick one knows what it runs into
	var rects := {}
	for n in ["L1_static1", "L1_static2", "L1_static3", "L1_static4", "L1_static33", "L2_static210", "L2_static211", "L2_static212"]:
		var w := world.find_child(n, true, false) as MeshInstance3D
		if not w:
			continue
		var mt: Material = w.mesh.surface_get_material(0)
		var f := w.mesh.get_faces()
		for i in range(0, f.size(), 3):
			var p := [w.global_transform * f[i], w.global_transform * f[i + 1], w.global_transform * f[i + 2]]
			var lo: Vector3 = p[0].min(p[1]).min(p[2])
			var hi: Vector3 = p[0].max(p[1]).max(p[2])
			var ax := "x" if hi.x - lo.x < 0.002 else "z"
			var at: float = lo.x if ax == "x" else lo.z
			var r := [ax, at, lo.z if ax == "x" else lo.x, hi.z if ax == "x" else hi.x, lo.y, hi.y]
			rects["%s %.2f %.2f %.2f %.2f %.2f" % r] = r + [mt, shop if n.begins_with("L1") else home]
		w.free()
	for r in rects.values():
		var d: int = GROW.get("%s%.2f" % [r[0], r[1]], 0)
		var t0: float = r[1] - (THICK if d < 0 else 0.001 if d == 0 else 0.0)
		var t1: float = r[1] + (THICK if d > 0 else 0.001 if d == 0 else 0.0)
		var a0 := _wall_end(rects, r, r[2], -1.0)
		var a1 := _wall_end(rects, r, r[3], 1.0)
		if r[0] == "x":
			_wall(r[7], Vector3(t0, r[4], a0), Vector3(t1, r[5], a1), r[6])
		else:
			_wall(r[7], Vector3(a0, r[4], t0), Vector3(a1, r[5], t1), r[6])
	# the front door frame has nothing across the thick wall, so line it, in the frame's own colour
	var frame := world.find_child("L2_static215", true, false) as MeshInstance3D
	if frame:
		var tint: Color = frame.mesh.surface_get_arrays(0)[Mesh.ARRAY_COLOR][0]
		for q in [[5.482, 5.518, 0.0, 2.218], [6.682, 6.718, 0.0, 2.218], [5.518, 6.682, 2.182, 2.218]]:
			var piece := _slab(home, q[0], q[1], q[2], q[3], 14.915, 15.085, "000000")
			piece.material_override = frame.mesh.surface_get_material(0).duplicate()
			piece.material_override.vertex_color_use_as_albedo = false
			piece.material_override.albedo_color = tint
	# the altar gets its own red backing board with a gold edge, and you cannot walk into it
	set_block("altar", [-3.2, -2.04, -3.99, -3.29], true)
	_slab(shop, -3.27, -1.97, 0.88, 2.24, -4.0, -3.985, "8a6a28")
	_slab(shop, -3.24, -2.0, 0.91, 2.21, -3.99, -3.978, "6e1a12")
	for d in [[5.5, 6.7, 14.9, 14.96]]:
		_slab(home, d[0], d[1], 2.09, 2.25, d[2], d[3], "2e2018")
	# one border per room, the same colour on every side, flat against the ceiling
	for q in [[shop, -5.0, 5.0, -4.0, 4.0], [shop, -2.5, 5.0, -9.0, -4.090], [shop, -5.0, -2.590, -7.0, -4.090],
			[shop, -9.5, -7.0, 1.0, 3.97], [home, 3.0, 7.2, 15.0, 23.0], [home, 7.290, 11.2, 15.0, 19.310],
			[home, 11.290, 15.0, 15.0, 19.310], [home, 7.290, 15.0, 19.4, 23.0]]:
		var g: Node3D = q[0]
		for s in [[q[1], q[1] + 0.12, q[3], q[4]], [q[2] - 0.12, q[2], q[3], q[4]],
				[q[1], q[2], q[3], q[3] + 0.12], [q[1], q[2], q[4] - 0.12, q[4]]]:
			var rail := _slab(g, s[0], s[1], 2.85, 3.0, s[2], s[3], "2a251d")
			rail.material_override.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	for r in [[shop, -5.4, 5.4, -4.2, 4.0], [shop, -5.4, 5.4, -9.3, -4.2], [shop, -9.8, -5.4, 0.7, 4.0],
			[home, 2.8, 15.2, 15.05, 23.2]]:
		var lid := _slab(r[0], r[1], r[2], 3.06, 3.16, r[3], r[4], "000000")
		lid.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY

# a wall end tucks in a hair when it would otherwise poke through the wall it meets,
# and reaches a hair further everywhere else so no gap shows
func _wall_end(rects: Dictionary, r: Array, at: float, out: float) -> float:
	var d: int = GROW.get("%s%.2f" % ["z" if r[0] == "x" else "x", at], 0)
	if d == int(-out):
		for o in rects.values():
			if o[0] != r[0] and absf(o[1] - at) < 0.005 and r[1] >= o[2] - 0.005 and r[1] <= o[3] + 0.005:
				return at - out * 0.004
	return at + out * 0.004

# a solid piece of wall with the same paint and tiles as the old flat one
func _wall(group: Node3D, a: Vector3, b: Vector3, mt: Material) -> void:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	for ax in 3:
		for side in 2:
			var n := Vector3.ZERO
			n[ax] = 1.0 if side else -1.0
			var u := 2 if ax == 0 else 0
			var v := 1 if ax != 1 else 2
			var c := []
			for k in [[0, 0], [1, 0], [1, 1], [0, 1]]:
				var p := Vector3.ZERO
				p[ax] = b[ax] if side else a[ax]
				p[u] = b[u] if k[0] else a[u]
				p[v] = b[v] if k[1] else a[v]
				c.append(p)
			if (c[1] - c[0]).cross(c[2] - c[0]).dot(n) > 0:
				c.reverse()
			for i in [0, 1, 2, 0, 2, 3]:
				var p: Vector3 = c[i]
				st.set_normal(n)
				st.set_uv(Vector2((p.z if ax == 0 else p.x) / 4.8, p.y / 3.0))
				st.add_vertex(p)
	st.generate_tangents()
	var m := MeshInstance3D.new()
	m.mesh = st.commit()
	m.material_override = mt
	group.add_child(m)

# a soft round glow, bright in the middle
func _glow(col: Color) -> GradientTexture2D:
	var g := GradientTexture2D.new()
	g.gradient = Gradient.new()
	g.gradient.colors = PackedColorArray([col, Color(col, 0.0)])
	g.fill = GradientTexture2D.FILL_RADIAL
	g.fill_from = Vector2(0.5, 0.5)
	g.fill_to = Vector2(1.0, 0.5)
	return g

# a lit strip under each of the two tubes already on the shop ceiling
func _setup_tubes() -> void:
	tube_mat.albedo_color = Color.WHITE
	tube_mat.emission_enabled = true
	tube_mat.emission = Color("eef8ff")
	for t in [["L1_static40", 1.4], ["L1_static41", -1.7]]:
		var holder := node(t[0])    # inside the tube's node, so it hides with the shop
		var b := MeshInstance3D.new()
		var bm := BoxMesh.new()
		bm.size = Vector3(1.34, 0.03, 0.1)
		b.mesh = bm
		b.material_override = tube_mat
		b.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		holder.add_child(b)
		b.global_position = Vector3(0, 2.905, t[1])
		var h := Sprite3D.new()    # glow on the ceiling around it
		h.texture = _glow(Color(0.85, 0.93, 1.0, 0.55))
		h.pixel_size = 0.02
		h.scale = Vector3(1.7, 0.6, 1)
		h.rotation.x = PI / 2
		h.shaded = false
		holder.add_child(h)
		h.global_position = Vector3(0, 2.99, t[1])
		tube_halos.append(h)

func _tubes(f: float) -> void:
	tube_mat.emission_energy_multiplier = 2.0 * f
	tube_mat.albedo_color = Color("6a6d70").lerp(Color.WHITE, f)
	for h in tube_halos:
		h.modulate.a = f

# a door standing open is still a door: the leaf is a line you cannot walk through
func _collide_doors() -> void:
	var leaves: Array = [[Vector2(-7.0, 2.0), Vector2(-6.0, 2.11)], [Vector2(-2.5, -5.0), Vector2(-1.5, -5.12)]]
	for l in [["FrontDoor", 1.2], ["LaneDoor", 1.08], ["DoorMe", 1.0], ["DoorAtuk", 1.0]]:
		var t: Transform3D = node(l[0]).global_transform
		var end: Vector3 = t * Vector3(l[1], 0, 0)
		leaves.append([Vector2(t.origin.x, t.origin.z), Vector2(end.x, end.z)])
	for s in leaves:
		var p := Vector2(px, pz)
		var q := Geometry2D.get_closest_point_to_segment(p, s[0], s[1])
		var away := p - q
		if away.length() < LEAF and away.length() > 0.001:
			p = q + away.normalized() * LEAF
			px = p.x
			pz = p.y

func _collide() -> void:
	if noclip:
		return
	var best := 1e9
	var bx := px
	var bz := pz
	for r in zones:
		var x := clampf(px, r[0], r[1])
		var z := clampf(pz, r[2], r[3])
		var q := (x - px) * (x - px) + (z - pz) * (z - pz)
		if q < best:
			best = q
			bx = x
			bz = z
	px = bx
	pz = bz
	for b in blocks.values():
		var a: float = b[0] - RADIUS
		var c: float = b[1] + RADIUS
		var d: float = b[2] - RADIUS
		var f: float = b[3] + RADIUS
		if px > a and px < c and pz > d and pz < f:
			var m := minf(minf(px - a, c - px), minf(pz - d, f - pz))
			if m == px - a:
				px = a
			elif m == c - px:
				px = c
			elif m == pz - d:
				pz = d
			else:
				pz = f
	_collide_doors()

# the shop and the house are separate places: hide the one you are not in
func _update_place() -> void:
	var now := "shop" if pz < 11.0 else "home"
	if now == place:
		return
	place = now
	for c in only_shop:
		c.visible = place == "shop"
	for c in only_home:
		c.visible = place == "home"

func _process(dt: float) -> void:
	var keys := Vector2(Input.get_axis("ui_left", "ui_right"), Input.get_axis("ui_up", "ui_down"))
	var move := _stick if _stick.length() > 0.12 else keys
	var moving := false
	if not cine and move.length() > 0.01:
		var sp := 2.1 * dt * minf(1.0, move.length())
		var dir := move.normalized()
		px += (dir.y * sin(yaw) + dir.x * cos(yaw)) * sp
		pz += (dir.y * cos(yaw) - dir.x * sin(yaw)) * sp
		_collide()
		moving = true
		_bob += dt * 9
		_walk_t += dt
		if _walk_t > 0.52:
			_walk_t = 0.0
			sfx("step_%d" % (1 + randi() % 6), randf_range(-10.0, -7.0), randf_range(0.93, 1.07))
	_ambience(dt)
	_update_place()
	camera.position = Vector3(px, eye + (sin(_bob) * 0.035 if moving else 0.0), pz)
	camera.rotation = Vector3(pitch, yaw, 0)
	var fan := node("Fan")
	if fan:
		# no power: the fan coasts to a stop, and picks up again when it is back
		fan_speed = move_toward(fan_speed, 2.2 if light_level > 0.0 else 0.0, dt * 0.7)
		fan.rotation.y += dt * fan_speed
	_update_prompt()
	_update_marker()
	_update_gaze()

func _update_prompt() -> void:
	var best := {}
	var bd := 3.4
	var fw := Vector2(-sin(yaw), -cos(yaw))
	if not busy and not cine:
		for it in items:
			if not it.enabled.call():
				continue
			var d := Vector2(it.pos.x - px, it.pos.z - pz)
			if d.length() < bd and d.normalized().dot(fw) > 0.1:
				bd = d.length()
				best = it
	current = best
	ui.prompt.visible = not best.is_empty()
	if ui.prompt.visible:
		ui.set_prompt(best.label.call())

# people near you turn their heads your way
func _update_gaze() -> void:
	for n in npcs:
		if n == "shadow":
			continue
		var p: Node3D = npcs[n]
		var close: bool = p.visible and Vector2(p.position.x - px, p.position.z - pz).length() < 4.5
		p.act.gaze = camera.global_position if close else null

# gold diamond over the current goal; sticks to the screen edge when it is behind you
func _update_marker() -> void:
	var goal = story.goal() if story else null
	if goal == null or cine or busy or Vector2(goal.x - px, goal.z - pz).length() < 1.4:
		ui.marker.visible = false
		return
	var vp: Vector2 = ui.size()
	var at: Vector3 = goal + Vector3(0, 0.4, 0)
	var behind := camera.is_position_behind(at)
	var s := camera.unproject_position(at)
	if behind:
		s = vp - s
		s.y = vp.y - 70
	s.x = clampf(s.x, 30, vp.x - 30)
	s.y = clampf(s.y, 70, vp.y - 70)
	ui.marker.visible = true
	ui.marker.position = s - Vector2(13, 18)
