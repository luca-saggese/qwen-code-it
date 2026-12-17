const RELEASES = 'https://github.com/luca-saggese/qwen-code-it/releases';

export function isNewerVersion(candidate, current) {
  if (!/^\d+\.\d+\.\d+$/.test(candidate)) {
    throw new Error('Versione di aggiornamento non valida.');
  }
  const left = candidate.split('.').map(Number);
  const right = current.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (left[i] !== right[i]) return left[i] > right[i];
  }
  return false;
}

export function createUpdates({
  app,
  updater,
  showDialog,
  installAndRestart,
  isQuitting,
  arch = process.arch,
  fetchFn = fetch,
}) {
  const feedURL = `${RELEASES}/latest/download/electron-mac-${arch}.json`;
  let busy = false;
  let downloading = false;
  let downloaded = false;

  async function restart() {
    if (isQuitting()) return;
    const { response } = await showDialog({
      type: 'info',
      message: 'Aggiornamento pronto',
      detail:
        'Riavvia Qwen Code per installare la nuova versione. Le attività in esecuzione verranno interrotte.',
      buttons: ['Riavvia e installa', 'Più tardi'],
      defaultId: 0,
      cancelId: 1,
    });
    if (response === 0 && !isQuitting()) await installAndRestart();
  }

  updater.on('update-downloaded', () => {
    downloading = false;
    busy = false;
    downloaded = true;
    void restart().catch(console.error);
  });
  updater.on('update-not-available', () => {
    downloading = false;
    busy = false;
  });
  updater.on('error', (error) => {
    downloading = false;
    busy = false;
    if (!isQuitting()) {
      void showDialog({
        type: 'error',
        message: 'Aggiornamento non riuscito',
        detail: String(error.message || error),
        buttons: ['OK'],
      }).catch(console.error);
    }
  });

  async function check({ manual = false } = {}) {
    if (busy || isQuitting()) return;
    if (downloaded) return restart();
    busy = true;
    let approved = false;
    try {
      if (!app.isPackaged) {
        if (manual)
          await showDialog({
            type: 'info',
            message: 'Aggiornamenti disponibili nell’app distribuita',
            detail:
              'Usa una release firmata di Qwen Code per installare gli aggiornamenti.',
            buttons: ['OK'],
          });
        return;
      }
      const response = await fetchFn(feedURL, {
        signal: AbortSignal.timeout(15_000),
        cache: 'no-store',
      });
      if (response.status === 404) {
        if (manual && !isQuitting())
          await showDialog({
            type: 'info',
            message: 'Nessuna release desktop disponibile',
            buttons: ['OK'],
          });
        return;
      }
      if (!response.ok)
        throw new Error(`Il server ha risposto HTTP ${response.status}.`);
      const feed = await response.json();
      const version = feed.currentRelease;
      const release = feed.releases?.find((entry) => entry.version === version);
      if (!isNewerVersion(version, app.getVersion())) {
        if (manual && !isQuitting())
          await showDialog({
            type: 'info',
            message: 'Qwen Code è aggiornato',
            detail: `Versione ${app.getVersion()}`,
            buttons: ['OK'],
          });
        return;
      }
      const expectedURL = `${RELEASES}/download/electron-v${version}/Qwen-Code-${version}-${arch}.zip`;
      if (
        release?.updateTo?.url !== expectedURL ||
        !/^[a-f0-9]{64}$/.test(release.updateTo.sha256) ||
        !Number.isSafeInteger(release.updateTo.size) ||
        release.updateTo.size <= 0
      ) {
        throw new Error('Il feed di aggiornamento non è valido.');
      }
      if (isQuitting()) return;
      const { response: choice } = await showDialog({
        type: 'info',
        message: `Qwen Code ${version} è disponibile`,
        detail: `Versione attuale: ${app.getVersion()}. Scaricare l’aggiornamento? Al termine potrai riavviare l’app per installarlo.`,
        buttons: ['Scarica aggiornamento', 'Più tardi'],
        defaultId: 0,
        cancelId: 1,
      });
      if (choice !== 0 || isQuitting()) return;
      approved = true;
      downloading = true;
      updater.setFeedURL({ url: feedURL, serverType: 'json' });
      updater.checkForUpdates();
    } catch (error) {
      downloading = false;
      if ((manual || approved) && !isQuitting())
        await showDialog({
          type: 'error',
          message: 'Impossibile controllare gli aggiornamenti',
          detail: String(error.message || error),
          buttons: ['OK'],
        });
    } finally {
      if (!downloading) busy = false;
    }
  }

  return { check };
}
