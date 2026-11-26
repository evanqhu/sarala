export const EDITOR_MIN_WIDTH = 380;
export const SIDEBAR_MIN_WIDTH = 180;
export const SIDEBAR_MAX_WIDTH = 480;
export const ASSISTANT_MIN_WIDTH = 300;
export const ASSISTANT_MAX_WIDTH = 680;
export const ASSISTANT_RAIL_WIDTH = 44;

export function workspaceLimits(width: number, railVisible: boolean, assistantOpen: boolean) {
  const available = width - (railVisible ? ASSISTANT_RAIL_WIDTH : 0);
  const panelSpace = available - EDITOR_MIN_WIDTH;
  const sidebarSpace = panelSpace - (assistantOpen ? ASSISTANT_MIN_WIDTH : 0);
  const sidebarDrawer = sidebarSpace < SIDEBAR_MIN_WIDTH;
  const assistantDrawer = assistantOpen && panelSpace < ASSISTANT_MIN_WIDTH;
  return { available, panelSpace, sidebarSpace, sidebarDrawer, assistantDrawer };
}
