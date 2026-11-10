import assert from 'node:assert/strict';
import test from 'node:test';
import { armTargets, armMatches, armExerciseTargets } from '../src/data/anatomy';
import { exercises } from '../src/data/catalog';
test('head selection labels whole-muscle exercises as broader matches', () => {
  assert.ok(armMatches('biceps-long').length > 0);
  assert.ok(armMatches('biceps-long').every(match => match.broader));
  assert.ok(armMatches('triceps-medial').every(match => match.broader));
  assert.ok(armMatches('biceps').every(match => !match.broader));
  assert.deepEqual(armMatches('unknown'), []);
});
test('atlas parents and exercise relationships resolve to catalog records', () => {
  for (const target of armTargets) if (target.parent) assert.ok(armTargets.some(item => item.id === target.parent));
  for (const [id, targets] of Object.entries(armExerciseTargets)) {
    assert.ok(exercises.some(exercise => exercise.id === id));
    for (const target of targets) assert.ok(armTargets.some(item => item.id === target));
  }
});
