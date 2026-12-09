import * as THREE from "three";

/**
 * Smoothly damps a 3D vector toward a target using frame-rate independent exponential decay.
 */
export function dampVector3(
  current: THREE.Vector3,
  target: THREE.Vector3,
  lambda: number,
  delta: number
): void {
  const dt = Math.min(delta, 0.1);
  current.x = THREE.MathUtils.damp(current.x, target.x, lambda, dt);
  current.y = THREE.MathUtils.damp(current.y, target.y, lambda, dt);
  current.z = THREE.MathUtils.damp(current.z, target.z, lambda, dt);
}

/**
 * Smoothly damps Euler angles (x, y, z) toward target values.
 */
export function dampEuler(
  current: THREE.Euler,
  targetX: number,
  targetY: number,
  targetZ: number,
  lambda: number,
  delta: number
): void {
  const dt = Math.min(delta, 0.1);
  current.x = THREE.MathUtils.damp(current.x, targetX, lambda, dt);
  current.y = THREE.MathUtils.damp(current.y, targetY, lambda, dt);
  current.z = THREE.MathUtils.damp(current.z, targetZ, lambda, dt);
}
