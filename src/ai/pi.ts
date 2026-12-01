const revisionStart = "<sarala-revision>";
const noRevision = "<sarala-no-revision>";
const markers = [revisionStart, noRevision];

export const piReplyInstructions = [
  "You are a Markdown writing assistant. Answer briefly.",
  "For an edit, describe it as a proposed change, then put the full revised Markdown between lines containing only <sarala-revision> and </sarala-revision>. Do not wrap the revision in a code fence.",
  "If no document change is needed, explain why or answer the question, then end with a line containing only <sarala-no-revision>.",
  "Always include one of these two formats. A reply describing an edit without the revised Markdown cannot produce a proposal.",
].join(" ");

export function visiblePiReply(output: string, streaming: boolean): string {
  const marker = /^[^\S\r\n]*<sarala-(?:no-)?revision>[^\S\r\n]*\r?$/m.exec(output);
  if (marker) return output.slice(0, marker.index).trimEnd();
  // 暂存可能被流式分片截断的标记，避免协议文本闪现在聊天里。
  const lineStart = output.lastIndexOf("\n") + 1;
  const last = output.slice(lineStart).trim();
  if (streaming && last && markers.some((value) => value.startsWith(last))) {
    return output.slice(0, lineStart);
  }
  return streaming ? output : output.trimEnd();
}

export function parsePiReply(output: string): { document: string | null; valid: boolean } {
  const lines = output.replace(/\r\n/g, "\n").trimEnd().split("\n");
  const start = lines.findIndex((line) => markers.includes(line.trim()));
  const end = lines.length - 1;
  if (start === end && lines[start].trim() === noRevision) return { document: null, valid: true };
  if (start >= 0 && start < end && lines[start].trim() === revisionStart
      && lines[end].trim() === "</sarala-revision>") {
    return { document: lines.slice(start + 1, end).join("\n"), valid: true };
  }
  return { document: null, valid: false };
}
