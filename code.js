// PhotoPro Adjustments — main thread
// Runs in the Figma sandbox. Talks to the Figma API and proxies image bytes
// to and from the UI iframe where the actual pixel work happens.

const UI_WIDTH = 1100;
const UI_HEIGHT = 760;
const UI_MIN_WIDTH = 760;
const UI_MIN_HEIGHT = 520;

figma.showUI(__html__, { width: UI_WIDTH, height: UI_HEIGHT, themeColors: true });

let currentNodeId = null;

function findImageFillIndex(fills) {
  if (!Array.isArray(fills)) return -1;
  for (let i = 0; i < fills.length; i++) {
    const f = fills[i];
    if (f.type === 'IMAGE' && f.imageHash) return i;
  }
  return -1;
}

async function loadFromSelection() {
  const sel = figma.currentPage.selection;

  if (sel.length === 0) {
    currentNodeId = null;
    figma.ui.postMessage({ type: 'no-selection' });
    return;
  }

  const node = sel[0];

  if (!('fills' in node)) {
    currentNodeId = null;
    figma.ui.postMessage({
      type: 'no-image',
      reason: 'Selected layer has no fills. Pick a frame, rectangle, or shape with an image.'
    });
    return;
  }

  const fills = node.fills;
  if (fills === figma.mixed) {
    currentNodeId = null;
    figma.ui.postMessage({
      type: 'no-image',
      reason: 'This layer has mixed fills. Flatten or pick a single fill first.'
    });
    return;
  }

  const idx = findImageFillIndex(fills);
  if (idx < 0) {
    currentNodeId = null;
    figma.ui.postMessage({
      type: 'no-image',
      reason: 'Selection has no image fill.'
    });
    return;
  }

  const image = figma.getImageByHash(fills[idx].imageHash);
  if (!image) {
    figma.ui.postMessage({ type: 'no-image', reason: 'Could not load image data.' });
    return;
  }

  try {
    const bytes = await image.getBytesAsync();
    currentNodeId = node.id;
    figma.ui.postMessage({
      type: 'image',
      bytes,
      nodeId: node.id,
      nodeName: node.name,
      width: node.width,
      height: node.height
    });
  } catch (err) {
    figma.ui.postMessage({ type: 'no-image', reason: 'Failed to read image bytes.' });
  }
}

// Initial load
loadFromSelection();

figma.on('selectionchange', loadFromSelection);

figma.ui.onmessage = async (msg) => {
  if (!msg || !msg.type) return;

  if (msg.type === 'apply') {
    try {
      const node = await figma.getNodeByIdAsync(msg.nodeId);
      if (!node || !('fills' in node)) {
        figma.notify('Target layer no longer exists');
        return;
      }
      const fills = JSON.parse(JSON.stringify(node.fills));
      const idx = findImageFillIndex(fills);
      const newImage = figma.createImage(new Uint8Array(msg.bytes));

      if (idx >= 0) {
        fills[idx] = Object.assign({}, fills[idx], { imageHash: newImage.hash });
      } else {
        fills.push({ type: 'IMAGE', scaleMode: 'FILL', imageHash: newImage.hash });
      }
      node.fills = fills;
      figma.notify('Adjustments applied');
      figma.ui.postMessage({ type: 'apply-done' });
    } catch (err) {
      figma.notify('Apply failed: ' + (err && err.message ? err.message : 'unknown error'));
      figma.ui.postMessage({ type: 'apply-done' });
    }
  } else if (msg.type === 'apply-as-new') {
    // Create a new node next to the original so original is preserved.
    try {
      const node = await figma.getNodeByIdAsync(msg.nodeId);
      if (!node) {
        figma.notify('Original layer no longer exists');
        return;
      }
      const newImage = figma.createImage(new Uint8Array(msg.bytes));
      const rect = figma.createRectangle();
      rect.name = (node.name || 'Image') + ' (adjusted)';
      rect.resize(node.width, node.height);
      rect.x = node.x + node.width + 24;
      rect.y = node.y;
      rect.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: newImage.hash }];
      figma.currentPage.appendChild(rect);
      figma.currentPage.selection = [rect];
      figma.notify('Created new layer with adjustments');
      figma.ui.postMessage({ type: 'apply-done' });
    } catch (err) {
      figma.notify('Could not create new layer');
      figma.ui.postMessage({ type: 'apply-done' });
    }
  } else if (msg.type === 'request-image') {
    await loadFromSelection();
  } else if (msg.type === 'close') {
    figma.closePlugin();
  } else if (msg.type === 'open-url') {
    // Open an external URL in the user's browser. Used for the GitHub link.
    // figma.openExternal opens outside the plugin sandbox so it isn't bound by allowedDomains.
    if (typeof msg.url === 'string' && /^https:\/\//.test(msg.url)) {
      figma.openExternal(msg.url);
    }
  } else if (msg.type === 'resize') {
    // Allow the UI to request resize (width + height)
    const w = Math.max(UI_MIN_WIDTH,  Math.min(2400, (msg.width  | 0) || UI_WIDTH));
    const h = Math.max(UI_MIN_HEIGHT, Math.min(1800, (msg.height | 0) || UI_HEIGHT));
    figma.ui.resize(w, h);
  }
};
