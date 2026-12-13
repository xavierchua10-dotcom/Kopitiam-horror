extends SkeletonModifier3D
# Layered on top of a character's animation: looking at you, talking, nodding, drinking, pointing.

var npc: Node3D              # the character node (npc.gd)
var gaze = null              # world point to look at, or null
var talk_left := 0.0
var nod_t := -1.0
var reach_to = null          # world point for the right hand, or null
var reach_w := 0.0
var hand_at := Vector3.ZERO    # where the right hand ended up, in world space

var _yaw := 0.0
var _pitch := 0.0
var _talk_w := 0.0
var _t := randf() * 10.0

func _turn(sk: Skeleton3D, bone: int, turn: Quaternion) -> void:
	var parent := sk.get_bone_global_pose(sk.get_bone_parent(bone)).basis.get_rotation_quaternion()
	var q := sk.get_bone_pose_rotation(bone)
	sk.set_bone_pose_rotation(bone, parent.inverse() * turn * parent * q)

func _bone(sk: Skeleton3D, n: String) -> int:
	return sk.find_bone("mixamorig" + n)

func _process_modification_with_delta(dt: float) -> void:
	var sk := get_skeleton()
	if sk == null:
		return
	_t += dt
	var neck := _bone(sk, "Neck")
	var head := _bone(sk, "Head")
	var spine := _bone(sk, "Spine2")

	# look at the player: model space has the face towards +z
	var want_yaw := 0.0
	var want_pitch := 0.0
	if gaze != null:
		var local: Vector3 = sk.global_transform.affine_inverse() * gaze
		var from := sk.get_bone_global_pose(head).origin
		var d := local - from
		var yaw := atan2(d.x, d.z)
		if absf(yaw) < 1.9:
			want_yaw = clampf(yaw, -1.05, 1.05)
			want_pitch = clampf(-atan2(d.y, Vector2(d.x, d.z).length()), -0.4, 0.45)
	var ease := minf(1.0, dt * 5.0)
	_yaw += (want_yaw - _yaw) * ease
	_pitch += (want_pitch - _pitch) * ease

	talk_left = maxf(0.0, talk_left - dt)
	_talk_w += ((1.0 if talk_left > 0.0 else 0.0) - _talk_w) * ease

	var nod := 0.0
	if nod_t >= 0.0:
		nod_t += dt
		nod = sin(minf(nod_t / 1.1, 1.0) * PI * 4.0) * 0.16 if nod_t < 0.55 else 0.0
		if nod_t > 0.55:
			nod_t = -1.0

	var bob := sin(_t * 8.5) * 0.06 * _talk_w
	var breathe := sin(_t * 1.7) * 0.012
	_turn(sk, spine, Quaternion(Vector3.RIGHT, breathe) * Quaternion(Vector3.UP, _yaw * 0.2))
	_turn(sk, neck, Quaternion(Vector3.UP, _yaw * 0.4) * Quaternion(Vector3.RIGHT, _pitch * 0.4 + nod * 0.5))
	_turn(sk, head, Quaternion(Vector3.UP, _yaw * 0.4) * Quaternion(Vector3.RIGHT, _pitch * 0.6 + nod + bob) * Quaternion(Vector3.FORWARD, sin(_t * 3.1) * 0.05 * _talk_w))

	# a hand that moves while talking
	if _talk_w > 0.02 and reach_w < 0.05:
		var fore := _bone(sk, "LeftForeArm")
		_turn(sk, fore, Quaternion(Vector3.RIGHT, -(0.45 + sin(_t * 5.0) * 0.25) * _talk_w))

	# sitting: keep the feet on the floor
	if npc.mode == "sit":
		for side in ["Left", "Right"]:
			var foot := _bone(sk, side + "Foot")
			var at: Vector3 = sk.global_transform * sk.get_bone_global_pose(foot).origin
			if at.y < 0.09:
				at.y = 0.09
				_limb(sk, _bone(sk, side + "UpLeg"), _bone(sk, side + "Leg"), foot,
						sk.global_transform.affine_inverse() * at, Vector3(0, 0.3, 1.0), 1.0)

	reach_w += ((1.0 if reach_to != null else 0.0) - reach_w) * minf(1.0, dt * 6.0)
	if reach_to != null:
		_last = sk.global_transform.affine_inverse() * (reach_to as Vector3)
	if reach_w > 0.01:
		_arm_to(sk, _last, reach_w)
	hand_at = sk.global_transform * sk.get_bone_global_pose(_bone(sk, "RightHand")).origin

var _last := Vector3.ZERO

# two-bone reach: swing the upper arm, then the forearm, so the right hand lands on the point
func _arm_to(sk: Skeleton3D, target: Vector3, w: float) -> void:
	_limb(sk, _bone(sk, "RightArm"), _bone(sk, "RightForeArm"), _bone(sk, "RightHand"),
			target, Vector3(-0.6, -1.0, -0.2), w)      # elbow hangs down and out

func _limb(sk: Skeleton3D, up: int, fore: int, hand: int, target: Vector3, pole: Vector3, w: float) -> void:
	var s := sk.get_bone_global_pose(up).origin
	var e := sk.get_bone_global_pose(fore).origin
	var h := sk.get_bone_global_pose(hand).origin
	var a := s.distance_to(e)
	var b := e.distance_to(h)
	var to := target - s
	var d := clampf(to.length(), absf(a - b) + 0.001, a + b - 0.001)
	var dir := to.normalized()
	var x := (a * a - b * b + d * d) / (2.0 * d)
	var out := sqrt(maxf(0.0, a * a - x * x))
	pole = (pole - dir * pole.dot(dir)).normalized()
	var elbow := s + dir * x + pole * out
	_turn(sk, up, Quaternion.IDENTITY.slerp(Quaternion((e - s).normalized(), (elbow - s).normalized()), w))
	e = sk.get_bone_global_pose(fore).origin
	h = sk.get_bone_global_pose(hand).origin
	_turn(sk, fore, Quaternion.IDENTITY.slerp(Quaternion((h - e).normalized(), (target - e).normalized()), w))
