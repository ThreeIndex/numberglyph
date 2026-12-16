/**
 * Shared JSDoc type definitions. This file exports nothing at runtime; editors and
 * reviewers use it to understand the shapes passed between layers.
 * Layer: types (depends only on constants).
 */

/**
 * @typedef {Object} GameState
 * @property {string} phase One of PHASE.
 * @property {number} seed Decides this game's secret symbol codes.
 * @property {ReadonlyArray<number>} answers The symbol (0–4) tapped in each glance, oldest first.
 * @property {string} direction One of DIRECTION; picks the slide-in animation.
 */

/**
 * @typedef {Object} PaletteColor
 * @property {string} key One of COLOR_KEY.
 * @property {string} label Human-readable colour name.
 * @property {string} shape One of SHAPE.
 * @property {string} fillClass Background + text utilities for filled surfaces.
 * @property {string} ringClass Ring colour utility.
 * @property {string} textClass Text colour utility.
 * @property {string} borderClass Border colour utility.
 */

export {}
