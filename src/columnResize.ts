export function startColumnResize(event: PointerEvent, move: (delta: number) => void, save: () => void) {
  const handle = event.currentTarget as HTMLElement;
  const root = handle.ownerDocument.documentElement;
  if (event.button !== 0 || !event.isPrimary || root.classList.contains("column-resizing")) return;

  event.preventDefault();
  const { pointerId, clientX } = event;
  handle.setPointerCapture(pointerId);
  root.classList.add("column-resizing");
  handle.classList.add("resizing");

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const finish = () => {
    listeners.abort();
    root.classList.remove("column-resizing");
    handle.classList.remove("resizing");
    if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
    save();
  };
  const finishPointer = (end: PointerEvent) => {
    if (end.pointerId === pointerId) finish();
  };

  handle.addEventListener("pointermove", (update) => {
    if (update.pointerId !== pointerId) return;
    if (update.pointerType === "mouse" && !(update.buttons & 1)) finish();
    else move(update.clientX - clientX);
  }, options);
  const capture = { ...options, capture: true };
  handle.ownerDocument.addEventListener("pointerup", finishPointer, capture);
  handle.ownerDocument.addEventListener("pointercancel", finishPointer, capture);
  handle.ownerDocument.addEventListener("lostpointercapture", finishPointer, capture);
  handle.ownerDocument.defaultView?.addEventListener("blur", finish, options);
}
