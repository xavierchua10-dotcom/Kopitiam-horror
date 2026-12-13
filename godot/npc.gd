extends Node3D
# One character: a Mixamo-rigged model with Idle / Walk Formal / Sitting Idle.

const SIT_FWD := 0.02
const SIT_HIP := 0.555     # hip joint height when resting on the 46 cm stools
const ACT := preload("res://acting.gd")

var inner := Node3D.new()
var holder := Node3D.new()
var anim: AnimationPlayer
var mode := ""
var act: SkeletonModifier3D
var skel: Skeleton3D
var f0 := 110.0
var _mumble := 0

func setup(path: String, height: float) -> void:
	add_child(inner)
	inner.rotation.y = PI
	inner.add_child(holder)
	var model: Node3D = load(path).instantiate()
	holder.add_child(model)
	anim = model.find_children("*", "AnimationPlayer", true, false)[0]
	skel = model.find_children("*", "Skeleton3D", true, false)[0]
	var xf := Transform3D.IDENTITY
	var n: Node = skel
	while n != model:
		xf = (n as Node3D).transform * xf
		n = n.get_parent()
	var lo := INF
	var hi := -INF
	for i in skel.get_bone_count():
		var y: float = (xf * skel.get_bone_global_rest(i).origin).y
		lo = minf(lo, y)
		hi = maxf(hi, y)
	var k := height / (hi - lo)
	model.scale = Vector3.ONE * k
	model.position.y = -lo * k
	act = ACT.new()
	act.npc = self
	skel.add_child(act)
	for a in anim.get_animation_list():
		_prepare(anim.get_animation(a))
	pose("stand")

# loop the clip and stop the hips from walking away from the node
func _prepare(a: Animation) -> void:
	a.loop_mode = Animation.LOOP_LINEAR
	for t in a.get_track_count():
		if a.track_get_type(t) != Animation.TYPE_POSITION_3D:
			continue
		if not str(a.track_get_path(t)).ends_with("Hips"):
			continue
		var first: Vector3 = a.track_get_key_value(t, 0)
		for k in a.track_get_key_count(t):
			var v: Vector3 = a.track_get_key_value(t, k)
			a.track_set_key_value(t, k, Vector3(first.x, v.y, first.z))

func _process(dt: float) -> void:
	# settle onto the seat whatever the body size
	var want := 0.0
	if mode == "sit":
		var hip := bone_world("Hips").y - holder.position.y
		want = SIT_HIP - hip
	holder.position.y = lerpf(holder.position.y, want, minf(1.0, dt * 8.0))

func pose(m: String) -> void:
	holder.position.z = SIT_FWD if m == "sit" else 0.0
	if m == mode:
		return
	mode = m
	var clip: String = {"walk": "Walk Formal", "sit": "Sitting Idle"}.get(m, "Idle")
	if anim.has_animation(clip):
		anim.play(clip, 0.2)

func bone_world(n: String) -> Vector3:
	var i := skel.find_bone("mixamorig" + n)
	return skel.global_transform * skel.get_bone_global_pose(i).origin

# move head and hand, and mumble if there is no recorded voice for the line
func talk(secs: float, mumble: bool, sound: Callable) -> void:
	_mumble += 1
	var mine := _mumble
	act.talk_left = secs
	if not mumble:
		return
	var until := Time.get_ticks_msec() + int(secs * 1000.0 / Engine.time_scale)
	while mine == _mumble and visible and Time.get_ticks_msec() < until:
		sound.call("vow%d" % (randi() % 5), f0 / 110.0 * randf_range(0.9, 1.12))
		await get_tree().create_timer(randf_range(0.17, 0.27)).timeout

func nod() -> void:
	act.nod_t = 0.0

func place(x: float, z: float, ry: float, m := "stand") -> void:
	position = Vector3(x, 0, z)
	rotation.y = ry
	pose(m)
