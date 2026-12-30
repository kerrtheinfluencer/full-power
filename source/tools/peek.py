# quick look at any mesh: python peek.py file.npz out.png
import bpy, sys, numpy as np, mathutils
def setup(res=(900, 900), samples=24):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = samples; s.cycles.use_denoising = False; s.render.resolution_x, s.render.resolution_y = res; s.view_settings.view_transform = 'Standard'; s.cycles.max_bounces = 3
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.45, .55, .75, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
    l = bpy.data.lights.new('s', 'SUN'); l.energy = 4; l.angle = .05; o = bpy.data.objects.new('s', l); o.rotation_euler = mathutils.Vector((-.75, -.7, .75)).to_track_quat('Z', 'Y').to_euler(); s.collection.objects.link(o); return s
def add(name, v, f, col=(.5, .3, .2), rough=.55, smooth=True, turn=0, at=(0, 0, 0), sc=1):
    v = np.asarray(v)*sc; c, q = np.cos(turn), np.sin(turn); V = np.stack([c*v[:, 0]+q*v[:, 2]+at[0], -(-q*v[:, 0]+c*v[:, 2])+at[1], v[:, 1]+at[2]], 1); m = bpy.data.meshes.new(name); m.from_pydata(V.tolist(), [], [list(map(int, x)) for x in f]); m.update()
    if smooth: m.polygons.foreach_set('use_smooth', [True]*len(m.polygons))
    mt = bpy.data.materials.new(name); mt.use_nodes = True; b = mt.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; m.materials.append(mt); o = bpy.data.objects.new(name, m); bpy.context.scene.collection.objects.link(o); return o
def cam(p, t, lens=60):
    s = bpy.context.scene; c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); o.location = p; o.rotation_euler = (mathutils.Vector(t)-mathutils.Vector(p)).to_track_quat('-Z', 'Y').to_euler(); s.collection.objects.link(o); s.camera = o
def shoot(out): s = bpy.context.scene; s.render.filepath = out; bpy.ops.render.render(write_still=True)
