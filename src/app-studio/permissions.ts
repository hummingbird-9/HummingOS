export interface PermissionInfo {
  id: string;
  label: string;
  description: string;
}

export const PERMISSIONS: PermissionInfo[] = [
  { id: 'storage', label: 'Storage', description: 'App-private persistent settings and files' },
  { id: 'files.read', label: 'Read workspace files', description: 'Read files the user selects from the workspace' },
  { id: 'files.write', label: 'Write workspace files', description: 'Save changes to workspace files the user selects' },
  { id: 'notifications', label: 'Notifications', description: 'Show desktop notifications' },
  { id: 'clipboard.read', label: 'Read clipboard', description: 'Read text from the clipboard' },
  { id: 'clipboard.write', label: 'Write clipboard', description: 'Copy text to the clipboard' },
  { id: 'downloads', label: 'Downloads', description: 'Save files to the browser download folder' },
  { id: 'network', label: 'Network', description: 'Contact websites and online services directly' },
  { id: 'windows', label: 'Open windows', description: 'Open extra HummingOS windows' },
  { id: 'apps', label: 'Launch apps', description: 'Start other installed applications' },
  { id: 'account', label: 'Account info', description: 'Read the active profile name and picture' },
  { id: 'fullscreen', label: 'Fullscreen', description: 'Enter fullscreen inside the app frame' }
];

export const PERMISSION_IDS = PERMISSIONS.map(item => item.id);

export const CATEGORIES = ['Development', 'Graphics', 'Help', 'Internet', 'Multimedia', 'Office', 'System', 'Utilities'];
