// Dependency-free geometry, motion and fallback image checks. Run from the repository root.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mapping} from '../assets/depth/finish.mjs';
import {hauler} from '../assets/depth/hauler.mjs';
import {equipment} from '../assets/depth/equipment.mjs';
import {camera, software} from '../assets/depth/turntable.mjs';

const ids = ['truck', 'rig', 'excavator', 'tipper', 'rail', 'cargo',
             'piston', 'gears', 'pipes', 'valve', 'drums', 'bricks'];
const articulated = new Set(['rig', 'excavator', 'tipper']);
const width = 300, height = 196;
for (const lite of [true, false]) {
  for (const id of ids) {
    const mesh = id === 'truck' ? hauler(lite) : equipment(id, lite);
    const {faces, positions, normals, materials, pitch, yaw, fit} = mesh;
    const label = id + (lite ? ' lite' : ' full');
    assert.ok(faces.length && faces.length % 3 === 0, label);
    assert.ok(faces.every(i => i * 3 + 2 < positions.length), label);
    assert.equal(normals.length, faces.length, label);
    assert.equal(materials.length, faces.length / 3 * 2, label);
    if (!lite) {
      const {w,h,uv} = mapping(mesh,id);
      const data = readFileSync(new URL('../assets/depth/light/'+id+'.webp', import.meta.url));
      assert.equal(data.toString('ascii', 12, 16), 'VP8 ', label);
      assert.equal(data.readUInt16LE(26) & 16383, w, label);
      assert.equal(data.readUInt16LE(28) & 16383, h, label);
      assert.ok(uv.every((v,i) => v>=.49 && v<(i%2?h:w)), label+' atlas bounds');
    }
    if (articulated.has(id)) assert.equal(typeof mesh.animate, 'function', label);
    mesh.animate?.(0);
    const rest = positions.slice();
    let moved = false;
    for (let k = 0; k < 12; k++) {
      mesh.animate?.(k * 0.63);
      moved ||= positions.some((x,i) => Math.abs(x-rest[i]) > 0.01);
      assert.ok(positions.every(Number.isFinite) && normals.every(Number.isFinite), label);
      const view = camera(width, height, yaw + k * Math.PI / 6, pitch, positions, 1, fit);
      for (let p = 0; p < positions.length; p += 3) {
        const [x,y] = view.project(positions[p], positions[p+1], positions[p+2]);
        assert.ok(x >= 0 && x <= width && y >= 0 && y <= height, label + ' clipped');
      }
    }
    if (articulated.has(id)) {
      assert.ok(moved, label + ' frozen');
      mesh.animate(0);
      assert.deepEqual(positions, rest, label + ' drift');
    }
    if (!lite) continue;
    let pixels;
    const draw = software({
      createImageData: (w,h) => ({width:w, height:h, data:new Uint8ClampedArray(w*h*4)}),
      putImageData: image => { pixels = image.data; }
    }, mesh);
    const render = angle => {
      draw(camera(width, height, angle, pitch, positions, 1, fit));
      let opaque = 0;
      for (let j = 3; j < pixels.length; j += 4) if (pixels[j] > 0) opaque++;
      assert.ok(opaque > width * height * 0.025, label + ' empty');
      return pixels.slice();
    };
    const front = render(yaw), rear = render(yaw + Math.PI);
    assert.ok(front.some((v,i) => v !== rear[i]), label + ' unchanged after rotation');
  }
}
console.log('PASS', ids.length, 'models at both detail levels, 12 views, UV maps, joint motion and fallback images');
