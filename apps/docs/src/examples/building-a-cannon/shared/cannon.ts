// The geometry the scenes need to know about the cannon. The barrel pivots
// about these values, so anything positioned relative to the muzzle — like a
// freshly spawned shot — has to derive from them rather than repeat them.

// A real barrel pivots about its trunnions, forward of the carriage's middle
// so the breech has room to swing down.
export const PIVOT_HEIGHT = 0.8
export const PIVOT_X = 0.35
export const BARREL_LENGTH = 1.6

export const BALL_RADIUS = 0.24

// The power slider is a multiplier so its whole range reads on screen: 1 is
// a full-strength shot and 0.1 barely leaves the barrel. This is the base
// impulse, so it is the one number to turn if shots land short of the wall.
export const FULL_POWER = 28

// The shot leaves along the barrel, so the aim angle is the launch angle and
// the impulse direction falls straight out of it. Only the forward part of the
// barrel reaches past the trunnions.
const MUZZLE_FROM_PIVOT = BARREL_LENGTH * 0.66
const REACH = MUZZLE_FROM_PIVOT + BALL_RADIUS + 0.05

// Where a shot is born when the barrel is aimed at `aimRad`.
export const muzzleAt = (aimRad: number): [number, number, number] => [
  PIVOT_X + Math.cos(aimRad) * REACH,
  PIVOT_HEIGHT + Math.sin(aimRad) * REACH,
  0
]
