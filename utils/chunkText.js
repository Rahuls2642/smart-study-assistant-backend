const chunkText = (text, size = 1000, overlap = 200) => {
  if (!text || typeof text !== "string") return [];
  if (size <= 0) return [];

  const validOverlap = Math.max(0, Math.min(overlap, size - 1));
  const step = size - validOverlap;
  const chunks = [];

  for (let i = 0; i < text.length; i += step) {
    const chunk = text.slice(i, i + size);
    if (chunk.trim().length > 0) {
      chunks.push(chunk);
    }
    if (i + size >= text.length) break;
  }
  return chunks;
};

export default chunkText;