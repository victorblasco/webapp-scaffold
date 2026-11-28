/**
 * Fill for the active pill/tab.
 *
 * `bg-primary-500` under the gradient is not decoration: it is the colour the
 * tab animates FROM. The gradient is a background-image, and `transition-colors`
 * animates background-color, not images. With no colour underneath, a tab
 * losing the gradient goes transparent at once and then fades up to slate.
 */
export const ACCENT_FILL = 'bg-primary-500 bg-gradient-to-br from-primary-400 to-primary-600 text-white';
