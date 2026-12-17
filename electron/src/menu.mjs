export function applicationMenu({ app, showDialog, checkForUpdates }) {
  async function about() {
    const { response } = await showDialog({
      type: 'info',
      message: 'Qwen Code',
      detail: `Versione ${app.getVersion()}`,
      buttons: ['Controlla aggiornamenti', 'OK'],
      defaultId: 1,
      cancelId: 1,
    });
    if (response === 0) await checkForUpdates();
  }
  const showAbout = () => {
    void about().catch(console.error);
  };
  const check = () => {
    void checkForUpdates().catch(console.error);
  };
  return [
    {
      label: 'Qwen Code',
      submenu: [
        { label: 'About Qwen Code…', click: showAbout },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' },
      ],
    },
    { role: 'fileMenu' },
    { role: 'editMenu' },
    { role: 'viewMenu' },
    { role: 'windowMenu' },
    {
      label: 'Help',
      submenu: [
        { label: 'About Qwen Code…', click: showAbout },
        { label: 'Controlla aggiornamenti…', click: check },
      ],
    },
  ];
}
