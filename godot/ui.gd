extends CanvasLayer
# Everything flat on screen: HUD, subtitles, stick, buttons, cards, fades.

signal skipped

const GOLD := Color("f2b531")
const NAMES := {
	"ATUK": Color("f2b531"), "YOU": Color("8fd0ff"), "AH SENG": Color("b8e08a"),
	"MAK CIK": Color("f3a6b8"), "RAJ": Color("d9b38c"), "PAK HASSAN": Color("c7b8ff"),
	"MEI LING": Color("ffc08a"),
}

var root := Control.new()
var fade_rect: ColorRect
var lid_top: ColorRect
var lid_bot: ColorRect
var bar_top: ColorRect
var bar_bot: ColorRect
var clock_label: Label
var clock_box: PanelContainer
var obj_label: Label
var obj_box: PanelContainer
var sub_box: PanelContainer
var sub_text: RichTextLabel
var prompt: Button
var gate_btn: Button
var skip_btn: Button
var pad_box: PanelContainer
var pad_list: VBoxContainer
var help_box: VBoxContainer
var help_label: Label
var help_bar: ProgressBar
var stick_base: Panel
var stick_knob: Panel
var card: Control
var marker: Control
var rings: Array[Panel] = []
var _sub_id := 0

func _ready() -> void:
	layer = 5
	add_child(root)
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE

	bar_top = _rect(Color.BLACK, Control.PRESET_TOP_WIDE)
	bar_bot = _rect(Color.BLACK, Control.PRESET_BOTTOM_WIDE)
	lid_top = _rect(Color.BLACK, Control.PRESET_TOP_WIDE)
	lid_bot = _rect(Color.BLACK, Control.PRESET_BOTTOM_WIDE)
	fade_rect = _rect(Color.BLACK, Control.PRESET_FULL_RECT)
	fade_rect.modulate.a = 0.0

	clock_box = _panel(Color(0.06, 0.06, 0.09, 0.85), 16)
	clock_label = _label("", 15)
	clock_box.add_child(clock_label)
	clock_box.position = Vector2(14, 12)

	obj_box = _panel(Color(0.06, 0.06, 0.09, 0.85), 12)
	var v := VBoxContainer.new()
	obj_box.add_child(v)
	var head := _label("OBJECTIVE", 10)
	head.add_theme_color_override("font_color", GOLD)
	v.add_child(head)
	obj_label = _label("", 14)
	v.add_child(obj_label)

	marker = Control.new()
	marker.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(marker)
	var gem := _rect(GOLD, Control.PRESET_TOP_LEFT)
	gem.reparent(marker, false)
	gem.size = Vector2(14, 14)
	gem.position = Vector2(13, 8)
	gem.rotation = PI / 4

	sub_box = _panel(Color(0, 0, 0, 0.72), 10)
	sub_text = RichTextLabel.new()
	sub_text.bbcode_enabled = true
	sub_text.fit_content = true
	sub_text.scroll_active = false
	sub_text.custom_minimum_size = Vector2(540, 0)
	sub_text.add_theme_font_size_override("normal_font_size", 17)
	sub_text.add_theme_font_size_override("italics_font_size", 17)
	sub_text.add_theme_font_size_override("bold_font_size", 14)
	sub_text.mouse_filter = Control.MOUSE_FILTER_IGNORE
	sub_box.add_child(sub_text)
	sub_box.visible = false

	prompt = _button("", Color(0.06, 0.05, 0.1, 0.88), Color.WHITE)
	prompt.visible = false

	gate_btn = _button("", Color("f0b040"), Color("2a1a08"))
	gate_btn.visible = false

	skip_btn = _button("Skip", Color(0, 0, 0, 0.66), Color.WHITE)
	skip_btn.visible = false
	skip_btn.pressed.connect(func(): skipped.emit())

	pad_box = _panel(Color(0.93, 0.89, 0.73, 0.95), 4)
	pad_list = VBoxContainer.new()
	pad_box.add_child(pad_list)
	pad_box.position = Vector2(12, 70)
	pad_box.visible = false

	help_box = VBoxContainer.new()
	help_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(help_box)
	help_label = _label("", 16)
	help_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	help_box.add_child(help_label)
	help_bar = ProgressBar.new()
	help_bar.custom_minimum_size = Vector2(260, 8)
	help_bar.show_percentage = false
	help_bar.max_value = 1.0
	help_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	help_box.add_child(help_bar)
	help_box.visible = false

	stick_base = _circle(110, Color(1, 1, 1, 0.12))
	stick_knob = _circle(48, Color(1, 1, 1, 0.45))
	stick_base.visible = false
	stick_knob.visible = false

	bars(false, true)
	lids(1.0, 0.0)

func _rect(c: Color, preset: int) -> ColorRect:
	var r := ColorRect.new()
	r.color = c
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(r)
	r.set_anchors_and_offsets_preset(preset)
	return r

func _box(c: Color, radius: int) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = c
	s.set_corner_radius_all(radius)
	s.content_margin_left = 14
	s.content_margin_right = 14
	s.content_margin_top = 7
	s.content_margin_bottom = 7
	return s

func _panel(c: Color, radius: int) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", _box(c, radius))
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(p)
	return p

func _label(t: String, size: int) -> Label:
	var l := Label.new()
	l.text = t
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_outline_color", Color.BLACK)
	l.add_theme_constant_override("outline_size", 3)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l

func _button(t: String, bg: Color, fg: Color) -> Button:
	var b := Button.new()
	b.text = t
	b.focus_mode = Control.FOCUS_NONE
	var s := _box(bg, 26)
	s.content_margin_left = 24
	s.content_margin_right = 24
	s.content_margin_top = 13
	s.content_margin_bottom = 13
	s.border_color = GOLD
	s.set_border_width_all(1)
	for k in ["normal", "hover", "pressed"]:
		b.add_theme_stylebox_override(k, s)
	for k in ["font_color", "font_hover_color", "font_pressed_color"]:
		b.add_theme_color_override(k, fg)
	b.add_theme_font_size_override("font_size", 17)
	root.add_child(b)
	return b

func _circle(d: float, c: Color) -> Panel:
	var p := Panel.new()
	var s := StyleBoxFlat.new()
	s.bg_color = c
	s.set_corner_radius_all(int(d / 2))
	p.add_theme_stylebox_override("panel", s)
	p.size = Vector2(d, d)
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(p)
	return p

func fit_width() -> void:
	sub_text.custom_minimum_size.x = minf(540.0, size().x - 40.0)

# boxes that change size are placed here every frame, so they can't drift off screen
func _process(_dt: float) -> void:
	var s := size()
	_put(sub_box, func(z): return Vector2((s.x - z.x) / 2, s.y - z.y - 40))
	_put(prompt, func(z): return Vector2(s.x - z.x - 18, s.y - z.y - 112))
	_put(gate_btn, func(z): return Vector2((s.x - z.x) / 2, s.y - z.y - 150))
	_put(skip_btn, func(z): return Vector2(s.x - z.x - 14, s.y - z.y - 44))
	_put(obj_box, func(z): return Vector2(s.x - z.x - 14, 12))
	_put(help_box, func(z): return Vector2((s.x - z.x) / 2, 62))

func _put(c: Control, where: Callable) -> void:
	if not c.visible:
		return
	var z := c.get_combined_minimum_size()
	c.size = z
	c.position = where.call(z)

func size() -> Vector2:
	return root.get_viewport_rect().size

func set_clock(t: String) -> void:
	clock_label.text = t

func set_objective(t: String) -> void:
	obj_label.text = t
	obj_box.visible = t != ""

func fade(to: float, secs: float) -> void:
	create_tween().tween_property(fade_rect, "modulate:a", to, secs)

# cinema bars hide the HUD during cutscenes
func bars(on: bool, instant := false) -> void:
	var h := 34.0 if on else 0.0
	var t := 0.0 if instant else 0.45
	var tw := create_tween().set_parallel()
	tw.tween_property(bar_top, "offset_bottom", h, t)
	tw.tween_property(bar_bot, "offset_top", -h, t)
	clock_box.modulate.a = 0.0 if on else 1.0
	obj_box.modulate.a = 0.0 if on else 1.0

# eyelids: 1 = fully open
func lids(open: float, secs: float) -> void:
	var h := (1.0 - open) * size().y * 0.5
	var tw := create_tween().set_parallel()
	tw.tween_property(lid_top, "offset_bottom", h, secs)
	tw.tween_property(lid_bot, "offset_top", -h, secs)
	await tw.finished

func subtitle(line: String, seconds: float) -> void:
	_sub_id += 1
	var id := _sub_id
	var who := ""
	var body := line
	var i := line.find(": ")
	if i > 0 and NAMES.has(line.substr(0, i)):
		who = line.substr(0, i)
		body = line.substr(i + 2)
	var out := ""
	if who == "":
		out = "[center][color=#c9c6d8]%s[/color][/center]" % body
	else:
		if who == "YOU":
			body = "[i]%s[/i]" % body
		out = "[center][b][color=#%s]%s[/color][/b]\n%s[/center]" % [NAMES[who].to_html(false), who.capitalize(), body]
	sub_text.text = out
	sub_box.visible = true
	await get_tree().create_timer(seconds).timeout
	if id == _sub_id:
		sub_box.visible = false

func clear_subtitle() -> void:
	_sub_id += 1
	sub_box.visible = false

func order_add(note: String) -> Label:
	if pad_list.get_child_count() == 0:
		var h := Label.new()
		h.text = "ORDERS"
		h.add_theme_font_size_override("font_size", 11)
		h.add_theme_color_override("font_color", Color("7a6a48"))
		pad_list.add_child(h)
	var l := Label.new()
	l.text = note
	l.add_theme_font_size_override("font_size", 13)
	l.add_theme_color_override("font_color", Color("2c2418"))
	pad_list.add_child(l)
	pad_box.visible = true
	return l

func order_reset() -> void:
	for c in pad_list.get_children():
		c.queue_free()
	pad_box.visible = false

func help(text: String, progress: float) -> void:
	help_box.visible = text != ""
	help_label.text = text
	help_bar.value = progress

func set_prompt(t: String) -> void:
	if prompt.text != t:
		prompt.text = t

func set_gate(t: String) -> void:
	gate_btn.text = t
	gate_btn.visible = true

func ring() -> Panel:
	var p := Panel.new()
	var s := StyleBoxFlat.new()
	s.bg_color = Color(0, 0, 0, 0)
	s.border_color = GOLD
	s.set_border_width_all(3)
	s.set_corner_radius_all(24)
	p.add_theme_stylebox_override("panel", s)
	p.size = Vector2(48, 48)
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(p)
	return p

func stick(at: Vector2, knob: Vector2, on: bool) -> void:
	stick_base.visible = on
	stick_knob.visible = on
	stick_base.position = at - stick_base.size / 2
	stick_knob.position = knob - stick_knob.size / 2

# big card: DAY 1, or the end screen. Waits for a tap.
func show_card(image: String, top: String, big: String, under: String, button: String) -> void:
	card = Control.new()
	add_child(card)
	card.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var bg := ColorRect.new()
	bg.color = Color.BLACK
	card.add_child(bg)
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	if image != "":
		var tex := TextureRect.new()
		tex.texture = load(image)
		tex.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		var whole := big == "" and size().y > size().x   # upright: show the whole cover
		tex.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED if whole else TextureRect.STRETCH_KEEP_ASPECT_COVERED
		tex.modulate = Color(0.6, 0.6, 0.6)
		card.add_child(tex)
		tex.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var v := VBoxContainer.new()
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	card.add_child(v)
	v.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	if big == "":   # title screen: keep the words under the artwork
		v.alignment = BoxContainer.ALIGNMENT_END
		v.offset_bottom = -18
	for row in [[top, 20, Color("d8d4cc")], [big, 64, Color("c4262a")], [under, 17, Color("d8d4cc")], [button, 15, GOLD]]:
		if row[0] == "":
			continue
		var l := _label(row[0], row[1])
		l.add_theme_color_override("font_color", row[2])
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		v.add_child(l)

func close_card() -> void:
	if card:
		card.queue_free()
		card = null
