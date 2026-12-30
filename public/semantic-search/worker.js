// Runs the embedding model off the main thread. Loaded only when a reader asks for it.
import { pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0";

let extractor;
const files = {};

self.onmessage = async ({ data: { id, text } }) => {
  try {
    extractor ??= pipeline("feature-extraction", "Xenova/bge-small-en-v1.5", {
      dtype: "q8",
      progress_callback: (p) => {
        if (p.status !== "progress" || !p.total) return;
        files[p.file] = p.loaded;
        self.postMessage({ type: "progress", loaded: Object.values(files).reduce((a, b) => a + b, 0) });
      },
    });
    const run = await extractor;
    const start = performance.now();
    // same prefix, pooling and normalizing as the Python that made the catalog vectors
    const out = await run(text, { pooling: "cls", normalize: true });
    self.postMessage({ type: "vector", id, vector: Array.from(out.data), ms: performance.now() - start });
  } catch (error) {
    extractor = undefined;
    self.postMessage({ type: "error", id, message: String(error) });
  }
};
