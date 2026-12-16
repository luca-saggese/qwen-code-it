import type { Messages } from './i18n.js';

function itPlural(
  count: string | number | undefined,
  one: string,
  many: string,
): string {
  const number = Number(count ?? 0);
  const safe = Number.isFinite(number) ? number : 0;
  return `${safe} ${safe === 1 ? one : many}`;
}

export const IT: Messages = {
  "You've used up your weekly credits.{{reset}} You can wait or run /upgrade to get more credits.":
    (v) =>
      `Hai esaurito i tuoi crediti settimanali.${v?.['reset'] ?? ''} Puoi attendere o eseguire /upgrade per ottenere più crediti.`,
  "You've used up your weekly credits.{{reset}} Please try again after the reset.":
    (v) =>
      `Hai esaurito i tuoi crediti settimanali.${v?.['reset'] ?? ''} Riprova dopo il ripristino.`,
  "You've used up your credits.{{reset}} Please try again after the reset.": (
    v,
  ) =>
    `Hai esaurito i tuoi crediti.${v?.['reset'] ?? ''} Riprova dopo il ripristino.`,
  ' Your credits are expected to reset in {{time}}.': (v) =>
    ` È previsto che i tuoi crediti vengano reimpostati in ${v?.['time'] ?? ''}.`,
  '{{days}} and {{hours}}': (v) =>
    `${v?.['days'] ?? ''} e ${v?.['hours'] ?? ''}`,
  '1 day': '1 giorno',
  '{{count}} days': (v) => `${v?.['count'] ?? ''} giorni`,
  '1 hour': '1 ora',
  '{{count}} hours': (v) => `${v?.['count'] ?? ''} ore`,
  'subscription.entryTitle': 'Account Qwen con abbonamento',
  'subscription.entryDescription':
    'Sblocca Qwen Code + Agent con un piano Plus/Pro su chat.qwen.ai',
  'subscription.new': 'Nuovo',
  'subscription.openPlansDescription':
    'Apre la pagina dei piani Qwen Code nel tuo browser',
  'subscription.switchProviderDescription':
    'Scegli un altro provider di modelli',
  'subscription.upgradeDescription': 'Apri i piani di abbonamento Qwen',
  'subscription.commandUnavailable':
    'Accedi a Qwen e seleziona un modello di abbonamento Qwen per utilizzare questo comando.',
  'subscription.upgradeFailed':
    'Impossibile aprire i piani di abbonamento Qwen. Per favore riprova.',
  'subscription.signOutDescription':
    'Disconnetti questo dispositivo dal tuo account Qwen',
  'subscription.title': 'Abbonamento Qwen',
  'subscription.waiting':
    'Apertura di chat.qwen.ai nel browser… Accedi lì per connettere Qwen Code.',
  'subscription.browserFallback': 'Se il browser non si apre, visita:',
  'subscription.pending': "In attesa dell'accesso…",
  'subscription.checking': 'Verifica del tuo abbonamento…',
  'subscription.waitingForPurchase':
    'In attesa che il tuo abbonamento diventi attivo…',
  'subscription.included': 'Qwen Code è incluso con Qwen Plus e Pro',
  'subscription.openAuthorization': 'Apri la pagina di autorizzazione',
  'subscription.openPlans': 'Visualizza i piani',
  'subscription.checkAgain': 'Riprova la connessione',
  'subscription.switchProvider': 'Cambia provider',
  'subscription.useAnotherAccount': 'Utilizza un altro account',
  'subscription.successTitle': 'Accesso effettuato con successo',
  'subscription.successDescription': 'Ora puoi utilizzare Qwen Code.',
  'subscription.accountLabel': 'Account',
  'subscription.planLabel': 'Piano',
  'subscription.modelLabel': 'Modello',
  'subscription.startUsing': 'Inizia a utilizzare',
  'subscription.signOut': 'Esci',
  'subscription.signedOut':
    'Disconnesso da Qwen. Utilizza /auth per accedere nuovamente.',
  'subscription.signedOutLocally':
    'Ti sei disconnesso localmente, ma non è stato possibile revocare la sessione remota.',
  'subscription.signOutFailed':
    'Impossibile uscire da Qwen. Per favore riprova.',
  'subscription.logoutNotRequired':
    'Questa connessione non richiede /logout. Utilizzare /auth per cambiare provider di modelli.',
  'subscription.unavailable':
    "L'abbonamento Qwen non è disponibile in questa build.",
  'subscription.cancel': 'Annulla',
  'subscription.connecting': 'Caricamento modelli dal provider…',
  'subscription.refreshFailed':
    'Impossibile aggiornare la sessione Qwen. Per favore riprova.',
  'subscription.credentialsFailed':
    'Impossibile leggere o salvare le credenziali Qwen. Controlla le autorizzazioni dei file locali e lo spazio su disco.',
  'subscription.rateLimited': 'Troppe richieste. Per favore riprova più tardi.',
  'subscription.networkFailed':
    'La richiesta di rete non è riuscita o è scaduta.',
  'subscription.modelsUnavailable':
    'Impossibile caricare i modelli. Il tuo account è ancora connesso. Riprova.',
  'subscription.connected': (
    v,
  ) => `✓ Accesso effettuato correttamente · ${v?.email ?? ''}
✓ Piano attuale: Qwen ${v?.plan ?? ''}. Qwen Code è pronto.${
    v?.model
      ? ` 
Modello: ${v.model}. Esegui /upgrade per aggiornare il tuo piano, /usage per visualizzare l'utilizzo o /model per cambiare modello.`
      : ''
  }${
    v?.url
      ? ` 
Se il browser non si apre, visitare:
${v.url}`
      : ''
  }
Comandi comuni: /usage /upgrade /model /status /logout`,
  'subscription.signedIn': (v) =>
    `Accesso effettuato correttamente · ${v?.email ?? ''}`,
  'subscription.modelSummary': (v) =>
    `Modello: ${v?.model ?? ''}. Esegui /upgrade per aggiornare il tuo piano, /usage per visualizzare l'utilizzo o /model per cambiare modello.`,
  'subscription.commonCommands':
    'Comandi comuni: /usage /upgrade /model /status /logout',
  'subscription.loginRequired':
    'Le tue credenziali di accesso non sono più valide. Esegui /auth per accedere nuovamente.',
  'subscription.signedInWithPlan': (v) =>
    `Accesso eseguito come ${v?.email ?? ''} (Qwen ${v?.plan ?? ''})`,
  'subscription.ready': (v) =>
    `Piano attuale: Qwen ${v?.plan ?? ''}. Qwen Code è pronto.`,
  'subscription.purchase-required': (v) =>
    `Hai effettuato l'accesso con un account ${v?.plan ?? ''}, che non include Qwen Code. Scegli Plus o Pro nel tuo browser; Qwen Code continua automaticamente dopo l'iscrizione.`,
  'remoteAccess.title': 'Consenti connessioni remote',
  'remoteAccess.description':
    "Abilita l'accesso a questo server senza riavviarlo. Le sessioni e le attività locali continuano a essere eseguite.",
  'remoteAccess.server': 'Server attuale',
  'remoteAccess.loading': "Lettura dello stato dell'accesso remoto…",
  'remoteAccess.on': "L'accesso remoto è abilitato.",
  'remoteAccess.off':
    "L'accesso remoto è disattivato. Abilitalo qui quando necessario; per impostazione predefinita è disattivato dopo il riavvio del server.",
  'remoteAccess.external':
    "Il listener principale è configurato esternamente. Questo interruttore non può chiudere l'accesso aperto dall'avvio o dalla configurazione del proxy.",
  'remoteAccess.localOnly':
    "Apri le impostazioni di questo server tramite la sua connessione locale autorizzata per gestire l'accesso remoto.",
  'remoteAccess.unavailable':
    'Questo daemon non supporta le impostazioni di accesso remoto.',
  'remoteAccess.network': 'Interfaccia di rete',
  'remoteAccess.noNetwork':
    'Su questo server non è disponibile alcuna interfaccia IPv4 esterna.',
  'remoteAccess.address': 'Indirizzo di connessione',
  'remoteAccess.reveal': 'Mostra token',
  'remoteAccess.hide': 'Nascondi token',
  'remoteAccess.copyToken': 'Copia token',
  'remoteAccess.reset': 'Reimposta token',
  'remoteAccess.resetHint':
    "La disattivazione dell'accesso o la reimpostazione del token disconnette i client remoti. L'esecuzione delle attività del server continua.",
  'remoteAccess.http':
    'HTTP non è crittografato. Utilizza questo indirizzo su una rete affidabile; Le pagine HTTPS richiedono un endpoint HTTPS.',
  'remoteAccess.encrypted':
    'Questo endpoint utilizza HTTPS. Il client deve fidarsi del suo certificato.',
  'remoteAccess.advanced': 'Impostazioni di connessione avanzate',
  'remoteAccess.port': 'Porta (il vuoto utilizza la porta del server corrente)',
  'remoteAccess.origins': 'Origini di pagina aggiuntive (una per riga)',
  'remoteAccess.originsHint':
    "Le pagine HTTP su localhost e 127.0.0.1 su qualsiasi porta sono già consentite. L'applicazione delle origini riconnette i client remoti.",
  'remoteAccess.apply': 'Applica origini',
  'remoteAccess.copied': 'Copiato.',
  'remoteAccess.copyFailed':
    'Impossibile copiare. Rivela e seleziona il valore per copiarlo manualmente.',
  'capacityChoice.persistenceUnconfirmed':
    "Impossibile confermare il salvataggio dell'ultimo turno interrotto.",
  'capacityChoice.title': 'Scegli uno area di lavoro in cui fermarti',
  'capacityChoice.description':
    "Nessuna capacità ACP disponibile. Scegli un'area di lavoro di cui desideri interrompere le sessioni oppure annullale e continua a lavorare.",
  'capacityChoice.warning':
    "L'arresto interrompe tutte le sessioni elencate e i relativi strumenti. I file, la registrazione dell'area di lavoro e la cronologia salvata rimangono. Il lavoro non salvato potrebbe andare perso. La chiusura di questa finestra di dialogo dopo la conferma non annulla l'interruzione.",
  'capacityChoice.outdated':
    "La bozza, la sessione o il daemon è cambiato. Annullare e riprovare l'operazione originale.",
  'capacityChoice.inProgress':
    'La fermata selezionata è ancora in fase di risoluzione. Aggiorna il suo stato prima di continuare.',
  'capacityChoice.failedUnreleased':
    'La sosta è fallita. Questa area di lavoro rimane non disponibile finché i suoi vecchi processi non vengono confermati interrotti. La capacità è ancora riservata. Aggiorna per verificare la pulizia.',
  'capacityChoice.failedUnknownCleanup':
    'La sosta è fallita. Non è stato possibile confermare la pulizia. Aggiorna il suo stato prima di continuare.',
  'capacityChoice.workspaces': 'Spazio di lavoro da fermare',
  'capacityChoice.requester':
    "Quest'area di lavoro possiede l'operazione che stai tentando di continuare.",
  'capacityChoice.running': 'In esecuzione',
  'capacityChoice.waiting': 'In attesa della tua risposta',
  'capacityChoice.background': 'Lavoro in background in esecuzione',
  'capacityChoice.backgroundUnknown':
    'Stato del lavoro in background sconosciuto',
  'capacityChoice.none':
    'Al momento non è possibile interrompere qui nessuno area di lavoro. Rivedi i motivi di cui sopra, interrompi il lavoro indipendente o annulla.',
  'capacityChoice.refresh': 'Aggiorna stato',
  'capacityChoice.continue': "Continua l'operazione originale",
  'capacityChoice.confirm': 'Interrompi queste sessioni e continua',
  'capacityChoice.stopped':
    'Questo area di lavoro è stato interrotto per liberare capacità ACP. Riprendi questa conversazione quando necessario.',
  'capacityChoice.resume': 'Riprendi la conversazione',
  'capacityChoice.blocked.stopping': 'Fermarsi',
  'capacityChoice.blocked.not_live': 'Nessuna live ACP',
  'capacityChoice.blocked.release_unavailable':
    'Non è possibile osservare il rilascio del processo di proprietà',
  'capacityChoice.blocked.session_start_pending':
    'Avvio o ripristino della sessione in corso',
  'capacityChoice.blocked.workspace_control_pending':
    "Gestione dell'area di lavoro o MCP lavori in corso",
  'capacityChoice.blocked.session_closing':
    'Chiusura o ripristino della sessione in corso',
  'capacityChoice.blocked.runtime_unavailable':
    'Area di lavoro non disponibile o non attendibile',
  'capacityChoice.blocked.special_runtime':
    'Spazio di lavoro per scopi speciali',
  'capacityChoice.blocked.unsupported':
    "L'arresto del runtime non è supportato",
  'capacityChoice.blocked.activity_unknown':
    "Non è stato possibile osservare l'attività",
  'capacityChoice.blocked.pendingSessionStarts':
    'Avvio della sessione in sospeso',
  'capacityChoice.blocked.acpConnections': 'Un client ACP è connesso',
  'capacityChoice.blocked.memoryTasks': 'Attività di memoria in esecuzione',
  'capacityChoice.blocked.channelWorkers': 'Operatore del canale in esecuzione',
  'capacityChoice.blocked.voiceSessions': 'Sessione vocale attiva',
  'capacityChoice.blocked.management_pending':
    "Gestione dell'area di lavoro in sospeso",
  'capacityChoice.blocked.scheduler_pending':
    'Ripristino della sessione pianificata in corso',
  'capacityChoice.blocked.enabled_scheduled_tasks':
    'Disabilitare prima le attività pianificate abilitate',
  'capacityChoice.blocked.scheduled_tasks_unknown':
    'Impossibile leggere le attività pianificate',
  'capacityChoice.capacity': (v) => `Capacità ACP: ${v?.used} / ${v?.limit}`,
  'capacityChoice.sessions': (v) => `Sessioni caricate ${v?.count}`,
  'capacityChoice.queued': (v) => `${v?.count} in coda`,
  'capacityChoice.outcome': (v) =>
    `Sessioni ${v?.closed} chiuse; ${v?.remaining} rimanenti.`,
  'footnotes.note': (v) => `Nota a piè di pagina ${v?.number ?? ''}`,
  'footnotes.references': (v) => `Visualizza le referenze ${v?.count ?? ''}`,
  'footnotes.preview': 'Anteprima di riferimento',
  'footnotes.previous': 'Riferimento precedente',
  'footnotes.next': 'Prossimo riferimento',
  'footnotes.citations': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'citazione' : 'citazioni'}`,
  'daemon.connection.paused':
    "Impossibile raggiungere il servizio. L'aggiornamento automatico viene sospeso durante la riconnessione.",
  'daemon.connection.authRequired':
    "Autenticazione del servizio non riuscita. Controlla le tue credenziali; l'aggiornamento automatico è in pausa.",
  'daemon.connection.unavailable': 'Impossibile raggiungere il servizio.',
  'localControl.connectionRetry':
    'Connessione interrotta. Riprovare ad aggiornare il codice QR.',
  'daemon.connection.retry': 'Riprova la connessione',
  'hooksApproval.title': 'Questo progetto vuole eseguire hook',
  'hooksApproval.description':
    'Gli hook nel file .qwen/settings.json di questo progetto eseguono comandi sul tuo computer. Rimangono disabilitati finché non approvi questa esatta configurazione. Qualsiasi modifica agli hook o al progetto .env richiede nuovamente.',
  'hooksApproval.scopeNote':
    "L'approvazione registra una decisione solo per questo progetto. Se l'attendibilità della cartella è abilitata e questa cartella non è attendibile, gli hook rimangono disabilitati finché la cartella non risulta attendibile.",
  'hooksApproval.approve': 'Approva gli hook',
  'hooksApproval.reject': 'Mantieni disabilitato',
  'hooksApproval.failed':
    'Non è stato possibile salvare la decisione. Non è cambiato nulla; per favore riprova.',
  'daemon.capacity.exhausted':
    "Il servizio ha raggiunto il limite di capacità simultanea e non può avviare questa sessione. Riprova più tardi o annulla l'operazione.",
  'managed.title': 'Managed Agents',
  'managed.executionMode': 'Modalità di esecuzione',
  'workspace.executionDaemon': 'Locale (daemon)',
  'workspace.executionManaged': 'Gestito (agente gestito)',
  'workspace.executionHint':
    "Le nuove attività in quest'area di lavoro utilizzano il servizio selezionato.",
  'managed.localMode': 'Locale',
  'managed.managedMode': 'Gestito',
  'managed.sessions': 'Sessioni gestite',
  'managed.conversation': 'Conversazione gestita',
  'managed.new': 'Nuova attività gestita',
  'managed.refresh': 'Aggiorna',
  'managed.empty': 'Nessuna attività gestita ancora.',
  'managed.loading': 'Caricamento…',
  'managed.toolDetails.inputTooLarge':
    'Gli argomenti sono troppo grandi per essere mostrati.',
  'managed.toolDetails.mediaOmitted':
    'Le immagini e i file nel risultato non vengono visualizzati.',
  'managed.listLoadFailed': 'Impossibile caricare le sessioni gestite.',
  'managed.listRetry': 'Riprovare a caricare le sessioni',
  'managed.errorDetails': (v) =>
    `HTTP ${v?.status ?? ''} · ${v?.code ?? ''}${v?.requestId ? ` · ID richiesta: ${v.requestId}` : ''}`,
  'managed.todo.loadedWindow': 'Dalla trascrizione della sessione caricata.',
  'managed.more': 'Carica altro',
  'managed.titleSearch': 'Cerca i titoli delle sessioni',
  'managed.titleSearchPlaceholder': 'Filtra per titolo...',
  'managed.prompt': "Invia un messaggio all'agente gestito",
  'managed.queue.title': 'Messaggi in coda',
  'managed.queue.paused': 'In pausa',
  'managed.queue.resume': 'Continua a inviare',
  'managed.queue.edit': 'Modifica',
  'managed.queue.withdraw': 'Ritirare',
  'managed.queue.discard': 'Elimina dalla coda',
  'managed.queue.unknownDelivery':
    "La consegna non è confermata. L'eliminazione impedisce a questo messaggio di bloccare la coda; non annulla alcun input già ricevuto. Continuare a inviare esplicitamente in seguito.",
  'managed.queue.save': 'Salva',
  'managed.queue.cancelEdit': 'Annulla modifica',
  'managed.queue.waiting': 'In attesa di inserimento',
  'managed.queue.claimed': 'Preparazione della consegna',
  'managed.queue.blocked': 'La consegna necessita di ripristino',
  'managed.queue.imagesIdleOnly':
    'Attendi la fine del turno corrente prima di inviare le immagini.',
  'managed.acp.attachments.imageUnsupported':
    'Gli allegati di immagini non sono supportati da questa sessione.',
  'managed.acp.attachments.fileUnsupported':
    'Gli allegati di file non sono supportati da questa sessione.',
  'managed.acp.attachments.fileNotUtf8': (v) =>
    `Il file allegato "${v?.name ?? ''}" non può essere inviato come testo UTF-8.`,
  'managed.queue.placeholder': 'Aggiungi una guida alla turno in corso',
  'managed.runtime': 'Ambiente',
  'managed.unavailable': 'Managed Agents non è disponibile su questo daemon.',
  'managed.send': 'Invia',
  'managed.sending': 'Invio…',
  'managed.elapsed': (v) => `${v?.seconds ?? 0} trascorsi`,
  'managed.runningHint':
    "Questo turno è in corso. L'invio di un altro messaggio è in pausa.",
  'managed.retry': 'Riprovare la stessa richiesta',
  'managed.cancel': 'Annulla il turno',
  'managed.uncertain':
    'Il messaggio precedente non è stato confermato come inviato. Il nuovo tentativo riutilizza la stessa richiesta e non verrà eseguito due volte.',
  'managed.pendingElsewhere':
    "Un'altra conversazione contiene una richiesta non confermata. Ritorna prima di inviare un nuovo messaggio.",
  'managed.openPendingOwner': 'Apri la conversazione originale',
  'managed.discard': 'Scarta questa richiesta',
  'managed.pendingRestoreFailed':
    'La richiesta in sospeso non può essere ripristinata e potrebbe essere già stata inviata. Controlla la sessione prima di eliminare questo record in sospeso.',
  'managed.pendingDiscardFailed':
    'Impossibile ignorare questa richiesta. Lo spazio di archiviazione del browser non è disponibile. Riprova o ricarica la pagina.',
  'managed.discarded':
    'Richiesta scartata. La bozza è tornata nel compositore.',
  'managed.newRequired':
    'Avvia una nuova attività per inviare un altro messaggio.',
  'managed.truncated': '[Dettagli troncati]',
  'managed.userShell.timedOut': 'Timeout',
  'managed.userShell.exitCode': (v) => `Codice di uscita: ${v?.code}`,
  'managed.actions.title': 'Richieste in sospeso',
  'managed.actions.root': 'Questa sessione',
  'managed.actions.child': (v) => `Sessione secondaria · ${v?.session}`,
  'managed.actions.childSource': 'Richiesta di sessione figlio',
  'managed.actions.question': 'Domanda',
  'managed.actions.permission': 'Permesso',
  'managed.actions.expired': 'Scaduto',
  'managed.actions.expires': (v) => `Scade ${v?.time}`,
  'managed.question.other': 'Altra risposta',
  'managed.question.expired':
    'Questa domanda è scaduta. Aggiorna per controllare la sessione.',
  'managed.question.tooLarge':
    'Mantieni ciascuna risposta testuale entro 8192 caratteri e tutte le risposte entro 32 KiB.',
  'managed.question.failed':
    'La risposta non può essere confermata. Riprova le stesse risposte o aggiorna per verificarne lo stato.',
  'managed.question.forbidden':
    'Solo il proprietario della Sessione o un operatore del Workspace può rispondere a queste domande.',
  'managed.approval.failed':
    'Non è stato possibile confermare la risposta di approvazione. Riprova la stessa opzione o aggiorna per verificarne lo stato.',
  'managed.approval.loadFailed':
    'Impossibile caricare le richieste in sospeso.',
  'managed.approval.refreshFailed':
    'Impossibile aggiornare le richieste in sospeso.',
  'managed.approval.retry': 'Riprovare a caricare le richieste',
  'managed.approval.forbidden':
    'Solo il proprietario della Sessione o un operatore del Workspace può rispondere a questa approvazione.',
  'managed.approval.argumentsUnavailable':
    'Gli argomenti dello strumento non sono disponibili per questa approvazione.',
  'managed.approval.previewComplete': (v) =>
    `Anteprima di input: byte ${v?.bytes ?? 0}.`,
  'managed.approval.previewTruncated': (v) =>
    `Anteprima di input troncata. Ingresso completo: byte ${v?.bytes ?? 0}.`,
  'managed.result.range': (v) => `Byte ${v?.start}–${v?.end} di ${v?.total}`,
  'managed.result.outputs': 'Uscite',
  'managed.result.view': "Visualizza l'output",
  'managed.result.empty': 'Nessun output ancora pubblicato.',
  'managed.result.description':
    "Leggi l'output salvato senza eseguire nuovamente il comando.",
  'managed.result.preview': 'Anteprima approvata',
  'managed.result.previewTruncated':
    "Anteprima ritagliata; ciò non significa che l'output acquisito sia incompleto.",
  'managed.result.execution.success': 'Il comando è riuscito',
  'managed.result.execution.error': 'Comando fallito',
  'managed.result.execution.cancelled': 'Comando annullato',
  'managed.result.execution.not_started': 'Comando non eseguito',
  'managed.result.capture.complete': 'Cattura completata',
  'managed.result.capture.partial': 'Cattura incompleta',
  'managed.result.capture.unavailable': 'Acquisizione non disponibile',
  'managed.result.capture.none': 'Nessuna cattura',
  'managed.result.delivery.pending': "Salvataggio dell'output",
  'managed.result.delivery.committed': 'Uscita salvata',
  'managed.result.delivery.blocked': 'Consegna in uscita bloccata',
  'managed.result.forbidden':
    "L'output originale non è disponibile per il tuo account.",
  'managed.result.unavailable':
    'I byte salvati non sono attualmente disponibili.',
  'managed.result.downloadUnsupported':
    "Questo browser necessita di un'integrazione host per salvare un download in streaming.",
  'managed.result.previous': 'Pagina precedente',
  'managed.result.next': 'Pagina successiva',
  'managed.result.expired': "Questa revisione dell'output è scaduta.",
  'managed.result.changed':
    "Questa revisione dell'output è cambiata. Aggiorna per scegliere la revisione corrente.",
  'managed.result.reading': "Lettura dell'output...",
  'managed.result.emptyStream': 'Uscita vuota (0 byte)',
  'managed.result.close': 'Chiudi uscita',
  'managed.result.refresh': "Aggiorna l'output",
  'managed.phase.created': 'Creato',
  'managed.creationSkillsFromSettings':
    'Le competenze abilitate nella pagina Competenze vengono aggiunte alle nuove sessioni gestite. Le sessioni esistenti mantengono le loro abilità originali.',
  'managed.creationSkillsSourceChanged':
    'La fonte delle competenze è cambiata. Riprovare con la sorgente selezionata.',
  'managed.creationSkillsUnavailable':
    'Impossibile caricare le competenze abilitate per questa sessione gestita.',
  'managed.workspaceCreateTitle': "Creare una sessione dell'area di lavoro",
  'managed.workspaceLabel': 'Area di lavoro',
  'managed.modelPreset': 'Preimpostazione modello/agente',
  'managed.modelDefault': 'Modello predefinito del server',
  'managed.modelPinned':
    "Scegli il modello iniziale e la preimpostazione dell'agente. Le conversazioni supportate possono cambiare modello mentre sono inattive.",
  'managed.workspaceChoose': 'Scegli uno area di lavoro',
  'managed.workspaceDirectory': 'Directory relativa',
  'managed.workspaceWorkingDirectory': 'Directory di lavoro',
  'managed.workspaceWorkingDirectoryDescription':
    "Scegli dove inizia questa sessione all'interno dell'area di lavoro. Utilizzare. per la radice dell'area di lavoro.",
  'managed.cwd.path': "Directory relativa alla radice dell'area di lavoro",
  'managed.workspaceCreate': 'Crea sessione',
  'managed.workspaceBound': 'Area di lavoro vincolata',
  'managed.workspaceExecutionUnavailable':
    "L'area di lavoro è vincolata. Non puoi inviare messaggi in questa sessione.",
  'managed.workspaceSharedFiles':
    "Le sessioni nella stessa area di lavoro condividono file. La disponibilità della directory viene controllata prima dell'esecuzione.",
  'managed.workspaceEmpty': 'Non sono disponibili aree di lavoro leggibili.',
  'managed.newWorkspaceTitle': 'Nuovo area di lavoro',
  'managed.modelFixed':
    'Il modello è fisso per questa attività. Avvia una nuova attività per scegliere un altro modello.',
  'managed.approvalChange.loading': 'Caricamento dei criteri di approvazione…',
  'managed.approvalChange.optionsError':
    'Impossibile caricare le politiche di approvazione.',
  'managed.approvalChange.reload': 'Ricaricare le politiche',
  'managed.approvalChange.nextTurn':
    'Le modifiche alla politica di approvazione si applicano al turno successivo.',
  'managed.approvalChange.live':
    'Le modifiche alla politica di approvazione si applicano alle successive chiamate allo strumento in questo turno.',
  'managed.approvalChange.changing': 'Modifica del criterio di approvazione…',
  'managed.approvalChange.unconfirmed':
    "La modifica dell'approvazione non è confermata. Continua confermando la richiesta originale.",
  'managed.approvalChange.confirm': 'Continua a confermare',
  'managed.approvalChange.busy':
    'Termina il turno o il recupero corrente prima di modificare la politica di approvazione.',
  'managed.approvalChange.storage':
    "L'archiviazione della sessione del browser non è disponibile. La modifica dell'approvazione non è stata inviata.",
  'managed.approvalChange.conflict':
    'La politica di approvazione è cambiata altrove. Rivedi la selezione corrente.',
  'managed.approvalChange.failed':
    "La modifica dell'approvazione è stata rifiutata. Esamina le politiche disponibili.",
  'managed.permissionRules.title': 'Regole di autorizzazione',
  'managed.permissionRules.description':
    'Le regole appartengono a questa conversazione. Modifica mentre sei inattivo. Nega ha la priorità e la richiesta esplicita richiede sempre la tua approvazione, anche in YOLO.',
  'managed.permissionRules.syntax':
    'Una regola per riga: Read, Bash(git status*), WebFetch(domain:example.com) o mcp__server__tool. Le regole del percorso non sono supportate. Fino a 32 per elenco e 64 in totale.',
  'managed.permissionRules.allow': 'Consenti',
  'managed.permissionRules.ask': 'Chiedi ogni volta',
  'managed.permissionRules.deny': 'Nega',
  'managed.permissionRules.invalid':
    'Controlla la sintassi della regola, i duplicati e i limiti: 512 UTF-8 byte per regola, 8 KiB in totale.',
  'managed.permissionRules.clear': 'Regole chiare',
  'managed.permissionRules.save': 'Salva regole',
  'managed.model.loading': 'Caricamento modelli disponibili...',
  'managed.model.optionsError': 'Impossibile caricare i modelli disponibili.',
  'managed.model.reload': 'Ricarica i modelli',
  'managed.model.nextTurn':
    "Il tuo prossimo messaggio utilizza il modello selezionato. Un'attività già in esecuzione mantiene il suo modello; la cronologia delle conversazioni viene conservata.",
  'managed.model.changing': 'Cambiando modello...',
  'managed.model.busy':
    'Le modifiche al modello sono temporaneamente non disponibili per questa sessione. Riprova a breve.',
  'managed.model.conflict':
    'Il modello è cambiato. Rivedi la selezione corrente e riprova.',
  'managed.model.failed':
    'Impossibile cambiare il modello. Controlla la selezione corrente e riprova.',
  'managed.approvalOptionsLoading': 'Caricamento modalità di approvazione…',
  'managed.approvalOptionsLoadFailed':
    'Impossibile caricare le modalità di approvazione.',
  'managed.approvalOptionsInvalid':
    'Il servizio ha restituito modalità di approvazione non supportate.',
  'managed.approvalFixed':
    'Questa sessione non supporta la modifica della politica di approvazione.',
  'managed.newWorkspaceDescription':
    'Scegli una directory di progetto esistente o dai un nome a una nuova area di lavoro vuota.',
  'managed.workspaceDirectoryRoot': 'Directory autorizzate',
  'managed.localDirectoryHint':
    "Scegli un progetto esistente su questo computer. La configurazione dell'area di lavoro è automatica.",
  'managed.workspaceDirectoryHint':
    "Scegli un progetto esistente sull'host di esecuzione all'interno di questa root autorizzata.",
  'managed.workspaceChooseDirectory': 'Scegli la directory esistente',
  'managed.workspaceDirectoryScope':
    "Scegli una directory all'interno della root selezionata.",
  'managed.newWorkspaceName': "Nome dell'area di lavoro",
  'managed.newWorkspaceNameInvalid':
    'Utilizzare un nome composto da 1 a 128 caratteri senza caratteri di controllo.',
  'managed.newWorkspaceCreate': 'Crea area di lavoro',
  'managed.newWorkspaceCreating': "Creazione dell'area di lavoro…",
  'managed.newWorkspaceUncertain':
    "La creazione non è ancora confermata. Riprova a controllare la stessa area di lavoro o abbandona la conferma locale per ricominciare. L'abbandono non elimina un'area di lavoro che potrebbe già esistere.",
  'managed.newWorkspaceResume': "Riprendere la creazione dell'area di lavoro",
  'managed.newWorkspaceClose': 'Chiudi',
  'managed.workspaceUnsupported':
    "Questo servizio non supporta l'associazione dell'area di lavoro.",
  'managed.workspacePermission':
    "Non hai l'autorizzazione per individuare aree di lavoro.",
  'managed.workspaceLoadFailed': 'Impossibile caricare gli aree di lavoro.',
  'managed.workspaceStorageUnavailable':
    "L'archiviazione della sessione del browser non è disponibile. La creazione non può iniziare in modo sicuro.",
  'managed.workspaceUncertain':
    'La creazione non è confermata. Riprova la richiesta salvata o leggi la sessione salvata.',
  'managed.workspaceRetryRead': 'Riprova la sessione di lettura',
  'managed.workspaceSessionId': 'Identificativo della sessione',
  'managed.workspaceProtocolError': (v) =>
    `È stata creata la sessione ${v?.sessionId ?? ''}, ma non è stato possibile confermarne l'associazione all'area di lavoro.`,
  'managed.workspaceAbandon': 'Abbandonare la conferma locale',
  'managed.workspaceAbandonWarning':
    "La sessione vuota originale potrebbe ancora esistere. L'abbandono di questo record non lo elimina.",
  'managed.workspaceAbandonInputWarning':
    "Una sessione con questo input potrebbe già esistere o essere in esecuzione. L'abbandono di questo record non lo cancella. Inviandolo nuovamente avvia una nuova richiesta e potrebbe ripetere i suoi effetti.",
  'managed.workspaceSwitchTitle': 'Cambiare area di lavoro?',
  'managed.workspaceSwitchDescription':
    "Il passaggio reimposta la directory relativa alla radice dell'area di lavoro.",
  'managed.workspaceKeep': 'Mantieni la selezione',
  'managed.workspaceSwitch': 'Interruttore',
  'managed.phase.admitted': 'Accettato',
  'managed.phase.runtime_starting': "Preparazione dell'ambiente",
  'managed.phase.agent_running': 'Pensare/rispondere',
  'managed.phase.waiting_runtime': "In attesa dell'ambiente",
  'managed.phase.tool_running': 'Strumento di esecuzione',
  'managed.phase.cancelling': 'Annullamento',
  'managed.phase.completed': 'Completato',
  'managed.phase.failed': 'Non riuscito',
  'managed.phase.cancelled': 'Annullato',
  'managed.runtime.unknown': 'Sconosciuto',
  'managed.runtime.starting': 'Preparazione',
  'managed.runtime.ready': 'Pronto',
  'managed.runtime.failed': 'La preparazione è fallita',
  'git.currentBranch': (v) => `Ramo Git corrente: ${v?.branch ?? ''}`,
  'git.detached': 'HEAD scollegato',
  'git.clean': 'Albero funzionante pulito',
  'git.operation.merge': 'Fusione',
  'git.operation.rebase': 'Ribasatura',
  'git.operation.cherry-pick': 'Raccolta delle ciliegie',
  'git.operation.revert': 'Ritorno',
  'git.operation.bisect': 'Bisecare',
  'git.conflicted': (v) => `${v?.count ?? 0} in conflitto`,
  'git.staged': (v) => `${v?.count ?? 0} messo in scena`,
  'git.unstaged': (v) => `${v?.count ?? 0} modificato`,
  'git.untracked': (v) => `${v?.count ?? 0} non tracciato`,
  'git.ahead': (v) => `${v?.count ?? 0} avanti`,
  'git.behind': (v) => `${v?.count ?? 0} dietro`,
  'git.stash': (v) => `${v?.count ?? 0} nascosto`,
  'branchPicker.label': 'Va bene',
  'branchPicker.search': 'Cerca rami e azioni',
  'branchPicker.loading': 'Caricamento rami...',
  'branchPicker.noBranches': 'Nessun ramo',
  'branchPicker.noTags': 'Nessun tag',
  'branchPicker.action.pull': 'Aggiorna progetto',
  'branchPicker.action.push': 'Spingere',
  'branchPicker.action.commit': 'Impegnarsi',
  'branchPicker.action.newBranch': 'Nuova filiale…',
  'branchPicker.action.checkoutRef': 'Tag o revisione del check-out...',
  'branchPicker.action.viewChanges': 'Visualizza modifiche',
  'branchPicker.action.worktrees': 'Alberi di lavoro…',
  'branchPicker.action.createBranchHere': 'Crea ramo qui',
  'branchPicker.action.handoffToLocal': 'Consegnato al locale',
  'branchPicker.action.moveToWorktree': "Passare all'worktree",
  'branchPicker.moveToWorktreeHint':
    'Il tuo checkout locale mantiene le modifiche non confermate; la restituzione in un secondo momento richiede una cassa locale pulita.',
  'branchPicker.action.history': 'Cronologia',
  'branchPicker.newBranchPlaceholder': 'Nome della filiale',
  'branchPicker.createBranchPlaceholder': 'Nuovo nome della filiale',
  'branchPicker.invalidBranchName':
    'Nome del ramo non valido: evitare spazi, ~, ^, :, ? * e principale -',
  'branchPicker.checkoutRefPlaceholder': 'Nome del tag o commit SHA',
  'branchPicker.section.recent': 'Recente',
  'branchPicker.section.local': 'Locale',
  'branchPicker.section.remote': 'Remoto',
  'branchPicker.section.tags': 'Tag',
  'branchPicker.checkedOut': (v) => `Controllato ${v?.branch ?? ''}`,
  'branchPicker.createdBranch': (v) => `Filiale creata ${v?.branch ?? ''}`,
  'branchPicker.pushSuccess': 'Spinto con successo',
  'branchPicker.pullSuccess': 'Aggiornato con successo',
  'branchPicker.pullBlocked': 'Aggiornamento bloccato da modifiche non salvate',
  'branchPicker.pullStash': 'Conserva modifiche e aggiornamenti',
  'branchPicker.pullDiscard': 'Annulla modifiche e aggiorna...',
  'branchPicker.pullDiscardConfirm':
    'Eliminare TUTTE le modifiche non salvate (inclusi i file non tracciati)? Questa operazione non può essere annullata.',
  'branchPicker.pullDiscardGo': 'Elimina e aggiorna',
  'branchPicker.pullStashConflict': (v) =>
    `Aggiornato, ma il ripristino delle modifiche nascoste non è riuscito. Sono conservati nella voce di scorta ${String(v?.sha ?? '').slice(0, 12) || '(vedi elenco git stash)'}: risolvi eventuali indicatori di conflitto, quindi ripristinali manualmente.`,
  'branchPicker.checkoutBlocked': 'Switch bloccato da modifiche non salvate',
  'branchPicker.checkoutStash': 'Modifiche e switch di riserva',
  'branchPicker.checkoutDiscard': 'Annulla modifiche e cambia...',
  'branchPicker.checkoutDiscardGo': 'Scarta e cambia',
  'branchPicker.checkoutStashKept': (v) =>
    `Passato a ${v?.branch ?? ''}. Le tue modifiche locali vengono conservate nella voce stash ${String(v?.sha ?? '').slice(0, 12) || '(vedi elenco git stash)'}: ripristinale con git stash apply quando lo desideri.`,
  'branchPicker.cancel': 'Annulla',
  'branchPicker.hint.upToDate': 'Aggiornato',
  'branchPicker.hint.noUpstream': 'No a monte',
  'branchPicker.hint.upstreamGone': 'A monte andato',
  'branchPicker.hint.behindDirty': (v) =>
    `↓${v?.count ?? 0} · modifiche non confermate`,
  'branchPicker.hint.setsUpstream': 'Imposta a monte in fase di push',
  'branchPicker.hint.createsPushBranch': (v) => `Crea ${v?.target ?? ''}`,
  'branchPicker.hint.aheadBehind': (v) =>
    `↑${v?.ahead ?? 0} ↓${v?.behind ?? 0} · divergente`,
  'branchPicker.hint.nothingToPush': 'Niente da spingere',
  'branchPicker.hint.noChanges': 'Nessun cambiamento',
  'branchPicker.hint.changes': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'modifica' : 'cambiamenti'}`,
  'branchPicker.hint.changesUntracked': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'modifica' : 'cambiamenti'} (${v?.untracked ?? 0} non tracciato)`,
  'branchPicker.action.manageRemotes': 'Gestisci telecomandi...',
  'branchPicker.remotes.title': 'Telecomandi',
  'branchPicker.remotes.back': 'Torniamo alle filiali',
  'branchPicker.remotes.loading': 'Caricamento telecomandi...',
  'branchPicker.remotes.empty': 'Nessun telecomando configurato',
  'branchPicker.remotes.noMatches':
    'Nessun telecomando corrisponde alla ricerca',
  'branchPicker.remotes.namePlaceholder': 'Nome remoto',
  'branchPicker.remotes.urlPlaceholder': 'URL remoto',
  'branchPicker.remotes.add': 'Aggiungi',
  'branchPicker.remotes.remove': (v) => `Rimuovere ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.removeConfirm': 'Conferma',
  'branchPicker.remotes.removeConfirmFor': (v) =>
    `Conferma la rimozione di ${v?.['name'] ?? ''}${v?.extras ? ` (${v.extras})` : ''}`,
  'branchPicker.remotes.invisibleName': '(nome invisibile)',
  'branchPicker.remotes.hiddenChars': '(caratteri nascosti)',
  'branchPicker.remotes.lookalikeName': '(nome simile)',
  'branchPicker.remotes.searchPlaceholder': 'Cerca telecomandi',
  'branchPicker.remotes.urlTooltipFetch': (v) => `recuperare: ${v?.url ?? ''}`,
  'branchPicker.remotes.urlTooltipPush': (v) => `premere: ${v?.url ?? ''}`,
  'branchPicker.remotes.promisor': 'clone parziale',
  'branchPicker.remotes.partialClone': (v) => `clone parziale (${v?.filter})`,
  'branchPicker.remotes.customRefspec': 'rif. personalizzato',
  'branchPicker.remotes.extraUrls': (v) =>
    `+${v?.count ?? 0} ${v?.count === 1 ? 'URL' : 'URL'}`,
  'branchPicker.remotes.otherSettings': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'altra impostazione' : 'altre impostazioni'}`,
  'branchPicker.remotes.added': (v) =>
    `Aggiunto telecomando ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.removed': (v) =>
    `Rimosso il telecomando ${v?.['name'] ?? ''}`,
  'branchPicker.remotes.invalidInput':
    'Inserisci un nome remoto e un URL (senza iniziali -)',
  'gitCommit.title': 'Commit',
  'gitCommit.messagePlaceholder':
    'Messaggio di conferma (⌘/Ctrl+Invio per confermare)',
  'gitCommit.generating': 'Generazione del messaggio di commit…',
  'gitCommit.genFailed':
    'Generazione automatica non riuscita: scrivi il tuo messaggio',
  'gitCommit.prLogUnavailable':
    'Impossibile caricare i commit per il ramo base selezionato.',
  'gitCommit.prPushFirst':
    'Invia il tuo ramo a un telecomando prima di creare una richiesta pull.',
  'gitCommit.commit': 'Commit',
  'gitCommit.commitAndPush': 'Commit e push',
  'gitCommit.createPr': 'Crea richiesta di pull',
  'gitCommit.prTitlePlaceholder': 'Titolo della richiesta pull',
  'gitCommit.prBodyPlaceholder': 'Descrizione (facoltativa)',
  'gitCommit.prEdit': 'Modifica',
  'gitCommit.prPreview': 'Anteprima',
  'gitCommit.prSubmit': 'Creare',
  'gitCommit.prCreated': (v) => `Richiesta pull n. ${v?.number ?? ''} creata`,
  'gitCommit.commitSuccess': (v) => `Commit ${v?.sha ?? ''} eseguito`,
  'gitCommit.commitPushSuccess': (v) =>
    `Commit e push di ${v?.sha ?? ''} eseguiti`,
  'gitCommit.commitSuccessPushFailed': (v) =>
    `Commit ${v?.sha ?? ''} eseguito — push non riuscito: ${v?.error ?? 'sconosciuto'}`,
  'branchSelect.baseBranch': 'Ramo di base',
  'branchSelect.search': 'Cerca filiali…',
  'branchSelect.loading': 'Caricamento…',
  'branchSelect.noMatches': 'Nessuna corrispondenza',
  'branchSelect.error': 'Impossibile caricare i rami',
  'branchSelect.retry': 'Riprova',
  'branchSelect.local': 'locale',
  'gitDiff.title': 'Cambiamenti',
  'gitDiff.summary': (v) =>
    `File ${v?.count ?? 0} · +${v?.added ?? 0} −${v?.removed ?? 0}`,
  'gitDiff.loading': 'Caricamento modifiche…',
  'gitDiff.empty': 'Nessuna modifica nella copia di lavoro',
  'gitDiff.unavailable': 'Git non è disponibile per questa area di lavoro',
  'gitDiff.error': 'Impossibile caricare le modifiche',
  'gitDiff.binary': 'Binario',
  'gitDiff.untracked': 'Non tracciato',
  'gitDiff.deleted': 'Eliminato',
  'gitDiff.noDiff': 'Nessuna modifica da visualizzare',
  'gitDiff.fileError': 'Impossibile caricare questo differenziale',
  'gitDiff.truncated':
    'Diff troncato: il file è troppo grande per essere visualizzato per intero',
  'gitDiff.hidden': (v) => `${v?.count ?? 0} altri file non mostrati`,
  'gitDiff.expand': (v) => `Mostra modifiche per ${v?.path ?? 'file'}`,
  'gitDiff.collapse': (v) => `Nascondi modifiche per ${v?.path ?? 'file'}`,
  'gitMode.title': 'Modalità Git',
  'gitMode.current': 'Ramo attuale',
  'gitMode.currentDesc': (v) =>
    `Sviluppa direttamente su ${v?.branch ?? 'principale'}`,
  'gitMode.branch': 'Nuova filiale',
  'gitMode.branchDesc': (v) =>
    `Crea un nuovo ramo da ${v?.branch ?? 'principale'}`,
  'gitMode.branchPlaceholder': 'feat/mia-caratteristica',
  'gitMode.branchLabel': 'Nome della filiale',
  'gitMode.branchConflictWarning':
    'Solo una sessione di diramazione per area di lavoro alla volta',
  'gitMode.branchHint': 'Cambia la directory di lavoro in un nuovo ramo',
  'gitMode.branchInvalidName': 'Nome della filiale non valido',
  'gitMode.worktree': 'Albero di lavoro',
  'gitMode.worktreeDesc':
    'Crea una copia isolata quando invii il tuo primo messaggio',
  'gitMode.confirmBranch': 'Crea ramo',
  'gitMode.resetToCurrent': 'Ripristina il ramo corrente',
  'gitLog.title': 'Cronologia',
  'gitLog.subtitle': (v) => `${v?.count ?? 0} esegue il commit`,
  'gitLog.loading': 'Caricamento cronologia…',
  'gitLog.empty': 'Nessun commit',
  'gitLog.unavailable': 'Git non è disponibile per questa area di lavoro',
  'gitLog.error': 'Impossibile caricare la cronologia',
  'gitLog.loadMore': 'Carica altro',
  'gitLog.loadingMore': 'Caricamento…',
  'gitLog.files': (v) =>
    `File ${v?.count ?? 0} · +${v?.added ?? 0} −${v?.removed ?? 0}`,
  'gitLog.detailError': 'Impossibile caricare i dettagli del commit',
  'gitLog.hidden': (v) => `${v?.count ?? 0} altri file non mostrati`,
  'gitLog.copySha': (v) => `Copia il commit ${v?.sha ?? ''}`,
  'gitLog.allBranches': 'Tutti i rami',
  'gitLog.search': 'Cerca messaggio, autore o hash',
  'gitLog.noMatches': 'Nessuna corrispondenza di commit',
  'gitWorktrees.title': 'Alberi di lavoro',
  'gitWorktrees.subtitle': (v) => `Alberi di lavoro ${v?.count ?? 0}`,
  'gitWorktrees.loading': 'Caricamento dei worktree…',
  'gitWorktrees.error': 'Impossibile caricare gli worktree',
  'gitWorktrees.unavailable': 'Git non è disponibile per questa area di lavoro',
  'gitWorktrees.empty': 'Nessun albero da lavoro',
  'gitWorktrees.noMatches': 'Nessun worktree corrisponde',
  'gitWorktrees.filter': 'Filtra per percorso o ramo',
  'gitWorktrees.newSession': 'Nuova sessione in un worktree…',
  'gitWorktrees.main': 'principale',
  'gitWorktrees.current': 'questo area di lavoro',
  'gitWorktrees.detached': 'HEAD scollegato',
  'gitWorktrees.bare': 'spoglio',
  'gitWorktrees.locked': 'bloccato',
  'gitWorktrees.prunable': 'stantio',
  'gitWorktrees.clean': 'pulito',
  'gitWorktrees.dirty': (v) => `${v?.count ?? 0} modifica/i`,
  'gitWorktrees.statusError': 'stato non disponibile',
  'gitWorktrees.remove': 'Rimuovi',
  'gitWorktrees.removeLabel': (v) =>
    `Rimuovere l'worktree ${v?.['name'] ?? ''}`,
  'gitWorktrees.removing': 'Rimozione…',
  'gitWorktrees.cancel': 'Annulla',
  'gitWorktrees.confirm':
    'Rimuovere questo worktree? La sua directory viene eliminata dal disco; il ramo viene mantenuto.',
  'gitWorktrees.confirmStale':
    'Rimuovere questa voce obsoleta? Git smette di registrare i worktree che non riesce più a trovare. Il contenuto rimasto nella cartella viene conservato, mentre i metadati di Git relativi al worktree vengono rimossi.',
  'gitWorktrees.confirmDetached':
    'Rimuovere questo worktree? La sua cartella verrà eliminata dal disco. Usa un HEAD scollegato, quindi non ci sono branch da conservare.',
  'gitWorktrees.blockedDirty': (v) =>
    `Le modifiche ${v?.count ?? 0} non salvate verranno scartate.`,
  'gitWorktrees.blockedInUse': (v) =>
    `Le sessioni in esecuzione di ${v?.count ?? 0} perderebbero il pagamento.`,
  'gitWorktrees.blockedInUseUnknown': (v) =>
    `Impossibile leggere dove funzionano le sessioni in esecuzione ${v?.count ?? 0}. Chiunque lavori qui perderebbe la cassa.`,
  'gitWorktrees.blockedUnknown':
    "Non è stato possibile verificare la presenza di modifiche non salvate nell'worktree e tutte le modifiche presenti verrebbero scartate.",
  'gitWorktrees.blockedOperation': (v) =>
    `Uno ${v?.operation ?? 'buono'} incompiuto andrebbe perso.`,
  'gitWorktrees.blockedUnmerged': (v) =>
    `Nessun ramo conserva i commit qui; ${String(v?.head ?? '').slice(0, 7)} verrebbe lasciato a Git per la raccolta.`,
  'gitWorktrees.blockedLocked': (v) =>
    v?.reason
      ? `Questo worktree è bloccato: ${v.reason}`
      : 'Questo worktree è bloccato.',
  'gitWorktrees.blockedRefused':
    'Git ha rifiutato di rimuovere questo worktree.',
  'gitWorktrees.blockedWorkspaceHere': (v) =>
    v?.name
      ? `L'area di lavoro ${v.name} si trova in questo worktree, quindi rimuoverlo richiederebbe anche l'area di lavoro. Rimuovere prima l'area di lavoro.`
      : "Un'area di lavoro registrata si trova in questo worktree, quindi rimuoverla richiederebbe anche l'area di lavoro. Rimuovere prima l'area di lavoro.",
  'gitWorktrees.blockedSubmodules':
    "Un sottomodulo di questo worktree mantiene un proprio repository e la rimozione dell'worktree elimina anche quel repository.",
  'gitWorktrees.blockedSubmodulesUnknown':
    "Non è stato possibile verificare se un sottomodulo di questo worktree mantenga un proprio repository. Se lo fa, rimuovendo l'worktree si elimina anche quello.",
  'gitWorktrees.refreshFailed':
    "Impossibile aggiornare l'elenco, pertanto potrebbe non essere aggiornato.",
  'gitWorktrees.removeAnyway': 'Rimuovi comunque',
  'gitWorktrees.removeFailed': "Impossibile rimuovere l'worktree",
  'gitWorktrees.keptDirectory': (v) =>
    `Git non tiene più traccia di ${v?.['name'] ?? ''}, ma la sua directory è ancora su disco.`,
  'gitWorktrees.refusedElsewhere': (v) =>
    v?.reason
      ? `La rimozione di ${v?.['name'] ?? ''} è stata rifiutata mentre cercavi altrove: ${v.reason}`
      : `La rimozione di ${v?.['name'] ?? ''} è stata rifiutata mentre stavi cercando altrove.`,
  'githubPrs.title': 'Tirare le richieste',
  'githubPrs.subtitle': (v) => `${v?.count ?? 0} aperto`,
  'githubPrs.loading': 'Caricamento delle richieste pull…',
  'githubPrs.empty': 'Nessuna richiesta pull aperta',
  'githubPrs.unavailable': 'Questo area di lavoro non è un repository git',
  'githubPrs.error': 'Impossibile caricare le richieste pull',
  'githubPrs.cliUnavailable':
    "La CLI GitHub (gh) non è installata sull'host del daemon.\nInstallalo ed esegui `gh auth login`, quindi riprova.",
  'githubPrs.reviewApproved': 'Approvato',
  'githubPrs.reviewChanges': 'Modifiche richieste',
  'githubPrs.reviewRequired': 'Revisione richiesta',
  'githubPrs.checksPassing': 'Controlli superati',
  'githubPrs.checksFailing': 'Controlli falliti',
  'githubPrs.checksPending': 'Controlli in sospeso',
  'githubPrs.open': (v) =>
    `Aprire la richiesta pull #${v?.number ?? ''} su GitHub`,
  'sessionsOverview.bindPr': 'Lega PR',
  'sessionsOverview.bindPrPlaceholder': 'Numero PR o URL',
  'sessionsOverview.bindPrSubmit': 'Legamento',
  'sessionsOverview.bindPrInvalid':
    'Inserisci un numero PR o un URL PR completo.',
  'sessionsOverview.bindPrNotInList': (v) =>
    `PR #${v?.number ?? ''} non è nell'elenco PR aperto. Incolla invece l'URL completo.`,
  'sessionsOverview.bindPrListFailed':
    "Impossibile caricare l'elenco PR. Incolla invece l'URL completo del PR.",
  'sessionsOverview.bindPrFailed': 'Associazione PR non riuscita',
  'sessionsOverview.bindPrUnavailable':
    "Questo area di lavoro non è un repository git, quindi i numeri PR non possono essere cercati. Incolla invece l'URL completo del PR.",
  'workspace.paneLabel': (v) => `Area di lavoro: ${v?.['name'] ?? ''}`,
  'about.auth': 'Aut',
  'about.baseUrl': 'URL di base',
  'about.fastModel': 'Modello veloce',
  'about.memoryUsage': 'Utilizzo della memoria',
  'about.model': 'Modello',
  'about.noProxy': 'nessuna procura',
  'about.noSandbox': 'nessuna sandbox',
  'about.platform': 'sistema operativo',
  'about.proxy': 'Procura',
  'about.runtime': 'Durata',
  'about.sandbox': 'Sabbiera',
  'about.sessionId': 'Identificativo della sessione',
  'about.title': 'Stato',
  'agent.back': 'Indietro',
  'agent.builtInBadge': '(integrato)',
  'agent.action.delete': 'Elimina agente',
  'agent.action.edit': 'Modifica agente',
  'agent.action.view': 'Visualizza agente',
  'agent.chooseAction': (v) => `Scegli l'azione per ${v?.['name'] ?? ''}`,
  'agent.chooseActionTitle': 'Scegli Azione',
  'agent.colorLabel': 'Colore: ',
  'agent.colorUpdated': (v) => `Colore aggiornato per ${v?.['name'] ?? ''}`,
  'agent.create': 'Crea un nuovo agente secondario',
  'agent.create.button': 'Creare',
  'agent.create.confirm': 'Conferma e salva',
  'agent.create.desc': 'Crea un nuovo agente secondario',
  'agent.create.descPlaceholder': 'Cosa fa questo agente?',
  'agent.create.describeAgent': 'Descrivere i requisiti',
  'agent.create.description': 'Descrizione',
  'agent.create.editAgain': 'Modifica',
  'agent.create.enterDescription': 'Inserisci la descrizione',
  'agent.create.enterName': 'Inserisci il nome del subagente',
  'agent.create.enterPrompt': 'Immettere il prompt di sistema',
  'agent.create.generateFailed': (v) =>
    `Impossibile generare l'agente secondario: ${v?.error ?? 'Errore sconosciuto'}`,
  'agent.create.generate': 'Generare',
  'agent.create.generatedDescription': 'Descrizione',
  'agent.create.generatedSystemPrompt': 'Richiesta di sistema',
  'agent.create.generatingConfig':
    'Generazione della configurazione del subagente in corso...',
  'agent.create.generatingPrompt': 'Generazione...',
  'agent.create.loading': 'Creazione...',
  'agent.create.location': 'Scegli la posizione',
  'agent.create.method': 'Scegli il metodo di generazione',
  'agent.create.method.manual': 'Creazione manuale',
  'agent.create.method.qwen': 'Genera con Qwen Code',
  'agent.create.method.qwen.recommended': 'Genera con Qwen Code (consigliato)',
  'agent.create.method.qwen.desc':
    'LLM genera la descrizione e il prompt di sistema',
  'agent.create.name': 'Nome',
  'agent.create.namePlaceholder': 'il mio agente',
  'agent.create.nameHelp':
    'Inserisci un nome chiaro e univoco per questo agente secondario.',
  'agent.create.project': 'Progetto',
  'agent.create.project.cli': 'Area di lavoro',
  'agent.create.project.desc':
    'Crea un agente secondario a livello di progetto',
  'agent.create.prompt': 'Richiesta di sistema',
  'agent.create.promptPlaceholder': 'Sei un agente specializzato che...',
  'agent.create.promptPlaceholder.cli':
    'ad esempio, sei un revisore di codice esperto...',
  'agent.create.promptHelp':
    'Scrivi il prompt di sistema che definisce il comportamento di questo agente secondario. Sii esaustivo per ottenere i migliori risultati.',
  'agent.create.preview': 'Anteprima',
  'agent.create.qwenHint':
    'Spiegare le responsabilità, gli scenari di utilizzo e i vincoli importanti, quindi generare ciascun campo separatamente.',
  'agent.create.qwenPlaceholder':
    '> ad esempio, un revisore di codice esperto che esamina il codice in base alle migliori pratiche...',
  'agent.create.regenerate': 'Rigenera bozza',
  'agent.create.required':
    'Nome, descrizione e prompt di sistema sono obbligatori.',
  'agent.create.tools': 'Strumenti consentiti',
  'agent.create.toolsHelp':
    'Inserisci i nomi degli strumenti canonici separati da virgole o righe. Gli strumenti MCP utilizzano mcp__server__tool; lasciare vuoto per ereditare tutti gli strumenti.',
  'agent.create.disallowedTools': 'Strumenti non consentiti',
  'agent.create.model': 'Modello',
  'agent.create.approvalMode': 'Modalità di approvazione',
  'agent.create.maxTurns': 'Giri di esecuzione massimi',
  'agent.create.maxTurnsHelp':
    "Limita i cicli di ragionamento del modello per una singola attività. L'esecuzione si ferma al limite; lasciare vuoto per nessun limite specifico dell'agente.",
  'agent.create.maxTurnsInvalid':
    'Il numero massimo di turni di esecuzione deve essere un numero intero positivo.',
  'agent.create.mcpServers': 'Server MCP',
  'agent.create.mcpServers.empty': 'Nessun server MCP disponibile.',
  'agent.create.mcpServers.select': 'Seleziona un server MCP',
  'agent.create.mcpServers.noneSelected': 'Nessun server MCP selezionato.',
  'agent.create.modelGenerate': 'Genera con modello',
  'agent.create.modelGenerate.description':
    'Descrivi ciò di cui hai bisogno, quindi genera e rivedi la descrizione e la richiesta di sistema separatamente.',
  'agent.create.color': 'Colore',
  'agent.create.jsonObjectHelp': 'Inserisci un oggetto JSON o lascia vuoto.',
  'agent.create.save': 'Salva Agente',
  'agent.create.scope': 'Categoria',
  'agent.create.manualDescHelp':
    'Descrivi quando e come utilizzare questo agente secondario.',
  'agent.create.manualDescPlaceholder':
    'ad esempio, esamina il codice per le migliori pratiche e potenziali bug.',
  'agent.create.tools.builtin': 'Strumenti integrati',
  'agent.create.tools.empty': 'Non sono disponibili strumenti.',
  'agent.create.tools.mcp': 'Strumenti MCP',
  'agent.create.tools.type': 'Tipo di strumento',
  'agent.create.tools.selectServer': 'Seleziona un server MCP',
  'agent.create.tools.selectTool': 'Seleziona uno strumento',
  'agent.create.tools.noneSelected': 'Nessuno strumento selezionato.',
  'agent.create.tools.initializing':
    'Inizializzazione dei cataloghi degli strumenti in corso...',
  'agent.create.tools.preheatFailed':
    'Il preriscaldamento ACP non è stato completato.',
  'agent.create.tools.loadFailed':
    'Impossibile caricare gli strumenti integrati.',
  'agent.create.removeSelection': (v) => `Rimuovere ${v?.['name'] ?? ''}`,
  'agent.create.toolsSelectHelp':
    'Seleziona gli strumenti che questo agente secondario può utilizzare. Lascia tutto deselezionato per ereditare tutti gli strumenti.',
  'agent.create.toolsSelection': 'Seleziona Strumenti',
  'agent.create.tools.all': 'Tutti gli strumenti',
  'agent.create.tools.allDefault':
    'Tutti gli strumenti (impostazione predefinita)',
  'agent.create.tools.allInfo':
    'Tutti gli strumenti selezionati, inclusi gli strumenti MCP',
  'agent.create.tools.allInfoFallback':
    'Tutti gli strumenti selezionati, inclusi gli strumenti MCP',
  'agent.create.tools.editLabel': '• Strumenti di modifica:',
  'agent.create.tools.executionLabel': '• Strumenti di esecuzione:',
  'agent.create.tools.none': '(nessuno)',
  'agent.create.tools.readEdit': 'Strumenti di lettura e modifica',
  'agent.create.tools.readEditExecute':
    'Strumenti di lettura, modifica ed esecuzione',
  'agent.create.tools.readOnlyLabel': '• Strumenti di sola lettura:',
  'agent.create.tools.readOnly': 'Strumenti di sola lettura',
  'agent.create.tools.selected': 'Strumenti selezionati:',
  'agent.create.user': 'Utente',
  'agent.create.user.cli': 'Globale',
  'agent.create.user.desc': 'Crea un agente secondario a livello utente',
  'agent.create.useGenerated': 'Usa questa bozza',
  'agent.approval.inherit': 'Predefinito',
  'agent.approval.default': 'Approvazione predefinita',
  'agent.approval.plan': 'Solo pianificare',
  'agent.approval.auto-edit': 'Approva automaticamente le modifiche',
  'agent.approval.yolo': 'Approva automaticamente tutte le azioni',
  'agent.approval.bubble': 'Approvazione della bolla',
  'agent.approval.desc.inherit':
    'Utilizza le regole di approvazione predefinite del subagente.',
  'agent.approval.desc.bubble':
    'Inoltra le richieste di approvazione dello strumento alla sessione principale.',
  'agent.createFirstHint':
    'Utilizza "/agents create" per creare il tuo primo subagente.',
  'agent.created': (v) => `Creato ${v?.['name'] ?? ''}`,
  'agent.edit.save': 'Salva modifiche',
  'agent.updated': (v) => `${v?.['name'] ?? ''} aggiornato`,
  'agent.turnsBadge': (v) => `${v?.count ?? 0} gira`,
  'agent.delete': 'Elimina',
  'agent.delete.confirm': (v) =>
    `Sei sicuro di voler eliminare "${v?.['name'] ?? ''}"?`,
  'agent.delete.loading': 'Eliminazione...',
  'agent.delete.no': 'No',
  'agent.delete.title': (v) => `Elimina ${v?.['name'] ?? ''}`,
  'agent.delete.yes': 'Sì, cancella',
  'agent.deleted': (v) => `${v?.['name'] ?? ''} eliminato`,
  'agent.edit': 'Modifica',
  'agent.edit.color': 'Modifica colore',
  'agent.edit.tools': 'Strumenti di modifica',
  'agent.editColorTitle': (v) => `Modifica colore: ${v?.['name'] ?? ''}`,
  'agent.editTitle': (v) => `Modifica ${v?.['name'] ?? ''}`,
  'agent.empty': 'Nessun agente secondario trovato.',
  'agent.noMatches': 'Nessun agente secondario corrispondente trovato.',
  'agent.footer.back': 'Esc per tornare indietro',
  'agent.footer.cliBack':
    'Invio per selezionare, ↑↓ per navigare, Esc per tornare indietro',
  'agent.footer.cliSelect':
    'Invio per selezionare, ↑↓ per navigare, Esc per chiudere',
  'agent.footer.close': 'Esc per chiudere',
  'agent.footer.deleteConfirm': 'Invio per confermare, Esc per annullare',
  'agent.footer.enterNext':
    'Premi Invio per continuare, Esc per tornare indietro',
  'agent.footer.generating': 'Esc per annullare',
  'agent.footer.createLocation':
    'Premi Invio per continuare, ↑↓ per navigare, Esc per annullare',
  'agent.footer.createContinue':
    'Premi Invio per continuare, ↑↓ per navigare, Esc per tornare indietro',
  'agent.footer.final':
    'Premi Invio per salvare, e per salvare e modificare, Esc per tornare indietro',
  'agent.footer.nav': '↑↓ naviga · Invio seleziona · Esc indietro',
  'agent.footer.navBack': '↑↓ naviga · Invio seleziona · Esc indietro',
  'agent.footer.navSelect': '↑↓ naviga · Invio seleziona · Esc chiudi',
  'agent.footer.viewerBack': 'Esc per tornare indietro',
  'agent.filePathLabel': 'Percorso file: ',
  'agent.label': 'Agente',
  'agent.location': 'Posizione',
  'agent.level.builtin': 'Integrato',
  'agent.level.extension': 'Estensione',
  'agent.level.project': 'Progetto',
  'agent.level.user': 'Utente',
  'agent.level.filter': 'Filtra per livello agente',
  'agent.manage': 'Gestisci',
  'agent.manage.desc': 'Gestisci gli agenti secondari esistenti',
  'agent.modelLabel': 'Modello: ',
  'agent.overriddenBadge': "(sostituito dall'agente a livello di progetto)",
  'agent.readonly': 'Questo agente è di sola lettura.',
  'agent.select': 'Seleziona un agente.',
  'agent.selectAction': "Seleziona un'azione",
  'agent.descriptionLabel': 'Descrizione:',
  'agent.systemPromptLabel': 'Richiesta di sistema:',
  'agent.level.label': 'Livello',
  'agent.step': (v) => `Passo ${v?.n ?? ''}`,
  'agent.tools': 'Strumenti',
  'agent.toolsLabel': 'Utensili: ',
  'agent.detail.overview': 'Informazioni di base',
  'agent.detail.tools': 'Strumenti',
  'agent.detail.mcp': 'MCP',
  'agent.detail.hooks': 'Hook',
  'agent.detail.systemPrompt': 'Richiesta di sistema',
  'agent.toolsUpdated': (v) => `Strumenti aggiornati per ${v?.['name'] ?? ''}`,
  'agent.usingCount': (v) => `Utilizzo: agenti ${v?.count ?? 0}`,
  'agent.view': 'Visualizzazione',
  'agents.closed': 'Pannello agenti chiuso.',
  'agents.title': 'Agenti',
  'subagent.result': 'Risultato',
  'subagent.tools': (v) => `Strumenti (${v?.count ?? 0})`,
  'subagent.toolsCount': (v) => `Strumenti ${v?.count ?? 0}`,
  'subagent.toggleStream': "Attiva/disattiva i dettagli del flusso dell'agente",
  'subagent.creating': 'Creazione…',
  'subagent.pending': 'in attesa di',
  'subagent.running': 'esecuzione',
  'subagent.background': 'compito in background',
  'subagent.completed': 'completato',
  'subagent.failed': 'fallito',
  'subagent.cancelled': 'annullato',
  'subagent.paused': 'in pausa',
  'subagent.detailsLoading': 'Caricamento dettagli agente…',
  'subagent.detailsLoadFailed': "Impossibile caricare i dettagli dell'agente.",
  'agentType.general-purpose': 'Uso generale',
  'agentType.explore': 'Esplorare',
  'agentType.statusline-setup': 'Configurazione della riga di stato',
  'agentType.review-agent': 'Agente di revisione',
  'agentType.test-engineer': 'Ingegnere di prova',
  'agentType.fork': 'Forchetta',
  'timeline.parallelAgents': 'Agenti paralleli',
  'timeline.thinking': 'Ragionamento',
  'timeline.assistantUpdate': "Aggiornamento dell'assistente",
  'timeline.toolCalls': (v) =>
    itPlural(v?.count, 'chiamata a strumento', 'chiamate a strumenti'),
  'timeline.planUpdate': 'Aggiornamento del piano',
  'timeline.statusUpdate': 'Aggiornamento dello stato',
  'timeline.userTurn': "Turno dell'utente",
  'timeline.planDetail': 'aggiornamento del piano',
  'timeline.parallelAgentsDetail': (v) =>
    itPlural(v?.count, 'agente parallelo', 'agenti paralleli'),
  'timeline.noActivity': 'Nessuna attività',
  'timeline.sessionTimeline': 'Cronologia della sessione',
  'timeline.outline': 'Schema di conversazione',
  'turn.failedCalls': (v) =>
    itPlural(v?.count, 'chiamata non riuscita', 'chiamate non riuscite'),
  'timeline.turnPrefix': (v) => `Ruota ${v?.index ?? 0}`,
  'timeline.chapter': 'Capitolo conversazione',
  'timeline.chapterTurns': (v) => itPlural(v?.count, 'turno', 'turni'),
  'timeline.currentTurn': 'Turno attuale',
  'timeline.kind.thought': 'pensiero',
  'timeline.kind.commentary': "aggiornamento dell'assistente",
  'timeline.kind.tool': 'chiamate dello strumento',
  'timeline.kind.agents': 'agenti paralleli',
  'timeline.kind.plan': 'aggiornamento del piano',
  'timeline.kind.status': 'aggiornamento dello stato',
  'timeline.kind.none': 'turno',
  'common.copy': 'Copia',
  'common.download': 'Scarica',
  'common.downloading': 'Download in corso...',
  'common.downloadFailed': (v) => `Download non riuscito: ${v?.message ?? ''}`,
  'common.open': 'Apri',
  'common.openFailed': (v) =>
    `Impossibile aprire il collegamento: ${v?.message ?? ''}`,
  'excel.worksheet': 'Foglio di lavoro',
  'excel.row': 'Riga',
  'excel.truncated': (v) =>
    `Anteprima limitata a celle ${v?.cells} per foglio di lavoro. Scarica l'originale per tutti i contenuti.`,
  'excel.previousWorksheets': 'Fogli di lavoro precedenti',
  'excel.nextWorksheets': 'Prossimi fogli di lavoro',
  'excel.empty': 'Questo foglio di lavoro è vuoto.',
  'excel.notCalculated': 'Non calcolato',
  'excel.tooLarge':
    "L'anteprima Excel supporta file fino a 10 MiB. Scarica l'originale per aprirlo.",
  'excel.invalid':
    "Impossibile visualizzare l'anteprima di questa cartella di lavoro. Potrebbe essere danneggiato, protetto da password, troppo complesso o non supportato da questo browser. Puoi scaricare l'originale.",
  'excel.timeout':
    "L'anteprima di questa cartella di lavoro ha richiesto troppo tempo. Scarica l'originale per aprirlo.",
  'docx.tooLarge':
    "L'anteprima DOCX supporta file fino a 10 MiB. Scarica l'originale per aprirlo.",
  'docx.invalid':
    "Impossibile visualizzare l'anteprima di questo documento DOCX. Puoi scaricare l'originale.",
  'docx.timeout':
    "L'anteprima di questo documento ha richiesto troppo tempo. Scarica l'originale o riprova.",
  'artifact.openLink': 'Apri collegamento',
  'artifact.longDocument':
    'Il file è grande. La sorgente viene visualizzata per impostazione predefinita.',
  'artifact.renderFullPreview': "Visualizza l'anteprima completa",
  'artifact.registrationFailed': (v) =>
    `Impossibile aggiungere l'artefatto esportato: ${v?.message ?? ''}`,
  'artifact.previewFailed': (v) =>
    `Impossibile caricare l'anteprima: ${v?.message ?? ''}`,
  'artifact.showSource': 'Mostra fonte',
  'artifact.detailTitle': 'Artefatto',
  'artifact.automationSnapshot': "Istantanea dell'automazione",
  'artifact.field.type': 'Tipo',
  'artifact.field.storage': 'Magazzinaggio',
  'artifact.field.status': 'Stato',
  'artifact.field.source': 'Fonte',
  'artifact.field.size': 'Misurare',
  'artifact.field.created': 'Creato',
  'artifact.field.updated': 'Aggiornato',
  'artifact.field.tool': 'Strumento',
  'artifact.field.toolCall': 'Chiamata allo strumento',
  'artifact.field.turn': 'Giro',
  'artifact.field.revision': 'Revisione',
  'artifact.field.content': 'Contenuto',
  'artifact.descriptionSection': 'Descrizione',
  'artifact.detailsSection': 'Dettagli',
  'artifact.locationSection': 'Posizione',
  'artifact.automationId': "Identificativo dell'automazione",
  'artifact.schedule': 'Programma',
  'artifact.timezone': 'Fuso orario',
  'artifact.nextRun': 'Prossima esecuzione',
  'artifact.loading': 'Caricamento artefatto...',
  'artifact.notFound': 'Artefatto non trovato.',
  'artifact.loadingImage': 'Caricamento immagine...',
  'artifact.noFileChanges': 'Nessuna modifica al file da rivedere.',
  'artifact.noDiff': 'Nessun differenziale disponibile.',
  'artifact.diffUnavailable': (v) => `Diff non disponibile: ${v?.error ?? ''}`,
  'artifact.directoryUnsupported':
    'Le directory non possono essere aperte come artefatti.',
  'artifact.badge': 'artefatto',
  'artifact.closeTab': (v) => `Chiudi ${v?.title ?? ''}`,
  'artifact.closeTabTitle': 'Chiudi',
  'artifact.downloadFile': (v) => `Scarica ${v?.['name'] ?? ''}`,
  'artifact.previewTitle': (v) => `Anteprima ${v?.path ?? ''}`,
  'artifact.value.kind.Audio': 'Audio',
  'artifact.value.kind.HTML': 'HTML',
  'artifact.value.kind.Markdown': 'Ribasso',
  'artifact.value.kind.PDF': 'PDF',
  'artifact.value.kind.Image': 'Immagine',
  'artifact.value.kind.Video': 'Video',
  'artifact.value.kind.Word': 'Word',
  'artifact.value.kind.Excel': 'Excel',
  'artifact.value.kind.PowerPoint': 'PowerPoint',
  'artifact.value.kind.CSV': 'CSV',
  'artifact.value.kind.Notebook': 'Taccuino',
  'artifact.value.kind.Document': 'Documento',
  'artifact.value.kind.image': 'immagine',
  'artifact.value.kind.video': 'video',
  'artifact.value.kind.audio': 'audio',
  'artifact.value.kind.file': 'file',
  'artifact.value.kind.link': 'collegamento',
  'artifact.value.kind.other': 'altro',
  'artifact.value.kind.artifact': 'artefatto',
  'artifact.value.storage.workspace': 'area di lavoro',
  'artifact.value.storage.external_url': 'URL_esterno',
  'artifact.value.storage.managed': 'gestito',
  'artifact.value.storage.published': 'pubblicato',
  'artifact.value.source.tool': 'strumento',
  'artifact.value.source.hook': 'hook',
  'artifact.value.source.client': 'client',
  'artifact.value.status.available': 'disponibile',
  'artifact.value.status.missing': 'mancante',
  'artifact.value.status.changed': 'cambiato',
  'diff.fileDiff': 'Diff. file',
  'common.na': 'N/A',
  'common.server': 'Server',
  'common.agent': 'Agente',
  'common.auto': 'auto',
  'common.runtime': 'Runtime',
  'common.failedToLoad': 'Impossibile caricare',
  'common.rightPanel': 'Pannello destro',
  'spinner.label': 'Caricamento',
  'auth.notSet': '(non impostato)',
  'auth.apiKeyPlaceholder': 'sk-...',
  'auth.modelsPlaceholder': 'modello-id-1, modello-id-2',
  'model.usingModel': (v) =>
    `Utilizzando il modello ${v?.isRuntime ? 'tempo di esecuzione ' : ''}: ${v?.modelId ?? ''}`,
  'mermaid.label': 'Mermaid',
  'mermaid.errorLabel': 'Mermaid (errore)',
  'user.uploadedImage': (v) => `Immagine caricata dall'utente ${v?.index ?? 1}`,
  'resume.failedToLoad': 'Impossibile caricare le sessioni',
  'toast.dismiss': 'Ignora notifica',
  'toast.dismissShort': 'Chiudi',
  'insight.ready': 'Rapporto informativo generato con successo!',
  'request.cancelled': 'Richiesta annullata.',
  'visionBridge.model': 'modello di visione',
  'visionBridge.skipped': (v) =>
    `Ponte visivo annullato.${v?.egressOccurred === 1 ? ` La tua immagine e il messaggio/contesto sono stati inviati a ${v?.target ?? ''}.` : ''}`,
  'visionBridge.failed': (v) =>
    v?.egressOccurred === 1
      ? `Vision bridge (${v?.modelName ?? ''}) non riuscito: la richiesta del modello di visione non è riuscita. L'immagine e il messaggio/contesto sono stati inviati a ${v?.target ?? ''}. L'immagine non è stata interpretata.`
      : `Vision Bridge (${v?.target ?? ''}) non riuscito: il Vision Bridge non può essere eseguito. L'immagine non è stata interpretata.`,
  'visionBridge.ok': (v) =>
    `Immagine/i ${v?.convertedCount ?? 0} convertita/e ${Number(v?.omittedCount ?? 0) > 0 ? ` (Immagini ${v?.omittedCount ?? 0} omesse)` : ''} in testo tramite ${v?.target ?? ''}.${v?.egressOccurred === 1 ? ' La tua immagine e il tuo messaggio/contesto sono stati inviati a quel modello.' : ''}`,
  'approval.goal.title': "Conferma l'obiettivo della sessione",
  'approval.goal.overview': 'Panoramica degli obiettivi',
  'approval.goal.full': 'Contenuto completo',
  'approval.goal.outcome': 'Risultato',
  'approval.goal.doneWhen': 'Criteri di completamento',
  'approval.goal.mustNot': 'Vincoli',
  'approval.goal.budget': 'Budget',
  'approval.goal.onBlock': 'Quando bloccato',
  'approval.goal.context': 'Contesto',
  'approval.goal.confirm': "Stabilisci l'obiettivo e continua",
  'approval.goal.reject': 'Non adesso',
  'approval.goal.hint':
    "L'impostazione di questo obiettivo continua l'esecuzione e controlla i progressi dopo ogni turno. I bloccanti verranno segnalati.",
  'approval.goal.pending': 'Invio…',
  'approval.goal.failed':
    'Impossibile inviare la tua scelta. Per favore riprova.',
  'approval.execQuestion': (v) =>
    `Consentire l'esecuzione di: '${v?.tool ?? ''}'?`,
  'approval.changeQuestion': 'Applicare questa modifica?',
  'approval.localOnly.hint':
    'Questo daemon accetta approvazioni solo sulla propria macchina, quindi una scelta fatta qui potrebbe essere rifiutata.',
  'approval.localOnly.refused':
    'Questo daemon accetta approvazioni solo sulla propria macchina. Approva questa richiesta lì; da qui puoi solo rifiutarlo.',
  'approval.launchAgentQuestion': 'Avviare questo agente?',
  'approval.explain': 'Spiegare',
  'approval.explanation': 'Spiegazione del comando',
  'approval.explaining': 'Spiegare…',
  'approval.explanationThinking': 'Ragionamento…',
  'approval.explanationFailed': 'La spiegazione non è riuscita',
  'approval.reExplain': 'Spiega ancora',
  'approval.option.allowOnce': 'Sì, consentilo una volta',
  'approval.option.approvalScopes': 'Opzioni di approvazione',
  'approval.option.allowOnceAndSwitchToDefault':
    'Consenti una volta e passa alla modalità predefinita',
  'approval.option.restorePrevious': 'Sì, ripristina la modalità precedente',
  'approval.option.rejectOnce': 'Rifiutare',
  'approval.option.allowAllEdits': 'Consenti tutte le modifiche',
  'approval.option.allowAlwaysProject': 'Consenti sempre in questo progetto',
  'approval.option.allowAlwaysUser': 'Consenti sempre questo utente',
  'approval.option.allowAlwaysServer': 'Consenti sempre questo server',
  'approval.option.allowAlwaysTool': 'Consenti sempre questo strumento',
  'assistant.branch': 'Nuova chat da qui',
  'assistant.copyContent': 'Copia contenuto',
  'hooks.title': 'Statistiche sui hook',
  'hooks.thisTurn': 'Questo turno · agente principale',
  'hooks.executions': 'Corre',
  'hooks.blocked': 'Bloccato',
  'hooks.unsuccessful': 'Non riuscito',
  'hooks.count': (v) => String(v?.count ?? 0),
  'hooks.duration': 'Tempo totale',
  'hooks.compactSummary': (v) =>
    `${v?.executions ?? 0} funziona · ${v?.blocked ?? 0} bloccato · ${v?.unsuccessful ?? 0} non riuscito · ${v?.duration ?? '—'}`,
  'hooks.partial':
    'Registrazioni parziali. I totali coprono solo le esecuzioni registrate.',
  'hooks.more': 'Altre azioni di risposta',
  'hooks.loading': 'Caricamento hook…',
  'hooks.loadFailed': 'Impossibile caricare i record di hook.',
  'hooks.retry': 'Riprova',
  'hooks.loadMore': 'Caricane altri 50',
  'hooks.type': 'Tipo di hook',
  'hooks.started': 'Iniziato',
  'hooks.ended': 'Finito',
  'hooks.exitCode': 'Codice di uscita',
  'hooks.dispatchDuration': 'Durata della spedizione',
  'hooks.dispatchHelp':
    'Inviato in background. Il risultato finale non viene raccolto.',
  'hooks.unknownHelp':
    'Il risultato del terminale non è stato registrato oppure la connessione è stata interrotta.',
  'hooks.status.running': 'In esecuzione',
  'hooks.status.unknown': 'Risultato non disponibile',
  'hooks.status.dispatched': 'Inviato in background',
  'hooks.status.success': 'Riuscito',
  'hooks.status.blocked': 'Bloccato',
  'hooks.status.error': 'Non riuscito',
  'hooks.status.timeout': 'Timeout',
  'hooks.status.cancelled': 'Annullato',
  'hooks.source.system': 'Sistema',
  'hooks.source.user': 'Utente',
  'hooks.source.project': 'Progetto',
  'hooks.source.extensions': 'Estensione',
  'hooks.source.session': 'Sessione',
  'hooks.source.unknown': 'Fonte sconosciuta',
  'hooks.coverage.recorded': 'Nessuna esecuzione di hook registrata.',
  'hooks.coverage.unrecorded':
    'Le esecuzioni dei hook non sono state registrate per questo turno.',
  'hooks.coverage.unsupported':
    'Le statistiche sui hook non sono supportate per questo runtime.',
  'hooks.coverage.partial':
    'Nei record conservati non sono disponibili esecuzioni.',
  'assistant.selectionCopy': 'Copia selezione',
  'assistant.copyPlainText': 'Copia testo normale',
  'assistant.copyMarkdown': 'Copia Markdown',
  'assistant.copyMarkdownSource': 'Copia la sorgente Markdown',
  'assistant.dissatisfied': 'Non soddisfatto',
  'assistant.satisfied': 'Soddisfatto',
  'agentMessage.status.failed': 'Non riuscito',
  'agentMessage.status.cancelled': 'Fermato',
  'agentMessage.status.offline': 'Esercizio offline',
  'agentMessage.tokens': (v) => `Token ${v?.count ?? 0}`,
  'agentMessage.steps': 'Passi',
  'agentMessage.noAction': (v) =>
    `${v?.['name'] ?? ''} non aveva niente a che fare`,
  'agentMessage.step.running': 'In esecuzione',
  'agentMessage.step.completed': 'Fatto',
  'agentMessage.step.failed': 'Non riuscito',
  'agentMessage.step.stopped': 'Fermato',
  'at.category.extensions': 'Estensioni',
  'at.category.extensions.description': 'Estensioni attive di riferimento',
  'at.category.files': 'File',
  'at.category.files.description': "File dell'area di lavoro di riferimento",
  'at.category.sessions': 'Sessioni',
  'at.category.sessions.description':
    "Fare riferimento alle sessioni precedenti dell'area di lavoro",
  'at.files.upload': 'Carica file',
  'at.files.upload.description': 'Carica un file in questa cartella',
  'composer.upload.pending': 'In attesa',
  'composer.upload.uploading': 'Caricamento in corso',
  'composer.upload.done': 'Caricato',
  'composer.upload.error': 'Non riuscito',
  'composer.upload.error.noDaemon': 'Nessuna connessione al daemon',
  'composer.upload.error.tooLarge': (v) =>
    `Il file supera il limite di caricamento ${v?.limit ?? ''}`,
  'composer.upload.error.tooManyFiles': (v) =>
    `${v?.count ?? 0} non sono stati aggiunti altri file (limite per batch)`,
  'composer.upload.cancel': 'Annulla caricamento',
  'composer.upload.dismiss': 'Chiudi',
  'composer.upload.renamed': 'Salvato con nome',
  'composer.upload.drop': 'Rilascia i file',
  'composer.removeTag': (v) => `Rimuovere ${v?.['name'] ?? ''}`,
  'composer.removeImage': "Rimuovi l'immagine",
  'composer.dropChoice.title': (v) =>
    Number(v?.count) === 1
      ? 'Aggiungi il file eliminato'
      : `Aggiungi file eliminati ${v?.count ?? 0}`,
  'composer.dropChoice.description':
    "Allega i file a questo messaggio affinché l'agente possa leggerli oppure caricali nell'area di lavoro e inserisci i riferimenti @.",
  'composer.dropChoice.cancel': 'Annulla',
  'composer.dropChoice.upload': "Carica nell'area di lavoro",
  'composer.dropChoice.reference': 'Allega al messaggio',
  'composer.dropChoice.moreFiles': (v) => `e ${v?.count ?? 0} altri file`,
  'composerAdd.trigger': 'Aggiungi al messaggio',
  'composerMobile.expand': 'Espandi editore',
  'composerMobile.tapOrHold': 'Digita o tieni premuto per parlare',
  'composerMobile.advancedMode': 'Passa alla modalità avanzata',
  'composerMobile.simpleMode': 'Passa alla modalità semplice',
  'composerMobile.hideKeyboard': 'Nascondi tastiera',
  'composerMobile.collapseComposer': 'Nascondi input',
  'composerMobile.expandComposer': 'Mostra input',
  'composerMobile.expandComposerWithDraft': 'Mostra input (bozza non inviata)',
  'composerMobile.expandComposerRunning': 'Mostra input (risposta in corso)',
  'composerMobile.expandComposerRunningWithDraft':
    'Mostra input (risposta in corso, bozza non inviata)',
  'composerMobile.done': 'Fatto',
  'composerMobile.photos': 'Foto',
  'composerMobile.camera': 'Scatta una foto',
  'composerMobile.files': 'Allega file',
  'composerMobile.commands': 'Tutti i comandi',
  'composerMobile.searchCommands': 'Comandi di ricerca',
  'composerMobile.history': 'Inserisci la cronologia',
  'composerMobile.acceptFollowup': 'Accetta suggerimento',
  'composerMobile.dismissFollowup': 'Ignora suggerimento',
  'composerMobile.caretUp': "Sposta il cursore verso l'alto",
  'composerMobile.caretDown': 'Sposta il cursore verso il basso',
  'composerMobile.caretRight': 'Sposta il cursore a destra',
  'composerMobile.insertSlash': 'Inserisci una barra',
  'composerMobile.insertAt': 'Inserisci @',
  'composerMobile.stop': 'Interrompi',
  'composerMobile.attachments': (v) =>
    `File/immagini allegati: ${v?.count ?? 0}`,
  'composerAdd.emptyState': 'Nessuna azione di aggiunta è disponibile qui',
  'composerAdd.noResults': 'Nessun risultato',
  'composerAdd.loadError': 'Impossibile caricare i risultati',
  'composerAdd.unavailable': 'Non disponibile',
  'composerAdd.file.label': 'Aggiungi file',
  'composerAdd.file.description': 'Allega o carica file',
  'composerAdd.file.attachDisabled':
    'Gli allegati ai messaggi non sono disponibili',
  'composerAdd.file.uploadDisabled':
    "Il caricamento dell'area di lavoro non è disponibile",
  'composerAdd.referenceFile.label': 'Fascicolo di riferimento',
  'composerAdd.referenceFile.description': 'File o cartelle di riferimento',
  'composerAdd.referenceFile.searchPlaceholder':
    "Cerca file dell'area di lavoro",
  'composerAdd.extensions.label': 'Estensioni',
  'composerAdd.extensions.description':
    'Estensioni abilitate per il riferimento',
  'composerAdd.extensions.empty': 'Nessuna estensione è abilitata',
  'composerAdd.mcp.label': 'MCP',
  'composerAdd.mcp.description': 'Fare riferimento a un server MCP',
  'composerAdd.mcp.empty': 'Nessun server MCP disponibile',
  'managed.mcp.catalog': (v) =>
    `Istantanea del catalogo: ${itPlural(v?.tools, 'strumento', 'strumenti')} (${v?.toolsState}); ${itPlural(v?.resources, 'risorsa', 'risorse')} (${v?.resourcesState}); ${itPlural(v?.prompts, 'prompt', 'prompt')} (${v?.promptsState})`,
  'managed.mcp.discovery.complete': 'completare',
  'managed.mcp.discovery.partial': 'parziale',
  'managed.mcp.discovery.failed': 'fallito',
  'managed.mcp.discovery.stale': 'stantio',
  'composerAdd.skills.label': 'Competenze',
  'composerAdd.skills.description': 'Utilizzare competenze specializzate',
  'composerAdd.plan.label': 'Modalità pianificazione',
  'composerAdd.plan.description': "Pianifica prima, corri dopo l'approvazione",
  'composerAdd.plan.busy': 'Modalità di commutazione',
  'composerAdd.btw.label': 'Fai una domanda a margine',
  'composerAdd.btw.description': "Mantieni l'attività principale in esecuzione",
  'composerAdd.btw.textOnly': 'Rimuovere prima gli allegati',
  'local.send': "Invia un messaggio a un'altra sessione",
  'send.noAttachments':
    '/send accetta solo testo; rimuovere prima gli allegati',
  'send.workspaceLocked':
    'Questa vista può solo inviare e aprire sessioni nel proprio area di lavoro.',
  'send.remoteSessionUnavailable': (v) =>
    `Questa sottosessione viene eseguita sul daemon collegato "${v?.['name'] ?? ''}". Connetti questo browser a quel daemon per aprirlo.`,
  'send.daemonUnavailable':
    "Per utilizzare /send --daemon, aggiorna Web Shell, l'SDK e il daemon di invio.",
  'send.missingMessage': 'Inserisci un messaggio per /send.',
  'send.missingValue': (v) => `${v?.option ?? ''} richiede un valore`,
  'send.duplicateOption': (v) => `${v?.option ?? ''} viene assegnato due volte`,
  'send.option.daemon': 'Collegamento al daemon (richiede --workspace)',
  'send.option.workspace': 'Area di lavoro di destinazione',
  'send.option.sessionId': 'Sessione a cui inviare (predefinita: una nuova)',
  'at.category.mcpResources': 'Risorse MCP',
  'at.category.mcpResources.description':
    'Riferimento alle risorse del server MCP',
  'at.menu': 'Menù di riferimento',
  'at.previousTab': 'Scheda precedente',
  'at.nextTab': 'Scheda successiva',
  'common.back': 'Indietro',
  'common.all': 'Tutti',
  'common.add': 'aggiungere',
  'common.cancel': 'cancellare',
  'common.close': 'vicino',
  'common.done': 'Fatto',
  'common.fullscreen': 'A schermo intero',
  'common.exitFullscreen': 'Esci dallo schermo intero',
  'common.continue': 'continuare',
  'common.current': 'attuale',
  'common.disabled': 'disabilitato',
  'common.enabled': 'abilitato',
  'common.enterSelect': 'Immettere per selezionare',
  'common.invalid': 'non valido',
  'common.loading': 'Caricamento…',
  'common.retry': 'Riprova',
  'session.recovery.interrupted_prompt':
    'La richiesta precedente è stata interrotta prima del completamento della risposta.',
  'session.recovery.interrupted_turn':
    "L'attività precedente è stata interrotta. Alcuni risultati dello strumento non sono stati salvati.",
  'session.recovery.degraded_history':
    "La cronologia delle conversazioni è incompleta. Non è possibile continuare l'attività interrotta.",
  'session.recovery.continue': "Continua l'esecuzione",
  'session.recovery.switchRetry': 'Cambia modello e riprova',
  'session.recovery.switchContinue': 'Cambia modello e continua',
  'session.recovery.switchConfirm': (v) =>
    `Passare a ${v?.model} solo per questa sessione? Le azioni possono ripetersi.`,
  'session.recovery.confirmContinue': 'Conferma e continua',
  'session.recovery.continuing': 'Continuando...',
  'session.recovery.failed': 'Impossibile continuare la conversazione.',
  'session.recovery.unknownCancellation':
    'Questa sessione precedente è stata annullata, ma il motivo non è stato registrato. Conferma prima di continuare.',
  'session.recovery.confirmCancellation':
    'Questa turno potrebbe essere stata interrotta intenzionalmente. Vuoi continuarlo?',
  'restartRecovery.title': (v) =>
    `${itPlural(v?.count, 'attività interrotta', 'attività interrotte')} da un riavvio`,
  'restartRecovery.review': 'Revisione',
  'restartRecovery.hide': 'Nascondere',
  'restartRecovery.continue': 'Continua',
  'restartRecovery.continueAll': 'Continua tutto',
  'restartRecovery.confirmToolTurn': 'Conferma e continua',
  'restartRecovery.toolTurnHint':
    'Questa attività è stata interrotta durante una chiamata allo strumento. Continuando si chiude la chiamata non completata come non riuscita prima che il modello riprenda.',
  'restartRecovery.inFlight': 'Processo interrotto',
  'restartRecovery.daemonShutdown': 'Il daemon è stato riavviato',
  'restartRecovery.interrupted': 'Interrotto',
  'restartRecovery.cancellationNeedsConversation':
    'Apri la conversazione per confermare questa cancellazione.',
  'restartRecovery.notContinuable':
    'Questa attività non è più in attesa di ripristino.',
  'restartRecovery.failed': 'Impossibile continuare',
  'restartRecovery.batchStopped':
    'Nessuna risposta dal daemon. Le sessioni precedenti potrebbero già essere in esecuzione; controllarne lo stato prima di riprovare.',
  'restartRecovery.loadFailed': 'Impossibile leggere le attività interrotte',
  'restartRecovery.retry': 'Riprova',
  'restartRecovery.truncated':
    'Potrebbero essere disponibili più attività interrotte oltre il limite di scansione. Riprovare a eseguire nuovamente la scansione.',
  'restartRecovery.scanFailedWorkspaces': (v) =>
    `Impossibile eseguire la scansione: ${v?.workspaces ?? ''}`,
  'session.archived': 'Questa conversazione è archiviata',
  'session.archivedDescription':
    "Annulla l'archiviazione prima di aprire la conversazione.",
  'session.capabilitiesFailed':
    'Impossibile caricare le funzionalità del daemon. Riprova prima di aprire questa conversazione.',
  'session.contextConflict':
    "Un collegamento autonomo o di conversazione dal vivo non può includere una destinazione dell'area di lavoro.",
  'session.loadFailed': 'Impossibile caricare la conversazione',
  'session.splitAddFailed':
    'Non è stato possibile aggiungere alcune sessioni alla visualizzazione divisa. Per favore riprova.',
  'session.notFound': 'Conversazione non trovata',
  'session.notFoundDescription':
    'Questa conversazione autonoma non esiste più.',
  'session.resolving': 'Conversazione di apertura...',
  'session.standaloneUnavailable':
    'Le conversazioni autonome non sono disponibili',
  'session.standaloneUpgradeRequired':
    'Aggiorna il daemon per aprire conversazioni autonome.',
  'session.stillCreating':
    'La conversazione è ancora in fase di creazione. Prova a controllare di nuovo.',
  'session.recoveryPending':
    "La creazione potrebbe essere riuscita, ma non è stato possibile confermare il risultato. L'invio viene sospeso per evitare la creazione di una conversazione duplicata.",
  'session.recoveryChecking': "Verifica dell'ID conversazione riservata...",
  'session.recoveryStillCreating':
    'La conversazione è ancora in fase di creazione. Ricontrolla tra un attimo.',
  'session.recoveryAbsent':
    "Non esiste alcuna conversazione per l'ID riservato. Puoi iniziare esplicitamente una nuova conversazione.",
  'session.recoveryUnknown':
    "Il risultato della creazione è ancora sconosciuto. Controlla di nuovo prima di iniziare un'altra conversazione.",
  'session.recoveryArchived':
    "La conversazione recuperata viene archiviata. Annulla l'archiviazione prima di aprirlo.",
  'session.recoveryCheckFailed':
    'Impossibile controllare la creazione della conversazione',
  'session.recoveryBlocksAction':
    'Risolvi lo stato della conversazione autonoma in sospeso prima di continuare.',
  'session.checkStatus': 'Controlla lo stato',
  'session.retryCreation': 'Inizia una nuova conversazione',
  'session.writerBlocked':
    'Un altro processo Qwen o un blocco dello scrittore non risolto potrebbero bloccare questa conversazione. Chiuderlo in altri processi e riprovare. Se il problema persiste, controllare la diagnostica del daemon locale prima del ripristino.',
  'session.directoryRecreated':
    'La trascrizione è stata recuperata, ma i file della precedente directory privata non erano disponibili.',
  'session.directoryMissing':
    'Manca la directory di lavoro privata di questa conversazione. Ripararlo prima di inviare un altro messaggio.',
  'session.directoryCompromised':
    'Questa directory di lavoro privata non è sicura e non può essere riparata automaticamente. Esporta la trascrizione, quindi elimina la conversazione.',
  'session.repair': 'Directory di riparazione',
  'session.repairing': 'Riparazione...',
  'session.repairFailed': 'Impossibile riparare la directory di lavoro privata',
  'session.repairSucceeded': 'La directory di lavoro privata è stata riparata.',
  'session.unarchive': 'Ripristina dall’archivio',
  'session.unarchiveFailed':
    "Impossibile annullare l'archiviazione di questa conversazione.",
  'session.workspaceActionUnavailable':
    'Questa azione è disponibile solo nelle conversazioni di progetto.',
  'session.backendActionUnavailable':
    'Questa azione non è supportata dal backend della sessione corrente.',
  'common.save': 'salva',
  'common.navigate': '↑↓ per navigare',
  'common.next': 'Prossimo',
  'common.noResults': 'Nessun risultato',
  'common.previous': 'precedente',
  'common.expand': 'Espandi',
  'common.collapse': 'Comprimi',
  'common.refresh': 'Aggiorna',
  'common.search': 'Cerca',
  'common.valid': 'valido',
  'common.clients': (v) => `Client ${v?.count ?? 0}`,
  'agent.count': (v) => `Agenti ${v?.count ?? 0}`,
  'askUser.submit': 'Invia',
  'askUser.submitting': 'Invio...',
  'askUser.submitFailed': 'Impossibile inviare la risposta',
  'askUser.submitOptionUnavailable': "L'opzione di invio non è disponibile",
  'askUser.ignore': 'Ignorare',
  'askUser.askDetails': 'Chiedi dettagli',
  'askUser.askDetailsHint':
    "Apri un'attività secondaria che spieghi questa domanda prima di rispondere",
  'askUser.detailsPrompt': (v) =>
    `${v?.questions ?? ''}

La sessione principale attende che io risponda alle domande precedenti. Voglio capire i dettagli prima di rispondere. Leggere prima il codice e il contesto pertinenti. Basa ogni reclamo su ciò che verifichi e contrassegna qualsiasi cosa non verificata.

Scrivi la spiegazione come un file HTML autonomo (CSS in linea, senza risorse esterne). Requisito linguistico: scrivere l'intera pagina in italiano: ogni intestazione, frase del corpo, voce di elenco ed etichetta deve essere in italiano; non mescolare in un'altra lingua. Prendi in prestito le regole delle frasi in linguaggio controllato ASD-STE100: un'idea per frase, voce attiva, frasi brevi (circa 20 parole al massimo), un termine per concetto, condizioni prima delle azioni, elenchi di tre o più elementi, nessuna metafora o esclamazione. Mantieni il codice, i comandi, i percorsi e le chiavi di configurazione alla lettera. Copri il contesto di ogni domanda, il significato di ogni opzione, le differenze, l'impatto e i rischi e una raccomandazione con le motivazioni. Non rispondere alle domande per me e non modificare la sessione principale. Salva il file sotto .qwen/tmp/ (ad esempio .qwen/tmp/ask-details.html), quindi rispondi con il suo percorso e un riepilogo di una frase.`,
  'askUser.multiHint': 'scelta multipla',
  'askUser.recommended': 'Raccomandato',
  'askUser.progress': (v) => `Domande su ${v?.current ?? 0}/${v?.total ?? 0}`,
  'askUser.selectAnswer': 'Seleziona una risposta',
  'askUser.typePlaceholder': 'Scrivi qualcosa...',
  'chat.promptNotConfirmed': 'Richiesta non confermata',
  'chat.promptNotAdmitted': 'Richiesta non accettata',
  'chat.failedToSend': 'Impossibile inviare il messaggio',
  'chat.followupSuggestions': 'Potresti anche chiedere',
  'chat.approvalNotAccepted': "L'approvazione non è stata accettata",
  'chat.acknowledgeUnknown': 'Ho controllato la sessione',
  'chat.stopNotConfirmed': 'Richiesta di arresto non confermata',
  'askUser.shortcuts.previous': '← precedente',
  'askUser.shortcuts.optionsSingle': '↑↓ seleziona · Inserisci invia',
  'askUser.shortcuts.optionsNext': '↑↓ seleziona · Inserisci successivo',
  'askUser.shortcuts.optionsFinal': '↑↓ seleziona · Inserisci invia',
  'askUser.shortcuts.multiSingle':
    '↑↓ sposta · Seleziona/deseleziona spazio · Inserisci seleziona e invia',
  'askUser.shortcuts.multiNext':
    '↑↓ sposta · Spazio seleziona/deseleziona · Invio seleziona e successivo',
  'askUser.shortcuts.multiFinal':
    '↑↓ sposta · Seleziona/deseleziona spazio · Inserisci seleziona e invia',
  'askUser.shortcuts.customTrigger': '↑↓ seleziona · Accedi a modifica',
  'askUser.shortcuts.customTriggerMulti': '↑↓ sposta · Accedi a modifica',
  'askUser.shortcuts.inputEmpty':
    'Digita una risposta · Esc interrompi la modifica',
  'askUser.shortcuts.inputSingle':
    'Inserisci invia · Esc interrompi la modifica',
  'askUser.shortcuts.inputNext':
    'Invio successivo · Esc interrompe la modifica',
  'askUser.shortcuts.inputFinal':
    'Inserisci invia · Esc interrompi la modifica',
  'copy.failedFallback': 'Impossibile copiare negli appunti',
  'copy.inlineLatexMissing':
    "Nessuna espressione LaTeX in linea corrispondente trovata nell'ultimo output AI.",
  'copy.latexMissing':
    "Nessun blocco LaTeX corrispondente trovato nell'ultimo output AI.",
  'copy.noOutput': 'Nessun output nella cronologia',
  'copy.noText': "L'ultimo output AI non contiene testo da copiare.",
  'copy.codeMissing':
    "Nessun blocco di codice corrispondente trovato nell'ultimo output AI.",
  'copy.outputCopied': 'Ultimo output copiato negli appunti',
  'copy.toClipboard': (v) => `${v?.label ?? 'Selezione'} copiato negli appunti`,
  'code.copy': 'Copia',
  'code.copied': 'Copiato!',
  'echartsChart.noData': 'Nessun dato',
  'echartsChart.tableNotice': (v) => {
    const omittedRows = Number(v?.omittedRows ?? 0);
    const omittedColumns = Number(v?.omittedColumns ?? 0);
    if (omittedRows > 0 && omittedColumns > 0) {
      return `Visualizzazione di ${v?.visibleRows ?? 0} di righe ${v?.totalRows ?? 0} e ${v?.visibleColumns ?? 0} di colonne ${v?.totalColumns ?? 0}`;
    }
    if (omittedColumns > 0) {
      return `Mostra ${v?.visibleColumns ?? 0} delle colonne ${v?.totalColumns ?? 0}`;
    }
    return `Mostra ${v?.visibleRows ?? 0} delle righe ${v?.totalRows ?? 0}`;
  },
  'echartsChart.rendering': 'Grafico di rendering',
  'echartsChart.renderFailed': 'Rendering del grafico non riuscito.',
  'echartsChart.viewMode': 'Modalità di visualizzazione',
  'echartsChart.showChart': 'Mostra grafico',
  'echartsChart.showData': 'Mostra dati',
  'echartsChart.chart': 'Grafico',
  'echartsChart.data': 'Dati',
  'echartsChart.nodes': 'Nodi',
  'echartsChart.links': 'Collegamenti',
  'echartsChart.name': 'Nome',
  'echartsChart.category': 'Categoria',
  'echartsChart.id': 'ID',
  'echartsChart.source': 'Fonte',
  'echartsChart.target': 'Bersaglio',
  'echartsChart.value': 'Valore',
  'echartsChart.depth': 'Profondità',
  'echartsChart.path': 'Percorso',
  'echartsChart.idPath': "Percorso dell'ID",
  'echartsChart.subtreeTotal': 'Totale sottoalbero (derivato)',
  'markdownTable.blank': '(vuoto)',
  'markdownTable.column': (v) => `Colonna ${v?.index ?? ''}`,
  'markdownTable.rows': (v) => itPlural(v?.count, 'riga', 'righe'),
  'markdownTable.rowsFiltered': (v) =>
    `Righe ${v?.visible ?? 0}/${v?.total ?? 0}`,
  'markdownTable.hint':
    'Fai clic sulle intestazioni per ordinare, apri i filtri da ▾.',
  'markdownTable.filtersActive': (v) => itPlural(v?.count, 'filtro', 'filtri'),
  'markdownTable.selection.selected': 'Selezionato',
  'markdownTable.selection.nonEmpty': 'Non vuoto',
  'markdownTable.selection.numeric': 'Numerico',
  'markdownTable.selection.statistics': 'Statistiche di selezione numerica',
  'markdownTable.selection.sum': 'Somma',
  'markdownTable.selection.average': 'Media',
  'markdownTable.selection.min': 'minimo',
  'markdownTable.selection.max': 'Massimo',
  'markdownTable.copyTsv': 'Copia testo',
  'markdownTable.copyTsvHint':
    'Copia il testo da incollare nelle app per fogli di calcolo',
  'markdownTable.copyVisible': 'Copia',
  'markdownTable.copyMarkdown': 'Copia Markdown',
  'markdownTable.customColumns': 'Colonne personalizzate',
  'markdownTable.customColumns.tableSection': 'Colonne mostrate nella tabella',
  'markdownTable.customColumns.detailSection':
    'Campi visualizzati in righe espanse',
  'markdownTable.customColumns.toggleAllTable':
    'Attiva/disattiva tutte le colonne della tabella',
  'markdownTable.customColumns.toggleAllDetails':
    'Attiva/disattiva tutti i campi delle righe espanse',
  'markdownTable.customColumns.reset': 'Ripristina',
  'markdownTable.customColumns.noDetails':
    'Nessun campo di righe espanse selezionato.',
  'markdownTable.freezeFirstColumn': 'Blocca la prima colonna',
  'markdownTable.unfreezeFirstColumn': 'Sblocca la prima colonna',
  'markdownTable.densityLabel': 'Densità della tabella',
  'markdownTable.densityCurrent': (v) => `Densità ${v?.density ?? ''}`.trim(),
  'markdownTable.density': (v) => `Densità: ${v?.density ?? ''}`,
  'markdownTable.density.standard': 'Standard',
  'markdownTable.density.compact': 'Compatto',
  'markdownTable.density.comfortable': 'Comodo',
  'markdownTable.expandLongText': 'Espandi il testo',
  'markdownTable.collapseLongText': 'Comprimi testo',
  'markdownTable.emptyValue': '(vuoto)',
  'markdownTable.hideColumn': 'Nascondi colonna',
  'markdownTable.showHiddenColumns': (v) =>
    Number(v?.count) === 1
      ? 'Mostra 1 colonna nascosta'
      : `Mostra ${v?.count ?? 0} colonne nascoste`,
  'markdownTable.moveColumn': (v) => `Sposta ${v?.column ?? ''}`,
  'markdownTable.resizeColumn': (v) => `Ridimensiona ${v?.column ?? ''}`,
  'markdownTable.rowDetails': 'Dettagli',
  'markdownTable.rowDetailsAria': (v) =>
    `Visualizza i dettagli per la riga ${v?.index ?? ''}`,
  'markdownTable.closeRowDetailsAria': (v) =>
    `Nascondi i dettagli per la riga ${v?.index ?? ''}`,
  'markdownTable.detailsHeader': 'Dettagli della riga',
  'markdownTable.cellDialogTitle': 'Valore del campo corrente',
  'markdownTable.readability.cellDialogTitle': (v) =>
    v?.column
      ? `Valore del campo corrente · ${v.column}`
      : 'Valore del campo corrente',
  'markdownTable.copyCell': 'Copia',
  'markdownTable.close': 'Chiudi',
  'markdownTable.actions': 'Azioni',
  'markdownTable.sortByColumn': (v) => `Ordina per ${v?.column ?? ''}`,
  'markdownTable.sortByColumnAsc': (v) =>
    `Ordina per ${v?.column ?? ''}, crescente`,
  'markdownTable.sortByColumnDesc': (v) =>
    `Ordina per ${v?.column ?? ''}, discendente`,
  'markdownTable.filterColumn': (v) => `Filtro ${v?.column ?? ''}`,
  'markdownTable.empty': 'Questa tabella non contiene dati.',
  'markdownTable.emptyFiltered': 'Nessuna riga corrisponde ai filtri.',
  'markdownTable.sort.asc': 'Ordinamento crescente',
  'markdownTable.sort.desc': 'Ordina discendente',
  'markdownTable.sort.clear': 'Ordinamento chiaro',
  'markdownTable.filter.searchPlaceholder': 'Valori del filtro di ricerca',
  'markdownTable.filter.searchAria': (v) => `Cerca ${v?.column ?? ''}`,
  'markdownTable.filter.selectVisible': 'Seleziona i risultati attuali',
  'markdownTable.filter.optionLimit': (v) =>
    `Visualizzazione dei primi articoli ${v?.count ?? 0}. Cerca per restringere i risultati.`,
  'markdownTable.filter.noOptions': 'Nessuna corrispondenza',
  'markdownTable.filter.custom': 'Filtro personalizzato',
  'markdownTable.filter.numberAria': (v) =>
    `Filtro numerico per ${v?.column ?? ''}`,
  'markdownTable.filter.textAria': (v) => `Filtro testo per ${v?.column ?? ''}`,
  'markdownTable.filter.numberPlaceholder': 'Valore',
  'markdownTable.filter.toPlaceholder': 'A',
  'markdownTable.filter.textPlaceholder': 'Inserisci la condizione del filtro',
  'markdownTable.filter.reset': 'Ripristina',
  'markdownTable.filter.cancel': 'Annulla',
  'markdownTable.filter.confirm': 'Conferma',
  'markdownTable.filter.text.contains': 'Contiene',
  'markdownTable.filter.text.equals': 'Uguali',
  'markdownTable.filter.text.notEquals': 'Non è uguale',
  'markdownTable.filter.text.startsWith': 'Inizia con',
  'markdownTable.filter.text.endsWith': 'Termina con',
  'markdownTable.filter.number.gt': 'Maggiore di',
  'markdownTable.filter.number.gte': 'Maggiore o uguale a',
  'markdownTable.filter.number.lt': 'Meno di',
  'markdownTable.filter.number.lte': 'Minore o uguale a',
  'markdownTable.filter.number.between': 'Fra',
  'mermaid.rendering': 'Diagramma di rendering...',
  'mermaid.viewCode': '</>',
  'mermaid.viewDiagram': '⊞',
  'mermaid.zoomIn': '+',
  'mermaid.zoomOut': '−',
  'mermaid.zoomReset': '↺',
  'contextUsage.active': 'attivo',
  'contextUsage.autocompactBuffer': 'Buffer autocompattatore',
  'contextUsage.bodyLoaded': 'corpo carico',
  'contextUsage.builtinTools': 'Strumenti integrati',
  'contextUsage.contextWindow': 'Finestra di contesto',
  'contextUsage.detailHint':
    'Esegui i dettagli /context per la suddivisione per articolo.',
  'contextUsage.estimatedOverhead': 'Spese generali di base stimate',
  'contextUsage.estimatedUsage': 'Utilizzo stimato, inclusa la conversazione',
  'contextUsage.usageEstimatedWithConversation':
    'Nessun utilizzo del provider ancora. Le stime seguenti includono la conversazione.',
  'contextUsage.estimatedUntilProviderUsage':
    "L'utilizzo del token viene stimato fino al ricevimento dell'utilizzo del provider.",
  'contextUsage.free': 'Gratuito',
  'contextUsage.instructionFiles': 'File di istruzioni',
  'contextUsage.autoMemory': 'Memoria automatica',
  'contextUsage.memoryFiles': 'File di memoria',
  'contextUsage.messages': 'Messaggi',
  'contextUsage.startupContext': 'Contesto di avvio',
  'contextUsage.unattributed': 'Non attribuito',
  'contextUsage.cachedPrefix': 'Prefisso memorizzato nella cache',
  'contextUsage.mcpTools': 'Strumenti MCP',
  'contextUsage.model': 'Modello',
  'contextUsage.noSession':
    "Nessuna sessione attiva ancora. Invia il tuo primo messaggio prima di visualizzare l'utilizzo del contesto.",
  'contextUsage.usageUnavailable':
    "L'utilizzo del contesto corrente non è disponibile. Le stime riportate di seguito coprono solo le spese generali di base, esclusi i messaggi di conversazione.",
  'contextUsage.overLimit':
    'Il contesto supera il limite! Utilizzare /compress o /clear per ridurre.',
  'contextUsage.skills': 'Competenze',
  'contextUsage.systemPrompt': 'Richiesta di sistema',
  'contextUsage.title': 'Utilizzo del contesto',
  'contextUsage.sampledAt': (v) => `Leggi su ${v?.time}`,
  'contextUsage.samples': (v) => `Ultime letture ${v?.count}`,
  'contextUsage.beforeCompression': "Fino all'autocompressione",
  'contextUsage.composition': 'Ripartizione stimata',
  'contextUsage.ofUsed': '% di token utilizzati',
  'contextUsage.tokens': 'token',
  'contextUsage.used': 'Usato',
  'contextUsage.accessibleUsage': (v) =>
    `${v?.used} dei token ${v?.total} utilizzati`,
  'contextUsage.viewDetails': 'Mostra dettagli',
  'contextUsage.viewInConversation':
    'Fare clic per visualizzare la suddivisione della conversazione.',
  'daemon.title': 'Stato del daemon',
  'daemon.connection.title': 'Connessioni',
  'daemon.connection.target': 'Obiettivo attuale',
  'daemon.connection.state': 'Stato della connessione',
  'daemon.connection.address': 'Indirizzo del daemon',
  'daemon.connection.token': 'Gettone al portatore (facoltativo)',
  'daemon.connection.connect': 'Connetti',
  'daemon.connection.add': 'Aggiungi connessione',
  'daemon.connection.saved': 'Computer connessi',
  'daemon.connection.forget': (v) => `Dimentica ${v?.address}`,
  'workspaceHost.local': 'Locale',
  'workspaceHost.remote': 'Remoto',
  'workspaceHost.openHost': (v) => `Apri ${v?.host ?? ''}`,
  'workspaceHost.statusOffline': 'non in linea',
  'workspaceHost.statusUnauthorized': 'non autorizzato',
  'workspaceHost.focused': 'collegato',
  'workspaceHost.focusedHint':
    'Questa pagina è connessa a questo daemon: la chat viene eseguita contro di esso.',
  'workspaceHost.offlineHint':
    'Impossibile raggiungere questo host; mostrando i suoi ultimi progetti conosciuti.',
  'workspaceHost.unauthorizedHint':
    'La credenziale salvata è stata rifiutata. Apri questo host per accedere di nuovo.',
  'daemon.connection.invalid': "Inserisci un'origine HTTP o HTTPS valida.",
  'daemon.connection.notReady':
    'Il daemon non ha accettato la connessione; la credenziale archiviata è stata lasciata invariata.',
  'daemon.connection.authFailed':
    'Il daemon ha rifiutato quel token; la credenziale archiviata è stata lasciata invariata.',
  'daemon.connection.unreachable':
    'Il browser non è riuscito a raggiungere il daemon. La causa potrebbe essere un errore di rete, certificato o multiorigine. Controlla la configurazione della connessione remota di seguito; il token salvato non è cambiato.',
  'daemon.connection.policyBlocked':
    "Il server o il proxy ha rifiutato la richiesta (HTTP 403). Controlla le sue regole di accesso, la politica dell'host e le origini delle pagine consentite.",
  'daemon.connection.mixedContent':
    'Questa pagina HTTPS non può connettersi a un daemon HTTP remoto. Utilizza un indirizzo HTTPS per il servizio remoto.',
  'daemon.connection.setup': 'Configurazione della connessione remota',
  'daemon.connection.pageOrigin': "L'origine di questa pagina",
  'daemon.connection.setupCommand':
    "Sul server, apri Impostazioni → Connessioni e attiva Consenti connessioni remote. Quindi inserisci qui l'indirizzo visualizzato e il token di connessione.",
  'daemon.connection.setupHttps':
    'Un indirizzo HTTPS richiede un certificato TLS attendibile o un proxy HTTPS. Utilizza HTTPS su reti non attendibili.',
  'daemon.connection.setupOrigins':
    "Per una pagina HTTPS o un nome host di pagina personalizzato, aggiungi l'origine della pagina mostrata sopra nelle impostazioni avanzate di connessione remota del server.",
  'daemon.connection.existingService':
    'Il passaggio ha effetto senza riavviare il server. Gli ascoltatori o i proxy esistenti configurati separatamente rimangono gestiti in modo indipendente.',
  'daemon.connection.reloadUnavailable':
    "L'archiviazione del browser non è disponibile, pertanto non è stato possibile applicare il nuovo token a questa connessione.",
  'daemon.connection.switchUnavailable':
    "L'archiviazione del browser non è disponibile, quindi non è stato possibile trasferire il token a quel daemon.",
  'daemon.connection.status.idle': 'Inattivo',
  'daemon.connection.status.connecting': 'Connessione',
  'daemon.connection.status.adding': 'Aggiunta',
  'daemon.connection.status.connected': 'Collegato',
  'daemon.connection.status.error': 'Errore',
  'daemon.details.loading': 'Caricamento diagnostica...',
  'daemon.details.failed': 'Impossibile caricare la diagnostica.',
  'daemon.refresh': 'Aggiorna',
  'daemon.loading': 'Caricamento stato del daemon...',
  'daemon.loadFailed': 'Impossibile caricare lo stato del daemon',
  'daemon.updatedAt': (v) => `${v?.time ?? ''} aggiornato`,
  'daemon.none': 'nessuno',
  'daemon.level.ok': 'OK',
  'daemon.level.warning': 'Avviso',
  'daemon.level.error': 'Errore',
  'daemon.level.unavailable': 'Non disponibile',
  'daemon.issues.title': 'Problemi',
  'daemon.overview.title': 'Daemon',
  'daemon.overview.version': 'Versione',
  'daemon.overview.pid': 'PID',
  'daemon.overview.mode': 'Modalità',
  'daemon.overview.uptime': 'Tempo di attività',
  'daemon.overview.workspace': 'Area di lavoro',
  'daemon.runtime.title': 'Durata',
  'daemon.runtime.activeSessions': 'Sessioni attive',
  'daemon.runtime.activePrompts': 'Prompt attivi',
  'daemon.runtime.idle': 'Inattivo per',
  'daemon.runtime.noActivity': 'nessuna attività ancora',
  'daemon.runtime.pendingPermissions': 'Autorizzazioni in sospeso',
  'daemon.runtime.permissionPolicy': 'Politica di autorizzazione',
  'daemon.runtime.channel': 'Canale ACP',
  'daemon.runtime.channelLive': 'vivere',
  'daemon.runtime.channelDown': 'giù',
  'daemon.runtime.startingUp': 'Il runtime sta iniziando...',
  'daemon.runtime.startFailed': 'Impossibile avviare il runtime',
  'daemon.runtime.channelWorker': 'Lavoratore del canale',
  'daemon.runtime.channelWorkerRestarts': 'Il lavoratore riparte',
  'daemon.runtime.memory': 'Memoria (RSS/heap)',
  'daemon.transport.title': 'Trasporto',
  'daemon.transport.restSse': 'REST SSE flussi',
  'daemon.transport.sseAdmission': 'Ammissione SSE (usato / limite)',
  'daemon.transport.acpDisabled': 'Trasporto ACP disabilitato',
  'daemon.transport.acpConnections': 'Connessioni ACP',
  'daemon.transport.acpStreams': 'Flussi ACP (sessione/SSE/WS)',
  'daemon.transport.pendingRequests': 'Richieste del cliente in sospeso',
  'daemon.transport.rateLimitRejected': 'Rifiuti con limite di velocità',
  'daemon.security.title': 'Sicurezza',
  'daemon.security.token': 'Gettone al portatore',
  'daemon.security.requireAuth': 'Richiedi autenticazione',
  'daemon.security.loopback': 'Legame di loopback',
  'daemon.security.allowOrigin': 'Origini consentite',
  'daemon.security.shell': 'Comandi della shell di sessione',
  'daemon.security.configured': 'configurato',
  'daemon.security.notConfigured': 'non configurato',
  'daemon.limits.title': 'Limiti',
  'daemon.limits.unlimited': 'illimitato',
  'daemon.limits.maxSessions': 'Sessioni massime',
  'daemon.limits.maxPendingPrompts':
    'Numero massimo di richieste/sessioni in sospeso',
  'daemon.limits.maxConnections': 'Numero massimo di connessioni ascoltatori',
  'daemon.limits.eventRing': "Misura dell'anello dell'evento",
  'daemon.limits.promptDeadline': 'Scadenza immediata',
  'daemon.limits.sessionIdle': 'Timeout di inattività della sessione',
  'daemon.capabilities.title': 'Capacità',
  'daemon.capabilities.titleCount': (v) => `Funzionalità (${v?.count ?? 0})`,
  'daemon.full.sessions.title': 'Sessioni',
  'daemon.full.sessions.empty': 'Nessuna sessione attiva',
  'daemon.full.session.pendingPrompts': (v) =>
    `${v?.count ?? 0} richieste in sospeso`,
  'daemon.full.session.pendingPermissions': (v) =>
    `${v?.count ?? 0} autorizzazioni in sospeso`,
  'daemon.full.session.prompting': 'sollecitazione',
  'daemon.full.workspace.title': "Diagnostica dell'area di lavoro",
  'daemon.full.workspace.empty':
    "Nessuna diagnostica dell'area di lavoro segnalata",
  'daemon.full.auth.title': 'Aut',
  'daemon.full.auth.providers': 'Provider di flussi di dispositivi',
  'daemon.full.auth.pending': 'Flussi del dispositivo in sospeso',
  'daemon.full.acp.title': 'Connessioni ACP',
  'daemon.tab.overview': 'Panoramica',
  'daemon.tab.usage': 'Utilizzo',
  'daemon.tab.metrics': 'Metrica',
  'daemon.tab.diagnostics': 'Diagnostica',
  'daemon.charts.title': 'Metrica',
  'daemon.charts.empty':
    'Raccolta delle metriche... i grafici vengono visualizzati dopo il primo campione.',
  'daemon.charts.concurrency': 'Concorrenza',
  'daemon.charts.activePrompts': 'Compiti attivi',
  'daemon.charts.activeSessions': 'Sessioni',
  'daemon.charts.requests': 'Richieste',
  'daemon.charts.reqTotal': 'Totale',
  'daemon.charts.reqErrors': 'Errori',
  'daemon.charts.apiLatency': "Latenza dell'API",
  'daemon.charts.promptLatency': 'Latenza immediata',
  'daemon.charts.queueWait': 'Aspetta in coda',
  'daemon.charts.promptDuration': 'Durata',
  'daemon.charts.eventLoop': 'Ritardo del ciclo di eventi',
  'daemon.charts.eventLoopLag': 'Ritardo p99',
  'daemon.charts.queuedPrompts': 'In coda',
  'daemon.charts.reqRejected': 'Respinto',
  'daemon.charts.llmLatency': "Latenza dell'API LLM",
  'daemon.charts.apiHealth': "Integrità dell'API del modello",
  'daemon.charts.apiErrors': "Errori dell'API",
  'daemon.charts.apiRetries': 'Nuovi tentativi',
  'daemon.charts.cpu': 'processore',
  'daemon.charts.pipe': 'Tubo IPC',
  'daemon.charts.pipeIn': 'In',
  'daemon.charts.pipeOut': 'Fuori',
  'daemon.charts.connections': 'Connessioni',
  'daemon.charts.cpuDaemon': 'Daemon',
  'daemon.charts.cpuChild': 'Bambino',
  'daemon.charts.rssDaemon': 'Daemon RSS',
  'daemon.charts.rssChild': 'Bambino RSS',
  'daemon.charts.memory': 'Memoria',
  'daemon.charts.heap': 'Mucchio',
  'daemon.charts.tokens': 'Bruciatura di token',
  'daemon.charts.tokensIn': 'Input',
  'daemon.charts.tokensOut': 'Output',
  'daemon.charts.peak': 'picco',
  'daemon.charts.syncBarLabel': 'Cronologia sincronizzata',
  'daemon.charts.syncLive': 'Vivere',
  'daemon.charts.syncComparing': 'Confronto',
  'daemon.charts.syncPinned': 'Appuntato',
  'daemon.charts.syncHint':
    'Passa il mouse o tocca qualsiasi grafico per allineare le sequenze temporali',
  'daemon.charts.syncClear': 'Cancella',
  'daemon.charts.concurrency.help':
    'Caricamento in tempo reale per ciascun campione: prompt in esecuzione adesso, prompt in coda (accettati ma non ancora inviati) e sessioni attive. La coda in aumento sopra attiva è la contropressione.',
  'daemon.charts.requests.help':
    'Traffico HTTP client↔daemon per finestra: NON chiamate al modello. Richieste totali, quelle che restituiscono 4xx/5xx e quelle rifiutate dal limitatore di velocità.',
  'daemon.charts.apiLatency.help':
    'Durata della richiesta HTTP client↔daemon (p50/p95): la velocità con cui risponde il daemon, non il modello. Confronta con la latenza dell\'API LLM per separare "siamo lenti" da "il modello è lento".',
  'daemon.charts.llmLatency.help':
    "Andata e ritorno API modello per round (daemon→modello→daemon), p50/p95. Latenza lato modello, distinta dalla latenza dell'API HTTP sopra.",
  'daemon.charts.apiHealth.help':
    'Errori LLM lato provider. Ogni tentativo fallito = 1 errore; ogni backoff automatico = 1 tentativo. I transitori 429/5xx vengono solitamente assorbiti dai nuovi tentativi (errori ≈ tentativi); gli errori che superano i tentativi indicano che le chiamate falliscono completamente.',
  'daemon.charts.promptLatency.help':
    "Per prompt (attività): tempo di attesa p95 nella coda per sessione prima dell'invio e tempo di esecuzione end-to-end p95. L'aumento dell'attesa della coda segnala una contropressione.",
  'daemon.charts.eventLoop.help':
    'Daemon event-loop lag p99 per finestra: il segnale di saturazione/blocco della CPU. Un ritardo elevato significa che il daemon è affamato e tutto rallenta.',
  'daemon.charts.cpu.help':
    'Utilizzo della CPU (% di tutti i core) in ogni campione: il daemon e il figlio ACP (dove viene eseguito il lavoro LLM/strumento). Bambino allo 0% significa che nessun bambino sta correndo.',
  'daemon.charts.memory.help':
    'Memoria residente in ciascun campione: daemon RSS, daemon V8 heap e ACP child RSS. Una crescita costante nel tempo suggerisce una perdita.',
  'daemon.charts.pipe.help':
    "Byte sulla pipe stdio da/verso il figlio ACP per finestra. Il volume elevato e sostenuto indica un'inquadratura loquace tra daemon e bambino.",
  'daemon.charts.connections.help':
    'Connessioni di trasporto client live in ogni campione: flussi REST/SSE, flussi WebSocket ACP e connessioni ACP.',
  'daemon.charts.tokens.help':
    'Token di input (richiesta) e di output (completamento) attribuiti ai turni del modello per finestra: spesa del modello nel tempo.',
  'daemon.usage.today': 'Oggi',
  'daemon.usage.period7d': '7D',
  'daemon.usage.period30d': '30D',
  'daemon.usage.rangeWeek': 'Ultimi 7 giorni',
  'daemon.usage.rangeMonth': 'Ultimi 30 giorni',
  'daemon.usage.rangeGroup': 'Periodo riassuntivo',
  'daemon.usage.tokensConsumed': 'token consumati',
  'daemon.usage.sessions': 'Sessioni',
  'daemon.usage.requests': 'Richieste',
  'daemon.usage.tools': 'Strumenti',
  'daemon.usage.changes': 'Cambiamenti',
  'daemon.usage.breakdownTitle': 'Ripartizione dei token',
  'daemon.usage.inputTokens': 'Token di input',
  'daemon.usage.inputHint': 'richiesta + lettura cache',
  'daemon.usage.outputTokens': 'Token di uscita',
  'daemon.usage.outputHint': 'risposta + ragionamento',
  'daemon.usage.cacheRead': 'Lettura della cache',
  'daemon.usage.cacheHint': 'condivisione di lettura della cache',
  'daemon.usage.heatmapTitle': 'Mappa termica dei token',
  'daemon.usage.heatmapSub': (v) =>
    `ultimi mesi ${v?.months ?? 12} · token aggregati giornalieri`,
  'daemon.usage.low': 'Basso',
  'daemon.usage.high': 'Alto',
  'daemon.usage.dowMon': 'Lun',
  'daemon.usage.dowWed': 'Mercoledì',
  'daemon.usage.dowFri': 'Ven',
  'daemon.usage.empty': 'Nessun utilizzo di token ancora registrato.',
  'daemon.usage.loading': 'Caricamento utilizzo…',
  'daemon.usage.failed': "Impossibile caricare l'utilizzo",
  'daemon.usage.cellTokens': (v) =>
    `${v?.date ?? ''} · Token: ${v?.tokens ?? '0'} · Cache: ${v?.cache ?? 0}%`,
  'daemon.usage.rangeWordToday': 'Oggi',
  'daemon.usage.rangeWordWeek': '7 giorni',
  'daemon.usage.rangeWordMonth': '30 giorni',
  'daemon.usage.modelShareTitle': 'condivisione del modello',
  'daemon.usage.modelShareSub':
    'condivisione token · il verde chiaro mostra la lettura della cache',
  'daemon.usage.modelMeta': (v) =>
    `Token ${v?.tokens ?? '0'} · cache ${v?.cache ?? 0}%`,
  'daemon.usage.skillTitle': 'chiamate di abilità',
  'daemon.usage.skillSub': "nome/conteggio dell'abilità",
  'daemon.usage.skillName': "Nome dell'abilità",
  'daemon.usage.skillCount': 'Contare',
  'daemon.usage.dailyTokensTitle': 'token',
  'daemon.usage.dailyTokensSub': 'totali dei token giornalieri',
  'daemon.usage.dailySessionsTitle': 'sessioni',
  'daemon.usage.dailySessionsSub': 'sessioni attive al giorno',
  'delete.cannotCurrent':
    'Impossibile eliminare la sessione corrente mentre è in esecuzione.',
  'delete.action': 'Elimina',
  'delete.deleted': 'Sessione eliminata.',
  'delete.deletedCount': (v) => `Sessioni ${v?.count ?? 0} eliminate.`,
  'delete.deleting': 'Eliminazione...',
  'delete.failed': (v) =>
    `Impossibile eliminare la sessione.${v?.reason ? ` ${v.reason}` : ''}`,
  'delete.footer':
    '↑↓ naviga · Spazio seleziona · Invio cancella · Esc cancella',
  'delete.noMatch': (v) =>
    `Nessuna sessione corrispondente a "${v?.query ?? ''}"`,
  'delete.none': 'Nessuna sessione da eliminare',
  'delete.allFailed': (v) =>
    `Impossibile eliminare le sessioni ${v?.count ?? 0}: ${v?.reason ?? 'errore sconosciuto'}`,
  'delete.nonRemoved': 'Nessuna sessione è stata eliminata.',
  'delete.notFound':
    'Sessione non trovata: potrebbe essere già stata eliminata.',
  'delete.partialFail': (v) =>
    `${v?.removed ?? 0} eliminato, ${v?.failed ?? 0} non riuscito: ${v?.detail ?? 'errore sconosciuto'}`,
  'delete.matches': (v) => `${v?.count ?? 0} corrisponde`,
  'delete.pressSearch':
    'Premi / per cercare; Spazio per selezionare; Inserisci per eliminare',
  'delete.selected': (v) => `${v?.count ?? 0} selezionato`,
  'delete.title': 'Elimina sessione',
  'time.justNow': 'proprio adesso',
  'time.minutesAgo': (v) => `${v?.count ?? 0} minuti fa`,
  'time.hoursAgo': (v) => `${v?.count ?? 0}h fa`,
  'time.daysAgo': (v) => `${v?.count ?? 0}d fa`,
  'dialog.close': 'Chiudi',
  'breadcrumb.label': 'pangrattato',
  'breadcrumb.more': 'Di più',
  'dialog.footer.close': 'Esc per chiudere',
  'dialog.footer.confirmCancel': 'Invio per confermare · Esc per annullare',
  'release.cannotCurrent':
    'Impossibile rilasciare la sessione attiva corrente.',
  'release.action': 'Pubblicazione',
  'release.released': 'Sessione rilasciata con successo.',
  'release.failed': (v) =>
    `Impossibile rilasciare la sessione.${v?.reason ? ` ${v.reason}` : ''}`,
  'release.footer':
    '↑↓ per navigare · Invio per rilasciare · Esc per annullare',
  'release.inactive': 'È possibile rilasciare solo le sessioni live attive.',
  'release.inactiveBadge': 'inattivo',
  'release.noMatch': (v) =>
    `Nessuna sessione corrispondente a "${v?.query ?? ''}"`,
  'release.matches': (v) => `${v?.count ?? 0} corrisponde`,
  'release.none': 'Nessuna sessione live da pubblicare',
  'release.pressSearch':
    'Premi / per cercare; Enter rilascia la sessione live selezionata',
  'release.releasing': 'Rilasciando...',
  'release.title': 'Sessione di rilascio',
  'session.limit.reached':
    'È stato raggiunto il limite delle sessioni live. Rilascia una sessione inattiva o attendi il completamento del lavoro attivo.',
  'session.limit.release': 'Rilascia sessioni inattive',
  'dialog.footer.menu': 'Esc al menu',
  'dialog.footer.mcpServers':
    '↑↓ per navigare · Inserisci i dettagli · r aggiorna · Esc chiudi',
  'dialog.footer.mcpSelect': '↑↓ per navigare · Invio seleziona · Esc indietro',
  'dialog.footer.modelFast':
    '↑↓ per navigare · / per cercare · c per personalizzato · Invio per impostare il modello veloce · Esc per annullare',
  'dialog.footer.navSelectCancel':
    '↑↓ per navigare · Invio per selezionare · Esc per annullare',
  'dialog.footer.navSelectClose':
    '↑↓ per navigare · Invio per selezionare · Esc per chiudere',
  'dialog.footer.navSelectMenu':
    '↑↓ per navigare · Invio per selezionare · Esc per accedere al menu',
  'dialog.footer.navOpenClose':
    '↑↓ per navigare · Invio per aprire · Esc per chiudere',
  'dialog.footer.navOpenMenu':
    '↑↓ per navigare · Invio per aprire · Esc per accedere al menu',
  'dialog.footer.back': 'Esc per tornare indietro',
  'dialog.footer.backClose': 'Esc per chiudere',
  'dialog.footer.saveClose':
    '↑↓ cambia campo · ⌘/Ctrl+Invio per salvare · Esc per chiudere',
  'dialog.footer.saveMenu':
    '↑↓ cambia campo · ⌘/Ctrl+Invio per salvare · Esc per accedere al menu',
  'dialog.footer.search':
    'Digita per cercare · Invio per confermare · Esc per cancellare',
  'dialog.footer.select': 'Immettere per selezionare',
  'editor.escClearHint': 'Premi nuovamente Esc per cancellare',
  'editor.hintCommands': 'comandi',
  'editor.hintFiles': 'File',
  'editor.hintNext': 'Prossimo',
  'editor.hintPrev': 'precedente',
  'editor.hintSearch': 'ricerca',
  'editor.noHistory': 'Nessuna cronologia corrispondente',
  'editor.placeholder': 'Digita un messaggio o un percorso file @',
  'history.loadingEarlier': 'Caricamento dei messaggi precedenti...',
  'history.openEarlier': 'Apri la cronologia precedente',
  'history.loadEarlier': 'Carica prima',
  'history.loadNewer': 'Carica più recente',
  'history.returnLatest': "Torna all'ultimo",
  'history.viewUnavailable':
    'La cronologia è temporaneamente non disponibile mentre la sessione si riconnette o ripara la sua trascrizione.',
  'history.snapshotView': 'Istantanea storica · di sola lettura',
  'history.viewError':
    "Impossibile caricare questa sezione. Sposta la posizione di lettura e riprova oppure torna all'ultima versione.",
  'history.capacityReached':
    'Limite di visualizzazione della cronologia raggiunto. I messaggi precedenti rimangono salvati.',
  'history.paginationError': 'Impossibile caricare la cronologia precedente.',
  'history.retry': 'Riprova',
  'editor.shellPlaceholder': 'Immettere il comando da terminale',
  'editor.send': 'Invia messaggio',
  'editor.imagesSkipped': (v) =>
    `I file ${v?.count ?? 0} non erano disponibili e sono stati ignorati.`,
  'editor.imagesReadFailed': (v) =>
    `Impossibile leggere i file ${v?.count ?? 0}.`,
  'editor.imagesTooLarge': (v) =>
    `I file ${v?.count ?? 0} hanno superato il limite di dimensione dell'allegato.`,
  'editor.pastedTextShowInEditor': 'Mostra in linea',
  'editor.connectionDisconnected':
    'Connessione interrotta. Riprova dopo la riconnessione.',
  'editor.sessionLoading':
    'La sessione è ancora in caricamento. Riprova tra un attimo.',
  'editor.processing': 'Elaborazione. I nuovi messaggi verranno messi in coda.',
  'editor.searchHint':
    '↑/↓ seleziona · scheda inserisci · conferma invia · esc annulla',
  'editor.searchLabel': 'ricerca-inversa:',
  'editor.searchPlaceholder': 'digita per cercare...',
  'editor.historySection.pinned': 'Appuntato',
  'editor.historySection.frequent': 'Frequente',
  'editor.historySection.recent': 'Recente',
  'editor.historyPin': 'Spillo',
  'editor.historyUnpin': 'Sblocca',
  'editor.historySend': 'Invia ora',
  'editor.historyDelete': 'Rimuovi dalla cronologia',
  'editor.historyMore': 'Più azioni',
  'editor.historyCancel': 'Annulla',
  'editor.historyDeletePrompt': 'Rimuovere questa voce dalla cronologia?',
  'editor.historyDeleteConfirm': 'Rimuovi',
  'editor.newSessionSuggestionTitle': 'Sembra un argomento nuovo',
  'editor.newSessionSuggestionStart': 'Invia in una nuova sessione',
  'editor.btwSuggestionTitle': 'Sembra una domanda secondaria',
  'editor.btwSuggestionSend': 'Chiedi con A proposito',
  'quickActions.extensions': 'Estensioni',
  'quickActions.help': 'Aiuto',
  'quickActions.auth': 'Aut',
  'quickActions.settings': 'Impostazioni',
  'quickActions.copy': 'Copia uscita',
  'quickActions.shellMode': 'Modalità shell',
  'quickActions.exitShellMode': 'Esci dalla Shell',
  'session.missing': 'La sessione corrente non esiste',
  'session.new': 'Nuova sessione',
  'workspace.loadFailed': "Impossibile caricare l'area di lavoro",
  'workspace.notFound': 'Area di lavoro non trovata',
  'workspace.notFoundDescription':
    'Questa area di lavoro potrebbe essere stata rimossa o il collegamento non è più valido.',
  'workspace.loadFailedDescription':
    "Impossibile raggiungere il servizio dell'area di lavoro. Controlla il daemon e riprova.",
  'scheduledTasks.title': 'Attività pianificate',
  'scheduledTasks.subtitle':
    'Esegui le attività automaticamente in base a una pianificazione o attivale manualmente in qualsiasi momento.',
  'scheduledTasks.loading': 'Caricamento…',
  'scheduledTasks.count': (v) => itPlural(v?.count, 'attività', 'attività'),
  'scheduledTasks.refresh': 'Aggiorna',
  'scheduledTasks.new': 'Nuova attività pianificata',
  'scheduledTasks.createViaChat': 'Crea tramite chat',
  'scheduledTasks.chatStarter':
    "Aiutami a impostare un'attività pianificata ricorrente (mantienila a lungo termine). Cosa voglio: ",
  'scheduledTasks.name': 'Nome',
  'scheduledTasks.workspace': 'Area di lavoro',
  'scheduledTasks.workspaceFixedByHost': "Risolto dall'host",
  'scheduledTasks.session.label': 'Conversazione',
  'scheduledTasks.session.dedicated': 'Conversazione di attività dedicata',
  'scheduledTasks.session.current': 'Conversazione attuale',
  'scheduledTasks.session.dedicatedHint':
    'Le esecuzioni vengono conservate in una conversazione separata creata per questa attività.',
  'scheduledTasks.session.currentHint':
    'Le esecuzioni future continuano nella conversazione aperta ora.',
  'scheduledTasks.session.currentUnsupported':
    'La pianificazione della conversazione corrente non è disponibile su questo daemon.',
  'scheduledTasks.session.currentUnavailable':
    'Apri una conversazione esistente prima di selezionare la conversazione corrente.',
  'scheduledTasks.session.currentBusy':
    "Attendi il completamento del turno corrente o dell'interazione in sospeso.",
  'scheduledTasks.session.currentIneligible':
    "Questo tipo di conversazione non può possedere un'attività pianificata.",
  'scheduledTasks.session.currentWorkspaceMismatch':
    "La conversazione corrente appartiene a un'area di lavoro diversa.",
  'scheduledTasks.session.currentAlreadyBound':
    "La conversazione corrente è già associata a un'attività pianificata.",
  'scheduledTasks.taskId': 'ID attività',
  'scheduledTasks.schedule': 'Programma',
  'scheduledTasks.type': 'Tipo',
  'scheduledTasks.status': 'Stato',
  'scheduledTasks.namePlaceholder':
    'Facoltativo: per impostazione predefinita viene utilizzata la richiesta',
  'scheduledTasks.prompt': 'Richiesta',
  'scheduledTasks.promptPlaceholder': 'Cosa dovrebbe fare questo compito?',
  'workflowRuns.title': 'Flussi di lavoro',
  'workflowRuns.saved': 'Salvato',
  'workflowRuns.active': 'In esecuzione',
  'workflowRuns.history': 'Cronologia',
  'workflowRuns.create': 'Nuovo',
  'workflowRuns.refresh': 'Aggiorna',
  'workflowRuns.loading': 'Caricamento delle esecuzioni del flusso di lavoro…',
  'workflowRuns.loadFailed':
    'Impossibile caricare le esecuzioni del flusso di lavoro.',
  'workflowRuns.noSession':
    'Apri una sessione in questo progetto per visualizzarne le esecuzioni del flusso di lavoro.',
  'workflowRuns.emptyActive':
    'Nessun flusso di lavoro è attualmente in esecuzione.',
  'workflowRuns.emptyHistory':
    'Nessun flusso di lavoro salvato viene ancora eseguito.',
  'workflowRuns.emptySaved':
    'Nessun flusso di lavoro riutilizzabile ancora salvato.',
  'workflowRuns.emptySavedHint':
    'Seleziona Nuovo per crearne uno con Qwen Code, salvare una esecuzione completata dal terminale o aggiungere un file .js in .qwen/workflows.',
  'workflowRuns.project': 'Progetto',
  'workflowRuns.user': 'Utente',
  'workflowRuns.projectDescription': 'Disponibile in questo progetto',
  'workflowRuns.userDescription': 'Disponibile in tutti i progetti',
  'workflowRuns.extension': 'Estensione',
  'workflowRuns.extensionDescription': "Fornito da un'estensione installata",
  'workflowRuns.detail.toggle': (v) =>
    `Mostra dettagli per ${v?.['name'] ?? ''}`,
  'workflowRuns.detail.loading':
    'Caricamento della definizione del flusso di lavoro…',
  'workflowRuns.detail.unavailable':
    'Questa definizione del flusso di lavoro non è più disponibile.',
  'workflowRuns.detail.loadFailed':
    'Impossibile leggere la definizione del flusso di lavoro.',
  'workflowRuns.detail.retry': 'Riprova',
  'workflowRuns.detail.noDescription':
    'Questo flusso di lavoro non dichiara alcuna descrizione.',
  'workflowRuns.detail.whenToUse': 'Quando usarlo',
  'workflowRuns.detail.metaError': (v) =>
    `Impossibile analizzare il metablocco: ${v?.error ?? ''}`,
  'workflowRuns.detail.phases': (v) => `Fasi (${v?.count ?? 0})`,
  'workflowRuns.detail.recentRuns': 'Esecuzioni recenti',
  'workflowRuns.detail.noRuns': 'Ancora nessuna esecuzione in questa sessione.',
  'workflowRuns.detail.viewRuns': (v) =>
    `Visualizza ${v?.count ?? 0} ${v?.count === 1 ? 'eseguire' : 'corre'} nella cronologia`,
  'workflowRuns.detail.showSource': 'Mostra fonte',
  'workflowRuns.detail.hideSource': 'Nascondi fonte',
  'workflowRuns.run': 'Correre',
  'workflowRuns.starting': 'Avvio…',
  'workflowRuns.runNamed': (v) => `Esegui ${v?.['name'] ?? ''}`,
  'workflowRuns.startFailed':
    'Non è stato possibile avviare il flusso di lavoro salvato. Aggiorna e riprova.',
  'scheduledTasks.reference.extension': 'Estensioni',
  'scheduledTasks.reference.skill': 'Competenze',
  'scheduledTasks.reference.mcp': 'MCP',
  'scheduledTasks.referencePicker': 'Selettore di riferimento',
  'scheduledTasks.reference.remove': 'Rimuovi',
  'scheduledTasks.reference.loading': 'Caricamento…',
  'scheduledTasks.reference.empty': 'Nessun articolo disponibile.',
  'scheduledTasks.frequency': 'Frequenza',
  'scheduledTasks.freq.daily': 'Quotidiano',
  'scheduledTasks.freq.weekdays': 'Giorni feriali',
  'scheduledTasks.freq.weekly': 'Settimanale',
  'scheduledTasks.freq.hourly': 'Ogni ora',
  'scheduledTasks.freq.minutes': 'Ogni N minuti',
  'scheduledTasks.freq.custom': 'Personalizzato (cron)',
  'scheduledTasks.time': 'Tempo',
  'scheduledTasks.weekday': 'Giorno feriale',
  'scheduledTasks.interval': 'Minuti',
  'scheduledTasks.cron': 'Espressione cron',
  'scheduledTasks.weekdayNames': 'Dom, lun, mar, mer, gio, ven, sab',
  'scheduledTasks.human.daily': (v) => `Tutti i giorni alle ${v?.time ?? ''}`,
  'scheduledTasks.human.weekdays': (v) =>
    `Giorni feriali alle ore ${v?.time ?? ''}`,
  'scheduledTasks.human.weekly': (v) =>
    `Ogni ${v?.day ?? ''} a ${v?.time ?? ''}`,
  'scheduledTasks.human.hourly': (v) => `Ogni ora alle:${v?.min ?? '00'}`,
  'scheduledTasks.human.everyMinutes': (v) => `Ogni ${v?.n ?? ''} minuti`,
  'scheduledTasks.never': 'Mai eseguita',
  'scheduledTasks.repeats': 'Si ripete',
  'scheduledTasks.runsOnce': 'Funziona una volta',
  'scheduledTasks.lastFired': (v) => `Ultima esecuzione: ${v?.when ?? ''}`,
  'scheduledTasks.lastChecked': (v) => `Ultimo controllo: ${v?.when ?? ''}`,
  'scheduledTasks.runNow': 'Corri adesso',
  'scheduledTasks.enable': 'Abilitare',
  'scheduledTasks.disable': 'Disabilita',
  'scheduledTasks.delete': 'Elimina',
  'scheduledTasks.deleteConfirmTitle': "Elimina l'attività pianificata",
  'scheduledTasks.deleteConfirm': (v) =>
    `Eliminare l'attività pianificata "${v?.['name'] ?? ''}"?`,
  'scheduledTasks.deletedSnapshot':
    "Questa attività pianificata è stata eliminata. Mostra l'istantanea da quando è stata creata.",
  'scheduledTasks.sessionScopedSnapshot':
    "Questa è un'attività pianificata con ambito sessione. Mostra l'istantanea da quando è stata creata.",
  'scheduledTasks.empty':
    'Nessuna attività pianificata ancora. Creane uno per iniziare.',
  'scheduledTasks.create': 'Creare',
  'scheduledTasks.creating': 'Creazione…',
  'scheduledTasks.cancel': 'Annulla',
  'scheduledTasks.error.invalidSchedule': 'Programma non valido',
  'scheduledTasks.error.workspaceUnavailable':
    "L'area di lavoro selezionata non è disponibile o non è attendibile",
  'scheduledTasks.error.emptyPrompt': 'È richiesto il prompt',
  'scheduledTasks.error.gateUnavailable':
    'Questo daemon non accetta modifiche al gate; annullare la modifica del gate o riconnettersi a un daemon che supporti i comandi del gate',
  'scheduledTasks.error.promptTooLong': (v) =>
    `Il prompt supera il limite di caratteri ${v?.max ?? 1e5}`,
  'scheduledTasks.error.goalActive':
    "Impossibile avviare un'attività pianificata mentre un obiettivo è attivo.",
  'scheduledTasks.error.toggleFailed': "Impossibile aggiornare l'attività",
  'scheduledTasks.error.deleteFailed': "Impossibile eliminare l'attività",
  'scheduledTasks.edit': 'Modifica',
  'scheduledTasks.editTitle': "Modifica l'attività pianificata",
  'scheduledTasks.save': 'Salva',
  'scheduledTasks.saving': 'Salvataggio…',
  'scheduledTasks.runHistory': (v) =>
    `Cronologia esecuzione (${v?.count ?? 0})`,
  'scheduledTasks.viewHistory': (v) =>
    `Visualizza conversazione (${v?.count ?? 0})`,
  'scheduledTasks.viewHistoryEmpty': 'Visualizza conversazione',
  'scheduledTasks.viewHistoryHint':
    "Apri la sessione dell'attività per visualizzarne le esecuzioni",
  'scheduledTasks.runKind.catchUp': 'tardi',
  'scheduledTasks.runKind.manual': 'manuale',
  'scheduledTasks.runKind.withheld': 'saltato',
  'scheduledTasks.runKind.sessionDispatchFailed':
    'la nuova sessione non è riuscita, non è stato eseguito nulla',
  'scheduledTasks.runKind.sessionDispatchFallback':
    "nuova sessione non riuscita, eseguita nella sessione dell'attività",
  'scheduledTasks.openRunSession': 'Apri questa sessione di esecuzione',
  'scheduledTasks.runContext.title': "Esecuzione dell'attività pianificata",
  'scheduledTasks.runContext.taskId': 'ID attività',
  'scheduledTasks.runContext.schedule': 'Programma',
  'scheduledTasks.runContext.triggeredAt': 'Innescato',
  'scheduledTasks.runContext.trigger.scheduled': 'Programmato',
  'scheduledTasks.runContext.trigger.manual': 'Esegui manualmente',
  'scheduledTasks.error.runFailed': 'Impossibile registrare la esecuzione',
  'scheduledTasks.error.oneShotConsumedButFailed':
    "L'attività è stata eliminata ma non è stato possibile consegnare la richiesta: non è mai stata eseguita. Ricrealo per riprovare.",
  'scheduledTasks.dueNow': 'Scadenza adesso',
  'scheduledTasks.nextRunTooltip': (v) =>
    `Prossima esecuzione: ${v?.when ?? ''}`,
  'scheduledTasks.dur.d': 'd',
  'scheduledTasks.dur.h': 'h',
  'scheduledTasks.dur.m': 'm',
  'scheduledTasks.dur.s': 's',
  'scheduledTasks.runIn': 'Corri dentro',
  'scheduledTasks.sessionMode.perRun': 'Una nuova sessione ad ogni esecuzione',
  'scheduledTasks.sessionMode.persistent': 'Sessione di attività persistente',
  'scheduledTasks.sessionMode.perRun.hint':
    'Ogni esecuzione ottiene un contesto pulito e una propria conversazione.',
  'scheduledTasks.sessionMode.persistent.hint':
    'Tutte le esecuzioni continuano nella stessa conversazione di attività.',
  'scheduledTasks.model': 'Modello',
  'scheduledTasks.model.workspaceDefault':
    "Impostazione predefinita dell'area di lavoro",
  'scheduledTasks.model.hint':
    'Il modello selezionato viene applicato quando viene creata ogni nuova sessione di esecuzione.',
  'scheduledTasks.group': 'Gruppo di sessione',
  'scheduledTasks.group.none': 'Nessun gruppo',
  'scheduledTasks.group.create': 'Crea un nuovo gruppo...',
  'scheduledTasks.group.name': 'Nuovo nome del gruppo',
  'scheduledTasks.group.color': 'Colore del gruppo',
  'scheduledTasks.group.hint':
    'Ogni conversazione eseguita viene inserita in questo gruppo.',
  'scheduledTasks.group.nameRequired': 'Immettere un nome per il nuovo gruppo.',
  'scheduledTasks.routing.loading': 'Caricamento di modelli e gruppi…',
  'scheduledTasks.delivery.channel': 'Canale di consegna',
  'scheduledTasks.delivery.addChannel': 'Aggiungi canale di consegna',
  'scheduledTasks.delivery.chooseChannel': 'Scegli un canale',
  'scheduledTasks.delivery.removeChannel': (v) =>
    `Rimuovere ${v?.channel ?? ''}`,
  'scheduledTasks.delivery.multiHint':
    "Invia la risposta finale di un'esecuzione pianificata riuscita a ciascuna destinazione selezionata.",
  'scheduledTasks.delivery.limit': (v) =>
    `È possibile selezionare fino a ${v?.count ?? 0} canali.`,
  'scheduledTasks.delivery.configuredGroupHint':
    'I messaggi vengono inviati al gruppo configurato per questo canale.',
  'scheduledTasks.delivery.configuredEndpointHint':
    "I messaggi vengono inviati all'endpoint configurato per questo canale.",
  'scheduledTasks.delivery.endpoint': 'Punto finale',
  'scheduledTasks.delivery.configuredHint':
    'I messaggi vengono inviati alla destinazione configurata per questo canale.',
  'scheduledTasks.delivery.useConfiguredDestination':
    'Utilizza la destinazione configurata',
  'scheduledTasks.delivery.differentConfiguredDestination':
    'Questa destinazione salvata è diversa dalla destinazione configurata del canale.',
  'scheduledTasks.delivery.off': 'Consegna disattivata',
  'scheduledTasks.delivery.hint':
    "Invia la risposta finale di un'esecuzione pianificata riuscita a questa destinazione. La consegna dipende dal Canale e non garantisce la ricezione.",
  'scheduledTasks.delivery.unavailable':
    'Questo daemon non supporta le modifiche alla consegna del canale.',
  'scheduledTasks.delivery.discardChanges':
    'Annulla le modifiche alla consegna',
  'scheduledTasks.delivery.perRun':
    'Una nuova sessione a ogni esecuzione non supporta la consegna del canale. Scegli una sessione persistente o disattiva la consegna prima di salvare.',
  'scheduledTasks.delivery.required':
    'Scegli un canale e inserisci un ID di destinazione.',
  'scheduledTasks.delivery.whitespace':
    'Questo ID contiene spazi iniziali o finali, che verranno inviati come parte della destinazione.',
  'scheduledTasks.delivery.trimWhitespace':
    'Rimuovi gli spazi bianchi circostanti',
  'scheduledTasks.delivery.loading': 'Caricamento canali…',
  'scheduledTasks.delivery.loadingContacts':
    'Caricamento delle destinazioni suggerite...',
  'scheduledTasks.delivery.channelsFailed':
    'Impossibile caricare i canali. Chiudi e riapri il modulo per riprovare; la consegna esistente viene mantenuta.',
  'scheduledTasks.delivery.noChannels':
    'Nessun canale configurato in questa area di lavoro. Configurane prima uno in Canali.',
  'scheduledTasks.delivery.targetUnavailable':
    "Questo canale non è disponibile in quest'area di lavoro. La destinazione salvata viene conservata; puoi scegliere un altro canale o disattivare la consegna.",
  'scheduledTasks.delivery.notObserved':
    'Questa destinazione non è nei suggerimenti recenti. Il suo ID viene conservato; Il rilevamento dei contatti non è richiesto per la consegna.',
  'scheduledTasks.delivery.suggestion': 'Destinazione suggerita',
  'scheduledTasks.delivery.manual': 'Inserisci un ID di destinazione qui sotto',
  'scheduledTasks.delivery.contactsFailed':
    'Impossibile caricare i suggerimenti. Puoi comunque inserire un ID di destinazione; la consegna esistente viene mantenuta.',
  'scheduledTasks.delivery.suggestionsHint':
    'I suggerimenti provengono da contatti osservati di recente. Puoi anche inserire un utente conosciuto o un ID chat supportato dal canale.',
  'scheduledTasks.delivery.type': 'Tipo di destinazione',
  'scheduledTasks.delivery.id': 'Identificativo di destinazione',
  'scheduledTasks.delivery.user': 'Utente',
  'scheduledTasks.delivery.chat': 'Chiacchierata',
  'scheduledTasks.delivery.cardPrefix': 'Consegna:',
  'scheduledTasks.gate': 'Comando cancello (opzionale)',
  'scheduledTasks.gatePlaceholder':
    'per esempio. ./check-pr.sh 15057 — un comando che stampa solo ciò che è cambiato',
  'scheduledTasks.gate.hint':
    "Viene eseguito dalla directory del progetto prima di ogni incendio pianificato, all'esterno del modello. L'uscita 0 con output riattiva la sessione con quell'output allegato come dati; exit 0 con niente su stdout salta il fuoco senza svoltare; un'uscita diversa da zero segnala solo il suo stderr e solo quando il gate inizia a fallire. Funziona in modo automatico solo laddove la sessione eseguirebbe lo stesso comando senza chiedere: una regola Monitor(…) o Bash(…) salvata, un comando di sola lettura o una sessione automatica o yolo; altrimenti ogni fuoco è bloccato.",
  'scheduledTasks.gate.cardPrefix': 'Cancello:',
  'watchManagement.all': 'Tutti',
  'watchManagement.attention': 'Ha bisogno di attenzione',
  'watchManagement.fixing': 'Fissaggio',
  'watchManagement.normal': 'Guardando',
  'watchManagement.ended': 'Finito',
  'watchManagement.search': 'Cerca #numero, repository o titolo della sessione',
  'watchManagement.noResults': 'Nessun orologio corrispondente',
  'watchManagement.here': 'Questa sessione',
  'watchManagement.other': "Un'altra sessione",
  'watchManagement.interval': (v) => `Ogni ${v?.minutes} min`,
  'watchManagement.inPlace': 'A posto',
  'watchManagement.worktree': 'Albero di lavoro separato',
  'watchManagement.reply': 'Rispondere',
  'watchManagement.resolve': 'Risolvere i thread',
  'watchManagement.on': 'Attivo',
  'watchManagement.off': 'Disattivato',
  'watchManagement.passing': 'Passaggio CI',
  'watchManagement.none': 'Nessun controllo',
  'autofixPrWatches.title': 'Orologi PR',
  'autofixPrWatches.description':
    'Sessioni associate, controlli di verifica e correzione automatica ed eventi recenti del canale GitHub. Guardare non significa eseguire.',
  'prLinks.bound': 'Limite',
  'prLinks.verify': 'Verifica orologio',
  'prLinks.unknown': 'Sconosciuto',
  'prLinks.partial':
    'Alcuni collegamenti PR o la cronologia dei canali non sono disponibili.',
  'prLinks.threads': 'Discussioni irrisolte',
  'prLinks.conflicts': 'Unisci stato',
  'prLinks.history': 'Canali recenti',
  'prLinks.mergeable.mergeable': 'Unificabile',
  'prLinks.mergeable.conflicting': 'Conflitto',
  'prLinks.lifecycle.link':
    "Attività di collegamento (disabilita alla chiusura o all'unione)",
  'prLinks.lifecycle.pause': "Metti in pausa l'attività",
  'prLinks.lifecycle.resume': "Riprendi l'attività",
  'prLinks.lifecycle.stop': 'Disabilita e scollega',
  'prLinks.lifecycle.stale': 'Attività modificata: aggiorna e riprova.',
  'prLinks.lifecycle.unlinked': 'Scollegato',
  'prLinks.role.fix': 'Correzione automatica',
  'prLinks.role.review': 'Revisione',
  'prLinks.role.verify': 'Verificare',
  'prLinks.state.active': 'Attivo',
  'prLinks.state.paused': 'In pausa',
  'prLinks.state.closed': 'Chiuso',
  'prLinks.state.merged': 'Uniti',
  'autofixPrWatches.rowKind': 'Correzione automatica',
  'autofixPrWatches.empty':
    'Nessun orologio /autofix-pr ancora. Esegui /autofix-pr <PR> in una sessione per avviarne una.',
  'autofixPrWatches.loadFailed': 'Impossibile caricare gli orologi PR',
  'autofixPrWatches.unreadable': (v) =>
    `Impossibile leggere l'orologio di PR #${v?.pr ?? ''}: ${v?.error ?? ''}`,
  'autofixPrWatches.phase.merged': "PR fusi: l'orologio può essere fermato",
  'autofixPrWatches.phase.closed': "PR chiuso: l'orologio può essere fermato",
  'autofixPrWatches.phase.ended': (v) => `Arrestato: ${v?.reason ?? ''}`,
  'autofixPrWatches.phase.unscheduled': 'Nessun controllo programmato',
  'autofixPrWatches.phase.fixing': (v) =>
    `Fissaggio sullo sfondo (${v?.minutes ?? 0} min)`,
  'autofixPrWatches.phase.fixingStarting': 'Fissaggio sullo sfondo',
  'autofixPrWatches.phase.abandonedFix':
    'È stata lasciata una correzione dello sfondo: il round successivo la rifarà',
  'autofixPrWatches.phase.watching': 'Guardando',
  'autofixPrWatches.phase.idle': 'Non controllato di recente',
  'autofixPrWatches.pushes': (v) => `Spinge ${v?.count ?? 0}/${v?.max ?? 0}`,
  'autofixPrWatches.lastCheck': (v) => `Ultimo controllo ${v?.when ?? ''}`,
  'autofixPrWatches.neverChecked': 'Non ancora controllato',
  'autofixPrWatches.lastRound': (v) => `Ultimo giro ${v?.when ?? ''}`,
  'autofixPrWatches.needsHuman': (v) =>
    `Serve la tua decisione (${v?.count ?? 0})`,
  'autofixPrWatches.staleTask':
    "Questo compito non guida più l'orologio; si ferma al fuoco successivo.",
  'autofixPrWatches.openSession': 'Sessione aperta',
  'autofixPrWatches.stop': 'Cronometro',
  'autofixPrWatches.stopHint': (v) =>
    `Esegue /autofix-pr arresta ${v?.pr ?? ''} nella sessione a cui appartiene l'orologio`,
  'autofixPrWatches.outsideDaemon':
    'Di proprietà di una sessione esterna a questo Web Shell (un terminale, forse): fermalo qui.',
  'autofixPrWatches.stopFailed': "Impossibile fermare l'orologio",
  'autofixPrWatches.noOwner': (v) =>
    `Nessuna sessione di questo Web Shell lo esegue. In una sessione del suo area di lavoro, /autofix-pr stop ${v?.pr ?? ''} lo pulisce oppure /autofix-pr curriculum ${v?.pr ?? ''} lo riavvia.`,
  'autofixPrWatches.addWatch': 'Guarda un PR',
  'autofixPrWatches.resume': 'Riprendi la visione',
  'autofixPrWatches.resumeHint': (v) =>
    `Esegue /autofix-pr curriculum ${v?.pr ?? ''} per riprendere questo orologio`,
  'autofixPrWatches.restart': "Riavvia l'orologio",
  'autofixPrWatches.restartHint': (v) =>
    `Esegue /autofix-pr ${v?.pr ?? ''} in una nuova sessione per ricominciare a guardare`,
  'autofixPrWatches.cleanUp': 'Ripulire',
  'autofixPrWatches.cleanUpHint': (v) =>
    `Esegue /autofix-pr arresta ${v?.pr ?? ''} nella sessione proprietaria per ripulire questo orologio`,
  'autofixPrWatches.cleanUpNewSessionHint': (v) =>
    `Esegue /autofix-pr arresta ${v?.pr ?? ''} in una nuova sessione per ripulire questo orologio`,
  'autofixPrWatches.stopNewSessionHint': (v) =>
    `Esegue /autofix-pr arresta ${v?.pr ?? ''} in una nuova sessione per fermare questo orologio`,
  'autofixPrWatches.resumeFailed': "Impossibile riprendere l'orologio",
  'autofixPrWatches.startFailed': 'Impossibile avviare /autofix-pr',
  'autofixPr.action.resume': 'Riprendi',
  'autofixPr.action.resumeHint': (v) =>
    `Riprendi l'orologio /autofix-pr per PR #${v?.number ?? ''}`,
  'autofixPr.action.watching': 'Guardando',
  'autofixPr.action.fixing': 'Fissaggio',
  'autofixPr.action.retrying': 'Nuovo tentativo',
  'autofixPr.action.needsHuman': (v) => `Ha bisogno di te (${v?.count ?? 0})`,
  'autofixPr.action.openWatchHint': (v) =>
    `Apri l'orologio /autofix-pr per PR #${v?.number ?? ''}`,
  'autofixPr.sessionTitle': (v) => `Guarda PR #${v?.number ?? ''}`,
  'autofixPr.dialog.title': 'Guarda una richiesta pull',
  'autofixPr.dialog.workspace': 'Area di lavoro',
  'autofixPr.dialog.prLabel': 'Richiesta pull',
  'autofixPr.dialog.prPlaceholder': 'URL PR o #numero',
  'autofixPr.dialog.prInvalid':
    'Inserisci un URL di richiesta pull GitHub o un numero PR positivo.',
  'autofixPr.dialog.openPrs': 'Richieste pull aperte',
  'autofixPr.dialog.loadingPrs': 'Caricamento delle richieste pull aperte…',
  'autofixPr.dialog.watchedBadge': 'Guardando',
  'autofixPr.dialog.mode': 'Modalità',
  'autofixPr.dialog.modeWatch': 'Orologio continuo',
  'autofixPr.dialog.modeOnce': 'Un colpo (--una volta)',
  'autofixPr.dialog.every': 'Intervallo di controllo (minuti)',
  'autofixPr.dialog.everyInvalid':
    'Scegli uno tra 1, 2, 5, 10, 15, 30 o 60 minuti.',
  'autofixPr.dialog.reply': 'Pubblica risposte sul PR',
  'autofixPr.dialog.instructions': 'Istruzioni aggiuntive (facoltative)',
  'autofixPr.dialog.instructionsPlaceholder':
    "per esempio. Mantieni invariata l'API pubblica",
  'autofixPr.dialog.cancel': 'Annulla',
  'autofixPr.dialog.submit': 'Inizia a guardare',
  'autofixPr.dialog.openWatch': 'Orologio aperto',
  'autofixPr.dialog.alreadyWatched':
    'Questa richiesta pull ha già un controllo attivo.',
  'autofixPr.error.workspaceUnavailable':
    "L'area di lavoro selezionata non è disponibile o non è attendibile.",
  'autofixPr.menu.resume': (v) =>
    `Riprendi la visione su PR #${v?.number ?? ''}`,
  'autofixPr.menu.openWatch': (v) =>
    `Orologio PR #${v?.number ?? ''} (${v?.status ?? ''})`,
  'sidebar.prWatchesActive': (v) => `Orologi PR · ${v?.count ?? 0} attivo`,
  'sidebar.prWatchesNeedsHuman': (v) =>
    `Orologi PR · ${v?.count ?? 0} ti aspettano`,
  'scheduledTasks.gate.notRunYet': 'cancello non ancora aperto',
  'scheduledTasks.gate.neverDelivered': 'Mai',
  'scheduledTasks.gate.lastFailed': "l'ultima esecuzione non è riuscita",
  'scheduledTasks.gate.lastBlocked': 'bloccato',
  'scheduledTasks.gate.status': (v) =>
    `silenzioso ×${v?.quiet ?? 0} · ultimo ${v?.delivered ?? 'Mai'} consegnato · ${v?.failures ?? 0} ${v?.failures === 1 ? 'fallimento' : 'fallimenti'}`,
  'scheduledTasks.runKind.gateFailed': 'cancello fallito',
  'scheduledTasks.runKind.gateBlocked': 'cancello bloccato',
  'turnOutputs.filesEdited': (v) => `File ${v?.count ?? 0} modificati`,
  'turnOutputs.imagePreview': "Anteprima dell'immagine",
  'turnOutputs.viewChanges': 'Visualizza le modifiche',
  'turnOutputs.review': 'Cambiamenti',
  'turnOutputs.reviewLatest': 'Visualizza le modifiche recenti ai file',
  'changeOverview.title': 'Cambia panoramica',
  'changeOverview.uncommitted': 'Modifiche senza commit',
  'changeOverview.loading': 'Caricamento modifiche…',
  'changeOverview.notGit': 'Questo area di lavoro non è un repository git.',
  'changeOverview.loadFailed':
    'Impossibile caricare la panoramica delle modifiche. Utilizza Aggiorna per riprovare.',
  'changeOverview.empty': 'Nessun cambiamento in questo ambito.',
  'changeOverview.files': (v) => itPlural(v?.count, 'file', 'file'),
  'changeOverview.prUnavailable':
    'Elenco file non disponibile: impossibile caricarlo. Utilizza Aggiorna per riprovare.',
  'changeOverview.prUnavailableCli':
    "Elenco file non disponibile: la CLI GitHub (gh) non è installata sull'host del daemon.",
  'changeOverview.prUnavailableRoute':
    "Elenco file non disponibile: questo daemon è antecedente al percorso PR dell'elenco file.",
  'changeOverview.refresh': 'Aggiorna',
  'changeOverview.openPr': 'Apri PR',
  'changeOverview.description':
    'File e scala modificati, per unità di consegna.',
  'changeOverview.hiddenFiles': (v) =>
    `…e ${itPlural(v?.count, 'altro file', 'altri file')}`,
  'changeOverview.hiddenCommits': '…e altri commit',
  'codeReview.authoritativeVerdict': 'Verdetto autorevole',
  'codeReview.targetEffort': (v) =>
    `Obiettivo: ${v?.target ?? ''} · Impegno: ${v?.effort ?? ''}`,
  'codeReview.openReport': 'Apri il rapporto Markdown',
  'codeReview.loadingReport': 'Caricamento rapporto Markdown...',
  'codeReview.back': 'Torna alla recensione',
  'codeReview.reviewCounts': 'La revisione conta',
  'codeReview.total': 'Totale',
  'codeReview.confidence': (v) => `${v?.value ?? ''} fiducia`,
  'codeReview.held': 'Tenuto',
  'codeReview.heldByMeasurement': 'Trattenuto da Critico dalla misurazione',
  'codeReview.caps': 'Tappi',
  'codeReview.none': 'Nessuno',
  'codeReview.severity': 'Gravità',
  'codeReview.confidenceLabel': 'Fiducia',
  'codeReview.all': 'Tutti',
  'codeReview.noMatches': 'Nessun risultato corrisponde a questi filtri.',
  'codeReview.source': (v) => `Fonte: ${v?.value ?? ''}`,
  'codeReview.failureScenario': 'Scenario di fallimento',
  'codeReview.witness': 'Testimone',
  'codeReview.suggestedFix': 'Correzione suggerita',
  'codeReview.fixWitness': 'Correggi il testimone',
  'codeReview.outcome': 'Risultato',
  'codeReview.locations': 'Posizioni',
  'codeReview.evidence': 'Prova',
  'codeReview.notLinked': 'non collegato',
  'codeReview.loadErrorTitle':
    'Impossibile visualizzare la revisione del codice',
  'codeReview.loading': 'Caricamento revisione del codice...',
  'codeReview.artifactTruncated':
    "L'elemento di revisione del codice è troncato e non può essere convalidato.",
  'codeReview.reportTruncated': 'Il rapporto Markdown è troncato.',
  'codeReview.unavailable': (v) =>
    `Questa revisione del codice non è più autorevole perché il suo stato dell'artefatto è ${v?.status ?? 'sconosciuto'}. Rigenera la recensione per visualizzarla.`,
  'codeReview.workspaceRequired':
    "Gli elementi di revisione del codice devono essere file dell'area di lavoro leggibili.",
  'sideTask.title': 'Compito secondario',
  'sideTask.description': 'Visualizza o crea attività secondarie',
  'sideTask.new': 'Nuovo',
  'sideTask.create': 'Nuovo compito secondario',
  'sideTask.archiveCompleted': 'Archivio completato',
  'sideTask.archiveUnavailable':
    'È possibile archiviare solo le attività secondarie completate.',
  'webPreview.title': 'Anteprima web',
  'webPreview.openHint': 'Anteprima delle app Web',
  'webPreview.address': 'URL di sviluppo',
  'webPreview.open': 'Apri',
  'webPreview.refresh': "Aggiorna l'anteprima",
  'webPreview.desktop': 'Larghezza della scrivania',
  'webPreview.mobile': 'Larghezza mobile (390 px)',
  'webPreview.external': 'Aperto esternamente',
  'webPreview.frame': 'Cornice di anteprima Web',
  'webPreview.saved': 'Versione salvata',
  'webPreview.savedFrame': 'Versione della pagina Web salvata',
  'webPreview.savedUnavailable':
    'Questa versione salvata manca o è cambiata. Non può essere aperto.',
  'webPreview.savedLoadFailed':
    'Impossibile caricare questa versione salvata. Riprova.',
  'webPreview.page': "Anteprima dell'applicazione",
  'webPreview.empty':
    'Avvia il tuo server di sviluppo, quindi inserisci il suo URL sopra.',
  'webPreview.reachable':
    "Utilizza un indirizzo raggiungibile da questo browser. Per un server remoto, utilizzare l'URL accessibile o un port forwarding esistente.",
  'webPreview.fallback':
    "Pagina vuota? Controlla il server o aprilo esternamente. L'indirizzo e l'aggiornamento utilizzano l'URL di ingresso.",
  'webPreview.live':
    "Pagina in diretta. L'apertura di un collegamento da un messaggio precedente ne mostra il contenuto corrente, non una versione salvata.",
  'webPreview.invalidUrl':
    'Utilizza un indirizzo di sviluppo HTTP/HTTPS separato con un nome host o un indirizzo IPv4, senza credenziali di accesso. Non è possibile visualizzare in anteprima gli indirizzi Web Shell e daemon.',
  'terminal.title': 'terminale',
  'terminal.open': 'Apri un terminale',
  'terminal.notice.exited': (v) =>
    `Processo terminato con codice ${v?.exitCode ?? '?'}`,
  'terminal.notice.error': (v) => `Errore: ${v?.message ?? ''}`,
  'terminal.notice.unknownError': 'Errore sconosciuto',
  'terminal.notice.reconnecting': 'Connessione persa: riconnessione in corso…',
  'terminal.notice.lost': 'Questo terminale non è più disponibile.',
  'terminal.notice.protocolMismatch':
    'Il protocollo del terminale è cambiato; riavviare il daemon e ricaricare questa pagina.',
  'localFiles.title': 'File locali',
  'localFiles.trigger': 'File locali',
  'localFiles.hint':
    "Consente a questa sessione di leggere e scrivere una directory sul tuo computer. I file rimangono sul tuo computer; gli viene inviato solo ciò che l'agente richiede.",
  'localFiles.connect': 'Connetti una directory...',
  'localFiles.reconnect': 'Riconnettiti',
  'localFiles.disconnect': 'Disconnetti',
  'localFiles.openInNewTab': 'Apri in una nuova scheda',
  'localFiles.directory': 'Cartella',
  'localFiles.tools': (v) => `Strumenti ${v?.count ?? 0}`,
  'localFiles.status.idle': 'Non connesso',
  'localFiles.status.connecting': 'Connessione…',
  'localFiles.status.registering': 'Registrazione…',
  'localFiles.status.connected': 'Collegato',
  'localFiles.status.reconnecting': 'Riconnessione…',
  'localFiles.status.heldElsewhere': "Connesso in un'altra scheda",
  'localFiles.status.needsSession': 'In attesa di una sessione',
  'localFiles.status.needsGesture': 'Riconnettiti per continuare',
  'localFiles.status.failed': 'Non riuscito',
  'localFiles.status.unavailable': 'Non disponibile qui',
  'localFiles.status.resolving': 'Risoluzione...',
  'localFiles.needsSessionHint':
    "Inizia prima una sessione. Il bridge si collega esattamente a una sessione, quindi nessun'altra sessione può raggiungere i tuoi file.",
  'localFiles.blocker.insecureContext': (v) =>
    v?.localPort !== void 0
      ? `Questa pagina non è un contesto sicuro, quindi il browser non garantirà l'accesso ai file locali. Servi Web Shell su https o esegui il comando del tunnel SSH copiato e apri http://localhost:${v.localPort}.`
      : "Questa pagina non è un contesto sicuro, quindi il browser non garantirà l'accesso ai file locali. Servi Web Shell su https o inoltra la porta del daemon con SSH e apri http://localhost:<port>.",
  'localFiles.blocker.crossOriginFrame':
    "L'accesso ai file locali è bloccato all'interno di un frame multiorigine. Aprire Web Shell nella propria scheda del browser per connettere una directory.",
  'localFiles.blocker.unsupportedBrowser':
    'Questo browser non dispone di API di accesso al file system. Utilizzare Chrome o Edge per connettere una directory locale.',
  'localFiles.blocker.mobileUnsupported':
    'Questo browser mobile non può montare una directory locale. Utilizza Web Shell su un computer desktop con Chrome o Edge.',
  'localFiles.blocker.mobileInsecureContext':
    "Questa pagina non è un contesto sicuro, quindi il browser non garantirà l'accesso ai file locali. Apri Web Shell su https in Chrome 132+ su Android o utilizza Chrome o Edge su desktop (i browser iOS non supportano l'accesso alla directory).",
  'localFiles.blocker.workspaceIneligible':
    "Lo area di lavoro di questa conversazione non può ospitare una directory locale (area di lavoro non attendibile o attivo). Utilizza invece una sessione in un'area di lavoro regolare e attendibile.",
  'localFiles.blocker.workspaceResolving':
    'Non è ancora noto a quale area di lavoro appartenga questa conversazione.',
  'localFiles.blocker.unsupportedDaemon':
    'Questo daemon non pubblicizza il bridge del filesystem client (client_mcp_over_ws). Avviare il daemon con QWEN_SERVE_CLIENT_MCP_OVER_WS=1 per abilitare i file locali.',
  'localFiles.changeDirectory': 'Cambia directory...',
  'localFiles.session': 'Sessione',
  'localFiles.newSession': 'Nuova sessione',
  'localFiles.retry': 'Riprova',
  'localFiles.copyStartupCommand': 'Copia il comando di avvio',
  'localFiles.copyTunnelCommand': 'Copia il comando del tunnel SSH',
  'localFiles.copied': 'Comando copiato',
  'localFiles.copyFailed': 'Impossibile copiare il comando',
  'localFiles.changeDirectoryFailed':
    'Impossibile modificare la directory. La directory corrente è ancora connessa.',
  'localFiles.changeDirectoryDeferred':
    "Modifica della directory salvata. Ha effetto una volta che l'area di lavoro termina di risolversi; fino ad allora la directory corrente rimane connessa.",
  'localFiles.gestureToast': (v) =>
    v?.name
      ? `La directory locale "${v.name}" deve essere ricollegata. Apri File locali per concedere nuovamente l'accesso.`
      : "I file locali devono essere ricollegati. Apri File locali per concedere nuovamente l'accesso.",
  'files.delete': 'Elimina file',
  'files.deleteTitle': 'Eliminare il file?',
  'files.deleteWarning':
    'Ciò eliminerà definitivamente il file. Questa operazione non può essere annullata.',
  'files.copyRelativePath': 'Copia il percorso relativo',
  'files.copyAbsolutePath': 'Copia il percorso assoluto',
  'files.reference': 'Riferimento',
  'files.title': 'File',
  'files.newFile': 'Nuovo fascicolo',
  'files.newFolder': 'Nuova cartella',
  'files.deleteMenu': 'Elimina',
  'files.deleteFolderTitle': 'Eliminare la cartella?',
  'files.deleteFolderWarning':
    'Questa cartella e tutto il suo contenuto verranno eliminati definitivamente. Questa azione non può essere annullata.',
  'files.deleting': 'Eliminazione…',
  'files.name': 'Nome',
  'files.create': 'Creare',
  'files.creating': 'Creazione…',
  'files.destination': 'Crea dentro',
  'files.invalidName':
    'Inserisci un singolo nome senza barre o caratteri di controllo. “.” e “..” non sono ammessi.',
  'files.uploadTo': 'Rilascia i file da caricare',
  'files.description': "Sfoglia i file dell'area di lavoro",
  'files.filter': 'Filtra file...',
  'files.noMatches': 'Nessuna corrispondenza nei percorsi caricati',
  'files.resizeTree': "Ridimensiona l'anteprima e l'albero del file",
  'files.toggleTree': "Attiva/disattiva l'albero dei file",
  'files.closePreview': "Chiudi l'anteprima del file",
  'files.emptyDirectory': 'Cartella vuota',
  'files.truncated': 'Vengono visualizzate solo le prime 2.000 voci',
  'files.loadFailed': 'Impossibile caricare il browser dei file',
  'files.previewFailed': "Impossibile visualizzare l'anteprima del file",
  'files.previewAttachmentFailed':
    "Impossibile visualizzare l'anteprima dell'allegato",
  'files.reloadUnavailable':
    "Il ricaricamento potrebbe far perdere la connessione o lo stato della pagina host. Chiudi File e riaprilo dopo l'aggiornamento dell'applicazione.",
  'files.close': 'Chiudi file',
  'files.sourceTooLarge':
    "Questo file supera il limite di anteprima dell'origine di 4 MiB. Utilizzare Scarica nel menu File per leggerlo localmente.",
  'activity.title': 'Attività',
  'activity.open': 'Visualizza attività',
  'activity.close': 'Chiudi la visualizzazione delle attività',
  'activity.options': 'Opzioni di attività',
  'activity.display': 'Display',
  'activity.priority': 'Priorità',
  'activity.priorityOption': 'Sezione prioritaria',
  'activity.pinned': 'Appuntato',
  'activity.scheduled': 'Attività pianificate',
  'activity.reset': 'Ripristina le opzioni di visualizzazione',
  'activity.clearRead': 'Chiare chat di lettura',
  'activity.markRead': 'Segna tutto come letto',
  'activity.archive': 'Archivia le chat',
  'activity.archiveTitle': 'Archiviare conversazioni?',
  'activity.archiveDescription': (v) =>
    `Archivia conversazioni prioritarie ${v?.count ?? 0}. Le conversazioni recenti e appuntate separatamente non sono incluse.`,
  'activity.archiveRunning':
    'Il lavoro in corso in queste conversazioni verrà interrotto. Annulla ripristina le conversazioni ma non riavvia il lavoro.',
  'activity.confirmArchive': 'Archivia',
  'activity.confirmStopArchive': 'Interrompi e archivia',
  'activity.cancel': 'Annulla',
  'activity.undo': 'Disfare',
  'activity.result': (v) =>
    `${v?.succeeded ?? 0} riuscito · ${v?.failed ?? 0} fallito`,
  'activity.actionFailed':
    "L'azione è fallita. Le tue conversazioni rimangono disponibili; per favore riprova.",
  'activity.readDone': 'Conversazioni prioritarie contrassegnate come lette.',
  'activity.loading': 'Controllo delle conversazioni…',
  'activity.unavailable': 'Alcune conversazioni non sono disponibili.',
  'activity.retry': 'Riprova',
  'activity.empty': 'Nessuna conversazione richiede attenzione.',
  'activity.recentEmpty': 'Nessuna conversazione recente.',
  'activity.more': 'Mostra altro',
  'activity.previewFailed': 'Anteprima non disponibile',
  'activity.previewRetry': "Riprova l'anteprima",
  'activity.previewTooLarge':
    'Anteprima non disponibile: trascrizione troppo grande',
  'activity.today': 'Oggi',
  'activity.yesterday': 'Ieri',
  'runningCommands.history.succeeded': (v) => `${v?.count} è riuscito`,
  'runningCommands.history.failed': (v) => `${v?.count} non è riuscito`,
  'runningCommands.history.cancelled': (v) => `${v?.count} annullato`,
  'runningCommands.history.unknown': (v) => `${v?.count} sconosciuto`,
  'runningCommands.history.first': 'Vai al primo comando non riuscito',
  'runningCommands.history.poll': (v) =>
    `${v?.waits} ${v?.waits === 1 ? 'Aspettare' : 'aspetta'} · ${v?.checks} ${v?.checks === 1 ? 'controllo' : 'controlli'}`,
  'rightPanel.add': 'Aggiungi pannello',
  'attachment.showPreview': 'Anteprima',
  'attachment.showSource': 'Fonte',
  'attachment.previewUnsupported':
    "L'anteprima non è disponibile per questo tipo di file.",
  'attachment.readFailed': "Impossibile leggere l'allegato.",
  'attachment.loadingFile': 'Caricamento file...',
  'attachment.loadingPreview': 'Caricamento anteprima...',
  'pdf.previousPage': 'Pagina precedente',
  'pdf.nextPage': 'Pagina successiva',
  'pdf.openFull': 'Apri il PDF completo',
  'pdf.page': (v) => `Pagina PDF ${v?.page ?? 1}`,
  'pdf.fileChanged':
    "File modificato durante il caricamento. Riapri l'anteprima per riprovare.",
  'pdf.workerFailed': "Impossibile avviare l'anteprima PDF.",
  'pdf.externalFontMap':
    'Questo PDF necessita di una mappa dei caratteri. Apri il PDF completo per visualizzarlo.',
  'sideTask.creating': 'Creazione attività secondaria…',
  'sideTask.createFailed': "Impossibile creare un'attività secondaria",
  'sideTask.commandsLoadingTimedOut':
    "Le informazioni sul comando non sono ancora disponibili. La richiesta dell'attività secondaria è stata mantenuta e verrà controllata al caricamento.",
  'sideTask.promptFailed':
    "Impossibile inviare la domanda dell'attività secondaria",
  'sideTask.renameFailed':
    "Impossibile assegnare un nome all'attività secondaria",
  'turnOutputs.preview': 'Anteprima',
  'turnOutputs.collapseFiles': 'Comprimi file',
  'turnOutputs.showMoreFiles': (v) => `Mostra ${v?.count ?? 0} più file`,
  'turnOutputs.collapseArtifacts': 'Comprimi gli artefatti',
  'turnOutputs.showMoreArtifacts': (v) =>
    `Mostra ${v?.count ?? 0} altri artefatti`,
  'turnOutputs.previousTurn': 'Turno precedente',
  'turnOutputs.fileCount': (v) => `File ${v?.count ?? 0}`,
  'turnOutputs.openFileTree': "Apri l'albero dei file",
  'turnOutputs.closeFileTree': "Chiudi l'albero dei file",
  'turnOutputs.artifactMissing': "File non trovato nell'area di lavoro",
  'turnOutputs.artifactChanged': 'Modificato da quando è stato registrato',
  'turnOutputs.artifactReference': 'Riferimento',
  'turnOutputs.artifactOversized': 'Oversize',
  'turnOutputs.artifactContentUnavailable': 'Non disponibile',
  'turnOutputs.artifactUnavailable': (v) =>
    v?.path
      ? `File non trovato nell'area di lavoro · ${v.path}`
      : "File non trovato nell'area di lavoro",
  'sidebar.label': "Barra laterale dell'area di lavoro",
  'sidebar.home': 'Casa',
  'sidebar.channelSettings': 'Impostazioni',
  'sidebar.liveSettings': 'Impostazioni',
  'sidebar.liveSettingsUnavailable':
    'Le impostazioni live non sono disponibili su questo server.',
  'sidebar.more': 'Di più',
  'sidebar.navigation': 'Navigazione principale',
  'sidebar.toggleMenu': 'Cambia menu',
  'sidebar.newChat': 'Nuova chiacchierata',
  'sidebar.newTask': 'Nuova sessione',
  'sidebar.overloadPaused': 'Sistema sovraccarico: nuove attività sospese',
  'sidebar.overloadDetail': (v) =>
    `Rapporto di carico host ${v?.['ratio'] ?? '?'}, loop eventi p99 ${v?.['lag'] ?? '?'} ms (${v?.['reason'] ?? 'sconosciuto'}). Le nuove attività riprendono quando il carico diminuisce.`,
  'sidebar.newWorktreeTask': "Nuova sessione dell'worktree",
  'sidebar.moveWorkspaceUp': 'Vai su',
  'sidebar.moveWorkspaceDown': 'Spostati giù',
  'sidebar.plugins': 'Plugin',
  'sidebar.channels': 'Canali',
  'sidebar.channelEvents': 'Eventi del canale',
  'sidebar.sessionSource': 'Origine della sessione',
  'sidebar.archiveSessionSource': 'Origine della sessione archiviata',
  'sidebar.sessionSource.tasks': 'Attività',
  'sidebar.sessionSource.channels': 'Canali',
  'sidebar.channelType.other': 'Altri canali',
  'sidebar.live': 'Vivere',
  'sidebar.liveVoicePending': 'Chat vocale',
  'sidebar.project': 'Aree di lavoro',
  'sidebar.pinnedSessions': 'Appuntato',
  'sidebar.sessionSort': 'Ordina le sessioni',
  'sidebar.sessionDisplay': 'Opzioni di visualizzazione',
  'sidebar.rowLayout': 'Disposizione della sessione',
  'sidebar.compactRows': 'Compatto',
  'sidebar.detailedRows': 'Dettagliato',
  'sidebar.groupBy': 'Raggruppa per',
  'sidebar.groupWorkspace': 'Area di lavoro',
  'sidebar.groupActivityDate': "Data dell'attività",
  'sidebar.groupThisWeek': 'Questa settimana',
  'sidebar.groupLast30Days': 'Ultimi 30 giorni',
  'sidebar.groupOlder': 'Più vecchio',
  'sidebar.recentConversations': 'Conversazioni recenti',
  'sidebar.sortBy': 'Ordina per',
  'sidebar.sortActivity': 'Attività recente',
  'sidebar.sortQuestion': 'Ultima domanda',
  'sidebar.workspaceFilter': 'Area di lavoro',
  'sidebar.filterAll': 'Tutti',
  'sidebar.restoreDefaults': 'Ripristina le impostazioni predefinite',
  'sidebar.recentSessions': 'Recente',
  'sidebar.standalonePinUnavailable':
    'Il blocco di sessioni senza area di lavoro non è ancora supportato.',
  'sidebar.workspaceSelectLabel': 'Area di lavoro',
  'sidebar.noWorkspace': 'Nessuno area di lavoro',
  'sidebar.liveSessions': 'Sessioni dal vivo',
  'sidebar.noWorkspaceSessions': 'Sessioni senza area di lavoro',
  'sidebar.copySessionId': 'Copia ID sessione',
  'sidebar.copySessionIdFailed': "Impossibile copiare l'ID sessione",
  'sidebar.sessionIdCopied': 'ID sessione copiato',
  'sidebar.copySessionLink': 'Copia il collegamento alla sessione',
  'sidebar.sessionLinkCopied': 'Collegamento alla sessione copiato',
  'sidebar.sessionLinkCopyFailed':
    'Impossibile copiare il collegamento della sessione',
  'sidebar.actionBusy': 'Azione in corso',
  'sidebar.pullRequests': 'Tirare le richieste',
  'sidebar.sessionDetails': 'Dettagli della sessione',
  'sidebar.workspaceUntrusted': 'non attendibile',
  'sidebar.manageWorkspaces': 'Gestisci gli aree di lavoro...',
  'sidebar.collapseAllWorkspaces': 'Comprimi tutte le aree di lavoro',
  'sidebar.expandAllWorkspaces': 'Espandi tutti gli aree di lavoro',
  'sidebar.workspaceOrderError':
    "Impossibile caricare o salvare l'ordine dell'area di lavoro. Ricarica e riprova.",
  'sidebar.workspaceReadOnly': 'sola lettura',
  'sidebar.workspaceTrustToOpen':
    'Considera attendibile questo area di lavoro per aprire la sessione.',
  'sidebar.addWorkspace': 'Aggiungi area di lavoro',
  'sidebar.newWorkspace': 'Nuovo area di lavoro',
  'sidebar.startFromScratch': 'Inizia da zero',
  'sidebar.useExistingFolder': 'Utilizza una cartella esistente...',
  'sidebar.scratchOutcomeUnknownTitle':
    "Controlla la creazione dell'area di lavoro",
  'sidebar.scratchOutcomeUnknown':
    "La risposta del daemon è stata interrotta. Controlla l'elenco delle aree di lavoro aggiornate prima di creare un'altra area di lavoro.",
  'sidebar.scratchOutcomeRefresh': "Aggiorna l'elenco delle aree di lavoro",
  'sidebar.scratchOutcomeAcknowledge':
    "Ho controllato l'elenco delle aree di lavoro",
  'sidebar.addWorkspaceTitle': 'Aggiungi area di lavoro',
  'sidebar.addWorkspacePath': 'Percorso della directory',
  'sidebar.addWorkspaceBrowse': 'Sfoglia...',
  'sidebar.addWorkspaceBrowsing': 'Scelta della directory...',
  'sidebar.addWorkspaceBrowseError':
    'Impossibile aprire il selettore cartelle. Inserisci invece un percorso assoluto.',
  'sidebar.addWorkspaceDisplayName': 'Nome visualizzato (facoltativo)',
  'sidebar.addWorkspaceDisplayNameHint':
    "Mostrato in Web Shell; il percorso della directory rimane l'identità dell'area di lavoro.",
  'sidebar.addWorkspaceRegister': 'Aggiungi area di lavoro',
  'sidebar.addWorkspaceCancel': 'Annulla',
  'sidebar.addWorkspaceError': "Impossibile aggiungere l'area di lavoro",
  'sidebar.addWorkspaceBusyError':
    "È in corso un'altra operazione dell'area di lavoro",
  'sidebar.addWorkspacePersistenceError':
    "Il daemon non ha confermato la registrazione permanente dell'area di lavoro",
  'sidebar.addWorkspaceRefreshError':
    "Area di lavoro aggiunta, ma non è stato possibile aggiornare l'elenco delle aree di lavoro",
  'sidebar.addWorkspaceAbsError':
    "Inserisci un percorso assoluto o un URL dell'area di lavoro SSH.",
  'sidebar.addWorkspaceHint':
    "Inserisci un percorso assoluto locale o ssh://user@host/absolute/project. SSH richiede l'autenticazione della chiave, una chiave host attendibile e Python 3 sul computer remoto. Anche i comandi della shell richiedono Bash; Qwen non è richiesto lì.",
  'sidebar.addWorkspaceSuggestions': 'Suggerimenti per la directory',
  'sidebar.addWorkspacePersist': 'Conserva dopo il riavvio del daemon',
  'sidebar.addWorkspacePersistHint':
    'Mantieni la registrazione di questa area di lavoro nella configurazione del daemon.',
  'sidebar.addWorkspaceAdding': 'Aggiunta…',
  'sidebar.addWorkspaceSource': 'Fonte',
  'sidebar.addWorkspaceSourceDirectory': 'Directory esistente',
  'sidebar.addWorkspaceSourceGit': 'Deposito Git',
  'sidebar.gitCloneUrl': "URL dell'archivio",
  'sidebar.gitCloneUrlPlaceholder': 'https://github.com/org/repo.git',
  'sidebar.gitCloneUrlHint':
    "URL pubblici, indirizzi di agenti SSH e URL che trasportano il proprio token. Il daemon passa il token a Git e non lo scrive mai nel repository clonato; Le credenziali Git configurate sull'host non vengono utilizzate.",
  'sidebar.gitCloneTarget': 'Clona in',
  'sidebar.gitCloneTargetPlaceholder': '/absolute/percorso/per/nuovo/repo',
  'sidebar.gitCloneTargetHint':
    'Un percorso assoluto che ancora non esiste. La sua directory principale deve già esistere.',
  'sidebar.gitCloneTargetSuggestHint':
    'Digitare un percorso principale da scegliere dalle relative sottocartelle.',
  'sidebar.gitCloneSubmit': 'Clona e aggiungi',
  'sidebar.gitCloneProgress': (vars) => `Clonazione... ${vars?.percent}%`,
  'sidebar.gitCloneProgressLabel': 'Clona i progressi',
  'sidebar.gitCloneCancel': 'Annulla clonazione',
  'sidebar.gitCloneCancelled': 'Clonazione annullata.',
  'sidebar.gitCloneFailed': 'Clonazione non riuscita',
  'sidebar.gitCloneInvalidInput':
    'Inserisci un URL Git e un percorso di destinazione assoluto.',
  'sidebar.gitCloneInvalidTarget': 'Immettere un percorso target assoluto.',
  'sidebar.gitCloneUnknown':
    "Impossibile confermare il risultato del clone. Controlla l'elenco delle aree di lavoro prima di clonare nuovamente.",
  'sidebar.gitCloneJobGone':
    "Questo lavoro di clonazione non è più disponibile, quindi il suo risultato non può essere confermato. Controlla l'elenco delle aree di lavoro o se la destinazione esiste prima di clonare nuovamente.",
  'sidebar.gitCloneRecheck': 'Ricontrollare',
  'sidebar.gitCloneBack': 'Indietro',
  'sidebar.gitCloneRegisterRetry': (vars) =>
    `Clonato in ${vars?.path}. Invia per registrarlo.`,
  'workspaceHost.source': 'Origine cartella',
  'workspaceHost.thisComputer': 'Questo computer',
  'workspaceHost.folderOn': (vars) => `Cartella su ${vars?.address}`,
  'workspaceHost.folderOnThisComputer': 'Cartella su questo computer',
  'workspaceHost.browseHint':
    'Scegli una cartella qui sotto o digita un percorso assoluto.',
  'workspaceHost.parent': 'Cartella principale',
  'workspaceHost.addFolder': 'Aggiungi questa cartella',
  'workspaceHost.noFolders': 'Nessuna sottocartella in questa directory.',
  'workspaceHost.folderListError':
    'Impossibile leggere le cartelle da questo computer. Controlla il percorso o la connessione.',
  'workspaceHost.navigationUnavailable':
    "L'archiviazione del browser non è disponibile, quindi il flusso della cartella remota non può continuare in sicurezza.",
  'workspaceHost.unsupported':
    "Questo computer non supporta l'aggiunta di aree di lavoro.",
  'workspaceHost.loadingFolders': 'Caricamento di cartelle da questo computer…',
  'workspaceHost.connectionError':
    "Impossibile caricare le funzionalità dell'area di lavoro da questo computer.",
  'workspaceDirectories.title': "Directory dell'area di lavoro",
  'workspaceDirectories.description':
    "Gli strumenti possono leggere e modificare queste directory oltre alla radice dell'area di lavoro. Le nuove sessioni ereditano questo elenco.",
  'workspaceDirectories.warning':
    "L'aggiunta di una directory amplia l'accesso ai file oltre la radice dell'area di lavoro. Aggiungi solo le directory di cui ti fidi.",
  'workspaceDirectories.primary': 'Primario',
  'workspaceDirectories.empty': 'Nessuna directory aggiuntiva.',
  'workspaceDirectories.add': 'Aggiungi directory',
  'workspaceDirectories.addTitle': 'Aggiungi directory allo area di lavoro',
  'workspaceDirectories.addSubmit': 'Aggiungi directory',
  'workspaceDirectories.pathHint':
    'Immettere un percorso assoluto sulla macchina che esegue questo area di lavoro.',
  'workspaceDirectories.remove': 'Rimuovi la directory',
  'workspaceDirectories.loading': 'Caricamento directory…',
  'workspaceDirectories.loadFailed':
    "Impossibile caricare le directory dell'area di lavoro.",
  'workspaceDirectories.removeFailed': 'Impossibile rimuovere la directory',
  'sidebar.removeWorkspace': "Rimuovere l'area di lavoro",
  'sidebar.workspaceActions': "Azioni dell'area di lavoro",
  'sidebar.renameWorkspace': 'Rinominare…',
  'sidebar.renameWorkspaceTitle': "Rinominare l'area di lavoro",
  'sidebar.workspaceNamePrompt': 'Nome da visualizzare',
  'sidebar.workspaceNameHint':
    'Lascia vuoto per mostrare il nome della cartella.',
  'sidebar.workspaceNameInvalid':
    'I nomi non possono contenere caratteri di controllo.',
  'sidebar.renameWorkspaceFailed': "Impossibile rinominare l'area di lavoro",
  'sidebar.copyWorkspacePath': 'Copia percorso',
  'sidebar.copyWorkspacePathFailed':
    "Impossibile copiare il percorso dell'area di lavoro",
  'sidebar.openWorkspaceFolder': 'Apri cartella',
  'sidebar.openWorkspaceFolderFailed':
    "Impossibile aprire la cartella dell'area di lavoro",
  'sidebar.openWorkspaceFolderOpened':
    "Ha aperto la cartella dell'area di lavoro",
  'sidebar.openWorkspaceTerminal': 'Terminale aperto',
  'sidebar.openWorkspaceTerminalFailed': 'Impossibile aprire un terminale',
  'sidebar.openWorkspaceTerminalOpened':
    "Aperto un terminale nell'area di lavoro",
  'sidebar.manageWorkspace': 'Gestisci',
  'sidebar.trustWorkspace': 'Fidati dello area di lavoro',
  'sidebar.trustingWorkspace': 'Fidarsi…',
  'sidebar.reloadWorkspace': 'Ricarica il tempo di esecuzione',
  'sidebar.reloadWorkspaceFailed':
    "Impossibile ricaricare il runtime dell'area di lavoro",
  'sidebar.workspaceCount': (v) => `Aree di lavoro ${v?.count ?? 0}`,
  'sidebar.sessionsRunning': (v) =>
    `${itPlural(v?.count, 'sessione', 'sessioni')} in esecuzione`,
  'sidebar.sessionsAttention': (v) =>
    `${itPlural(v?.count, 'sessione', 'sessioni')} in attesa di una tua risposta`,
  'sidebar.sessionsTotal': (v) =>
    `${v?.count ?? 0}${v?.truncated ? '+' : ''} ${Number(v?.count) === 1 && !v?.truncated ? 'sessione' : 'sessioni'}`,
  'sidebar.overview.sessions': 'Sessioni',
  'sidebar.overview.mcp': 'MCP',
  'sidebar.overview.skills': 'Competenze',
  'sidebar.overview.extensions': 'Estensioni',
  'sidebar.overview.channels': 'Canali',
  'sidebar.overview.context': 'Contesto',
  'sidebar.overview.hooks': 'Hook',
  'sidebar.overview.settings': 'Impostazioni',
  'sidebar.overview.mcpDetail': (v) =>
    `${v?.connected ?? 0} di ${v?.configured ?? 0} collegato` +
    (Number(v?.failed) > 0 ? `, ${v?.failed} non è riuscito` : '') +
    (Number(v?.disabled) > 0 ? `, ${v?.disabled} disabilitato` : ''),
  'sidebar.overview.skillsDetail': (v) =>
    `${v?.enabled ?? 0} di ${v?.total ?? 0} abilitato`,
  'sidebar.overview.extensionsDetail': (v) =>
    `${v?.active ?? 0} di ${v?.total ?? 0} attivo`,
  'sidebar.overview.channelsDetail': (v) =>
    `${v?.connected ?? 0} di ${v?.configured ?? 0} collegato` +
    (Number(v?.failed) > 0 ? `, ${v?.failed} non è riuscito` : ''),
  'sidebar.overview.contextDetail': (v) =>
    `${v?.files ?? 0} file di contesto, ${v?.rules ?? 0} ${Number(v?.rules) === 1 ? 'regola' : 'regole'}`,
  'sidebar.overview.hooksDetail': (v) => `${v?.count ?? 0} hook`,
  'sidebar.overview.hooksDisabled': (v) =>
    `${v?.count ?? 0} hook (disattivati)`,
  'sidebar.overview.hooksUntrusted': (v) =>
    `${v?.count ?? 0} hook, ${v?.untrusted ?? 0} non caricati (cartella non attendibile). Abilita security.folderTrust.enabled e considera attendibile la cartella, oppure esegui qwen in modo interattivo per esaminarla.`,
  'sidebar.overview.hooksBroken': (v) =>
    `${v?.count ?? 0} hook, ${v?.broken ?? 0} non funzionanti. Apri la gestione degli hook per disattivarli o correggerli.`,
  'sidebar.overview.openFacet': (v) =>
    `Gestisci ${v?.facet ?? ''} per ${v?.workspace ?? ''}: ${v?.detail ?? ''}`,
  'sidebar.forceRemoveWorkspace': 'Forza la rimozione',
  'sidebar.removeWorkspaceTitle': "Rimuovere l'area di lavoro",
  'sidebar.removeWorkspaceConfirm': (v) =>
    `Rimuovere il runtime e la registrazione persistente per "${v?.['name'] ?? ''}"? File, impostazioni e cronologia delle sessioni non verranno eliminati.`,
  'sidebar.removeWorkspaceBusy': (v) =>
    `"${v?.['name'] ?? ''}" ha ancora risorse di runtime attive. La rimozione forzata li terminerà.`,
  'sidebar.removeWorkspaceCurrentSession':
    "Passa a un'altra area di lavoro o chiudi la sessione corrente prima di forzare la rimozione.",
  'sidebar.removeWorkspaceInProgress':
    "Un altro client sta già rimuovendo questo area di lavoro. Aggiorna al termine dell'operazione.",
  'sidebar.removeWorkspaceError': "Impossibile rimuovere l'area di lavoro",
  'sidebar.removeWorkspaceSessions': (v) => `Sessioni: ${v?.count ?? 0}`,
  'sidebar.removeWorkspacePrompts': (v) => `Prompt attivi: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceStarts': (v) =>
    `Avvio della sessione in sospeso: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceConnections': (v) =>
    `Connessioni ACP: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceMemoryTasks': (v) =>
    `Compiti di memoria: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceWorkers': (v) =>
    `Lavoratori del canale: ${v?.count ?? 0}`,
  'sidebar.removeWorkspaceVoiceSessions': (v) =>
    `Sessioni vocali: ${v?.count ?? 0}`,
  'sidebar.noSessions': 'Nessuna sessione.',
  'sidebar.untitledSession': 'Sessione senza titolo',
  'user.sentFrom': (v) => `Da ${v?.workspace ?? ''} · ${v?.session ?? ''}`,
  'user.sentTo': (v) => `A ${v?.workspace ?? ''} · ${v?.session ?? ''}`,
  'sidebar.projectFallback': 'Area di lavoro',
  'sidebar.sessionsOverview': 'Panoramica della sessione',
  'sidebar.splitView': 'Vista divisa',
  'sidebar.addToSplitView': 'Aggiungi alla vista divisa',
  'sidebar.splitAtCapacity': (v) =>
    `La visualizzazione divisa mostra già le sessioni ${v?.max ?? 6}: chiudi un riquadro per aggiungerne un altro`,
  'sidebar.splitAlreadyOpen':
    'Questa sessione è già aperta in visualizzazione divisa',
  'sidebar.splitCurrentDisabled':
    'Non è possibile aggiungere la sessione corrente mentre la visualizzazione divisa è chiusa',
  'sidebar.settings': 'Impostazioni',
  'update.button': 'Aggiornamento',
  'update.restarting': 'Riavvio…',
  'update.readyTitle': (v) => `Aggiorna a v${v?.version} e riavvia`,
  'update.manualTitle': (v) => `Aggiornamento a v${v?.version} (manuale)`,
  'update.manualHint':
    "Questa installazione non può essere aggiornata da Web Shell. Guida all'aggiornamento:",
  'update.failed':
    "Impossibile completare l'aggiornamento. Controllare la connessione al servizio e riprovare.",
  'sidebar.daemonStatus': 'Stato del daemon',
  'sidebar.scheduledTasks': 'Attività pianificate',
  'sidebar.workflows': 'Flussi di lavoro',
  'sidebar.goals': 'Obiettivi',
  'sidebar.prWatches': 'Orologi PR',
  'sidebar.themeLight': 'Passa al tema chiaro',
  'sidebar.themeDark': 'Passa al tema scuro',
  'sidebar.collapse': 'Comprimi',
  'sidebar.expand': 'Espandi',
  'sidebar.showAllSessions': 'Mostra tutto',
  'sidebar.showMoreSessions': (v) => `Mostra altro ${v?.['count'] ?? 0}`,
  'sidebar.subSessions': (v) =>
    itPlural(v?.['count'], 'sottosessione', 'sottosessioni'),
  'sidebar.parentSession': 'Sessione genitoriale',
  'sidebar.parentSessionNamed': (v) => `Genitore: ${v?.['name'] ?? ''}`,
  'sidebar.subSessionStatusError': 'Errore',
  'sidebar.collapseProject': "Comprimi l'area di lavoro",
  'sidebar.expandProject': 'Espandi lo area di lavoro',
  'sidebar.search': 'Sessioni di ricerca',
  'sidebar.searchPlaceholder': 'Sessioni di ricerca',
  'sidebar.searchResults': 'Sessioni',
  'sidebar.searchLoading': 'Ricerca sessioni…',
  'sidebar.searchEmpty': 'Nessuna sessione trovata',
  'sidebar.searchEmptyHint':
    'Prova un titolo diverso o una frase da una conversazione.',
  'sidebar.searchRecentEmpty':
    'Le tue sessioni recenti verranno visualizzate qui.',
  'sidebar.searchPartialFailure': 'Impossibile cercare alcune sessioni.',
  'sidebar.searchStageMetadata': 'Titoli, filiali e PR corrispondenti',
  'sidebar.searchStageContent': 'Ricerca di conversazioni',
  'sidebar.searchWorkspaceProgress': (v) =>
    `Aree di lavoro ${v?.['completed'] ?? 0}/${v?.['total'] ?? 0}`,
  'sidebar.searchFileProgress': (v) =>
    `File ${v?.['scanned'] ?? 0}/${v?.['total'] ?? 0}`,
  'sidebar.searchStop': 'Interrompi',
  'sidebar.searchStopped': 'La ricerca è stata interrotta.',
  'sidebar.searchTimedOut':
    'Per alcune aree di lavoro è scaduto il timeout, quindi i risultati sono parziali.',
  'sidebar.searchTruncated':
    'Vengono cercate solo le 200 sessioni più recenti per area di lavoro.',
  'sidebar.searchScopeAll': 'Tutti gli aree di lavoro',
  'sidebar.searchScopeCurrent': 'Area di lavoro corrente',
  'sidebar.searchNavigate': 'Navigare',
  'sidebar.searchOpen': 'Apri',
  'sidebar.rename': 'Rinomina',
  'sidebar.branch': 'Chiacchierata in filiale',
  'sidebar.export': 'Esporta il record della conversazione',
  'sidebar.exportFailed': 'Impossibile esportare la sessione',
  'sidebar.delete': 'Elimina',
  'sidebar.archive': 'Archivia',
  'sidebar.unarchive': 'Ripristinare',
  'sidebar.moreActions': 'Più azioni',
  'sidebar.archiveCurrentDisabled':
    'La sessione corrente non può essere archiviata',
  'sidebar.archiveRunningDisabled':
    "Non è possibile archiviare una sessione in esecuzione; l'archiviazione ne interromperebbe il lavoro",
  'sidebar.deleteRunningDisabled':
    "Non è possibile eliminare una sessione con lavoro in background; l'eliminazione lo fermerebbe",
  'sidebar.archivedTitle': 'Archiviate',
  'sidebar.standaloneLoadFailed':
    'Impossibile caricare le conversazioni recenti',
  'sidebar.standaloneActionFailed': 'Azione di conversazione non riuscita',
  'sidebar.standaloneDeleteConfirm':
    'Eliminare questa conversazione e i suoi file privati?',
  'sidebar.standaloneCleanupPending':
    'La conversazione è stata eliminata. La pulizia dei file privati ​​terminerà automaticamente.',
  'sidebar.archivedEmpty': 'Nessuna sessione archiviata.',
  'sidebar.archiveFailed': 'Impossibile archiviare la sessione',
  'sidebar.unarchiveFailed': 'Impossibile ripristinare la sessione',
  'sidebar.loadFailed':
    'Impossibile caricare le sessioni. Fare clic per riprovare.',
  'sidebar.renameFailed': 'Impossibile rinominare la sessione',
  'sidebar.renameAiSuggest': 'Genera titolo con AI',
  'sidebar.renameAiSuggesting': 'Generazione titolo…',
  'sidebar.renameAiSuggestEmpty':
    'Conversazione insufficiente per generare un titolo',
  'sidebar.renameAiSuggestTooLarge':
    'La conversazione è troppo grande per generare un titolo',
  'sidebar.renameAiSuggestFailed': 'Impossibile generare il titolo',
  'sidebar.deleteFailed': 'Impossibile eliminare la sessione',
  'sidebar.newSessionFailed': 'Impossibile creare una nuova sessione',
  'sidebar.switchFailed': 'Impossibile cambiare sessione',
  'sidebar.currentDeleteDisabled':
    'La sessione corrente è in esecuzione e non può essere eliminata',
  'sidebar.currentStandaloneDeleteDisabled':
    "Apri prima un'altra chat per eliminare la sessione corrente senza area di lavoro",
  'sidebar.deleteConfirmDescription': (v) =>
    `Eliminare "${v?.['name'] ?? ''}"? Questa operazione non può essere annullata.`,
  'sidebar.clients': (v) => `Cliente/i ${v?.count ?? 0}`,
  'sidebar.running': 'In esecuzione',
  'sidebar.activeWork': 'Lavoro attivo',
  'sidebar.activityUnknown': 'Attività in background sconosciuta',
  'sidebar.waitingForApproval': 'In attesa di approvazione',
  'sidebar.waitingForApprovalShort': 'Approvazione',
  'sidebar.sessionPr': (v) => `Richiesta pull n. ${v?.number ?? ''}`,
  'sidebar.sessionPrMultiple': (v) =>
    `Richiesta pull n. ${v?.number ?? ''} (${v?.count ?? 0} totale)`,
  'sidebar.sessionGoal': (v) =>
    `Obiettivo: ${v?.status ?? ''} — ${v?.objective ?? ''}`,
  'sidebar.sessionPrStateMerged': 'Uniti',
  'sidebar.sessionPrStateClosed': 'Chiuso',
  'sidebar.sessionIssue': (v) => `Numero #${v?.number ?? ''}`,
  'sidebar.sessionIssueStateCompleted': 'Completato',
  'sidebar.sessionIssueStateNotPlanned': 'Non pianificato',
  'sidebar.userInputNeeded': "È necessario l'input dell'utente",
  'sidebar.userInputNeededShort': 'Input',
  'sidebar.continuationNeeded': "È necessario continuare l'esecuzione",
  'sidebar.continuationNeededShort': 'Continua',
  'sidebar.completedUnread': 'Finito',
  'sidebar.pin': 'Spillo',
  'sidebar.selectSessions': 'Seleziona sessioni',
  'sidebar.exitSelection': 'Esci dalla selezione',
  'sidebar.selectedSessions': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'sessione' : 'sessioni'} selezionato`,
  'sidebar.selectAll': 'Seleziona tutto',
  'sidebar.deselectAll': 'Deseleziona tutto',
  'sidebar.selectAllInWorkspace': (v) =>
    `Seleziona tutte le sessioni visibili in ${v?.['name'] ?? ''}`,
  'sidebar.deselectAllInWorkspace': (v) =>
    `Deseleziona tutte le sessioni visibili in ${v?.['name'] ?? ''}`,
  'sidebar.bulkDeleteConfirmTitle': (v) =>
    v?.count === 1
      ? 'Eliminare 1 sessione?'
      : `Eliminare le sessioni ${v?.count ?? 0}?`,
  'sidebar.bulkDeleteConfirmDescription': (v) =>
    v?.count === 1
      ? '1 sessione selezionata e la relativa cronologia delle conversazioni verranno eliminate definitivamente. Questa operazione non può essere annullata.'
      : `${v?.count ?? 0} le sessioni selezionate e la relativa cronologia delle conversazioni verranno eliminate definitivamente. Questa operazione non può essere annullata.`,
  'sidebar.bulkDeleteIncludesCurrent':
    "Include la conversazione corrente, che verrà chiusa dopo l'eliminazione.",
  'sidebar.bulkDeleteSkippedNote': (v) =>
    v?.count === 1
      ? '1 sessione selezionata è in esecuzione o non può essere eliminata e verrà saltata.'
      : `${v?.count ?? 0} le sessioni selezionate sono in esecuzione o non possono essere eliminate e verranno saltate.`,
  'sidebar.unpin': 'Sblocca',
  'sidebar.sessionGroup': 'Gruppo',
  'sidebar.moveToWorkspace': "Spostati nell'area di lavoro...",
  'sidebar.moveToWorkspaceHint':
    "La conversazione continua nell'area di lavoro prescelta e lì vengono eseguiti i suoi strumenti. Lascia i gruppi di questo area di lavoro.",
  'sidebar.moveToWorkspaceFailed': 'Impossibile spostare la sessione',
  'sidebar.moveRunningDisabled':
    'Attendi il completamento della sessione prima di spostarla',
  'sidebar.groupFilter': 'Gruppo di sessione',
  'sidebar.groupAll': 'Tutti',
  'sidebar.groupPinned': 'Appuntato',
  'sidebar.groupUngrouped': 'Non raggruppato',
  'sidebar.groupRecent': 'Recente',
  'sidebar.groupCreate': 'Crea gruppo',
  'sidebar.groupRename': 'Rinominare il gruppo',
  'sidebar.groupDelete': 'Elimina gruppo',
  'sidebar.groupColor': 'Colore del gruppo',
  'sidebar.groupNamePrompt': 'Nome del gruppo',
  'sidebar.groupDeleteConfirm': (v) =>
    `Eliminare il gruppo "${v?.['name'] ?? ''}"?`,
  'sidebar.groupsLoadFailed': 'Impossibile caricare i gruppi di sessioni',
  'sidebar.groupCreateFailed': 'Impossibile creare il gruppo',
  'sidebar.groupAssignFailedAfterCreate':
    'Gruppo creato, ma impossibile spostare la sessione al suo interno',
  'sidebar.groupUpdateFailed': 'Impossibile aggiornare il gruppo',
  'sidebar.groupDeleteFailed': 'Impossibile eliminare il gruppo',
  'sidebar.organizationFailed':
    "Impossibile aggiornare l'organizzazione della sessione",
  'sidebar.groupColor.red': 'Rosso',
  'sidebar.groupColor.orange': 'Arancia',
  'sidebar.groupColor.yellow': 'Giallo',
  'sidebar.groupColor.green': 'Verde',
  'sidebar.groupColor.blue': 'Blu',
  'sidebar.groupColor.purple': 'Viola',
  'sidebar.groupColor.custom': 'Costume…',
  'sidebar.groupColor.picker': 'Scegli il colore del gruppo personalizzato',
  'sidebar.groupColor.hex': 'Colore esadecimale',
  'sidebar.groupColor.invalid':
    'Inserisci un colore esadecimale a sei cifre come #416ef5.',
  'quickKeys.retry': 'Nuovo tentativo fallito',
  'error.unsupportedTheme':
    'Tema non supportato. Utilizzare /theme chiaro o /theme scuro.',
  'queue.delete': 'Elimina',
  'queue.edit': 'Modifica',
  'queue.insert': 'Inserire',
  'queue.cleared': 'Coda cancellata.',
  'queue.deleteTip': 'Rimuovi dalla coda',
  'queue.editTip': 'Rimuovi dalla coda e modifica di nuovo',
  'queue.submitting': 'Invio...',
  'queue.midTurnQueued': 'In coda...',
  'queue.serverQueued': 'In coda sul server...',
  'queue.editing': 'Modifica...',
  'queue.inserting': 'Inserimento...',
  'queue.removing': 'Aggiornamento...',
  'queue.submittingDisabled': 'Invio messaggio in coda...',
  'queue.summaryEditDisabled':
    'Questo riepilogo della coda ripristinata non può recuperare i suoi allegati originali.',
  'queue.admissionUnknown':
    'La consegna è incerta. Controlla la sessione prima di riprovare.',
  'queue.commandBlocked':
    'I comandi barra non possono essere messi in coda mentre è in corso un turno.',
  'queue.commandGoalBlocked':
    'I comandi barra non sono disponibili mentre un obiettivo possiede la sessione o il suo stato è in fase di caricamento.',
  'queue.shellQueued':
    'Comando Shell in coda: verrà eseguito al termine del turno corrente.',
  'queue.shellDropped': (v) => {
    const count = v?.count ?? 0;
    return count === 1
      ? '1 comando shell in coda non verrà eseguito.'
      : `I comandi shell in coda ${count} non verranno eseguiti.`;
  },
  'queue.queueFailed': 'Impossibile mettere in coda il messaggio',
  'queue.attachmentCleanupFailed':
    'Impossibile eliminare gli allegati caricati',
  'queue.deleteFailed': 'Impossibile spostare il messaggio fuori dalla coda',
  'queue.editFailed': 'Impossibile modificare il messaggio in coda',
  'queue.insertFailed': 'Impossibile inserire il messaggio in coda',
  'queue.insertTip': 'Inserisci nel turno corrente',
  'queue.insertCommandDisabled':
    'Non è possibile inserire comandi a metà turno',
  'queue.sendNow': 'Invia ora',
  'queue.sendAll': 'Invia tutto adesso',
  'queue.thisTurn': 'Questo turno',
  'queue.midTurnCount': (v) => `${v?.count} in coda per questo turno`,
  'queue.sendNowTip':
    'Invia subito i messaggi in coda. Potrebbe interrompere la risposta o gli strumenti correnti. I comandi shell idonei continuano in background.',
  'queue.sendNowFailed': 'Impossibile inviare i messaggi in coda adesso',
  'queue.dragToReorder': 'Trascina per riordinare',
  'queue.reorderFailed': 'Impossibile riordinare i messaggi in coda',
  'queue.footer':
    "Premi ↑ per modificare l'ultimo messaggio in coda · Esc per cancellare la coda",
  'queue.imageCount': (v) => `(+immagini ${v?.count ?? 0})`,
  'queue.fileCount': (v) => `(+file ${v?.count ?? 0})`,
  'queue.more': (v) => `... (+${v?.count ?? 0} altro)`,
  'help.builtIn': 'Comandi integrati',
  'help.commandCount': (v) => `Comandi ${v?.count ?? 0}`,
  'help.commandMeta.builtIn': 'integrato',
  'help.commandMeta.custom': 'costume',
  'help.commandMeta.subcommands': (v) => `Sottocomandi ${v?.count ?? 0}`,
  'help.commandsIntro': 'Sfoglia i comandi integrati:',
  'help.customGroup': 'Personalizzazioni, competenze, plugin, MCP',
  'help.customIntro':
    'Sfoglia i comandi personalizzati, abilità, plug-in e MCP:',
  'help.empty': 'Nessun comando è attualmente disponibile.',
  'help.emptyCustom':
    'Nessun comando personalizzato è attualmente disponibile.',
  'help.footer':
    'Tab/Shift+Tab per cambiare scheda · ↑/↓ o PgUp/PgDn per scorrere · Esc per chiudere',
  'help.intro':
    'Qwen Code comprende la tua base di codice, apporta modifiche con la tua autorizzazione ed esegue comandi direttamente dal tuo terminale.',
  'help.section.shortcuts': 'Scorciatoie',
  'help.search': 'Comandi di ricerca',
  'help.shortcut.addContext': 'Aggiungi file o cartelle come contesto',
  'help.shortcut.altWords': 'Salta attraverso le parole',
  'help.shortcut.clear': 'Cancella lo schermo',
  'help.shortcut.commandMenu': 'Apri il menu dei comandi',
  'help.shortcut.completion':
    'Accetta il completamento o cambia le schede della guida',
  'help.shortcut.history':
    'Scorri la cronologia dei prompt o scorri gli elenchi',
  'help.shortcut.searchHistory': 'Cerca nella cronologia dei prompt',
  'help.shortcut.newline': 'Inserisci una nuova riga',
  'help.shortcut.pasteImages': 'Incolla immagini',
  'help.shortcut.shell': 'Esegui i comandi della shell',
  'help.shortcut.togglePanel': 'Attiva/disattiva questo pannello',
  'help.shortcut.retry': "Riprova l'ultima richiesta",
  'retry.hint': 'Premi Ctrl+Y per riprovare o fai clic per riprovare',
  'retry.none': 'Nessuna richiesta non riuscita di riprovare.',
  'system.taskNotification': "Notifica dell'attività",
  'background.result': 'Risultato di fondo',
  'background.agent': 'Agente in background',
  'background.running': 'Attività in background in esecuzione',
  'background.task': 'Attività in background',
  'background.peer': 'Messaggio di sessione incrociata',
  'background.details': 'Mostra dettagli',
  'background.processing': (v) =>
    `Elaborazione dei risultati ${v?.label ?? ''}`,
  'background.peerFrom': (v) => `Da un'altra sessione (${v?.who ?? ''})`,
  'background.peerController': (v) => `Controllore (${v?.who ?? ''})`,
  'background.peerProcess': (v) => `Processo (${v?.who ?? ''})`,
  'background.source': 'Fonte',
  'background.pending': 'In attesa di elaborazione',
  'background.rounds.shell': (v) =>
    `${v?.count ?? 0} output della shell in background`,
  'background.rounds.monitor': (v) => `${v?.count ?? 0} cicli di monitoraggio`,
  'background.rounds.agent': (v) =>
    `Ciclo dell'agente in background ${v?.count ?? 0}`,
  'background.rounds.workflow': (v) =>
    `Ciclo del flusso di lavoro in background ${v?.count ?? 0}`,
  'background.rounds.generic': (v) => `${v?.count ?? 0} giri in background`,
  'background.rounds.expand': 'Espandi i round in background',
  'background.rounds.collapse': 'Comprimi i cicli in background',
  'system.taskCompleted': 'Attività in background completata',
  'system.taskFailed': 'Attività in background non riuscita',
  'system.taskCancelled': 'Attività in background annullata',
  'notification.shell.completed': (v) =>
    `Shell dello sfondo "${v?.command ?? ''}" completato.`,
  'notification.shell.failed': (v) =>
    `Shell in background "${v?.command ?? ''}" non riuscita.`,
  'notification.shell.cancelled': (v) =>
    `La shell in background "${v?.command ?? ''}" è stata annullata.`,
  'notification.monitor.completed': (v) =>
    `Monitorare "${v?.description ?? ''}" completato. (Eventi ${v?.events ?? 0}${v?.droppedLines ? `, le linee ${v.droppedLines} si sono interrotte a causa della limitazione` : ''})`,
  'notification.monitor.failed': (v) =>
    `Monitoraggio "${v?.description ?? ''}" non riuscito. (Eventi ${v?.events ?? 0}${v?.droppedLines ? `, le linee ${v.droppedLines} si sono interrotte a causa della limitazione` : ''})`,
  'notification.monitor.cancelled': (v) =>
    `Il monitor "${v?.description ?? ''}" è stato annullato. (Eventi ${v?.events ?? 0}${v?.droppedLines ? `, le linee ${v.droppedLines} si sono interrotte a causa della limitazione` : ''})`,
  'notification.agent.completed': (v) =>
    `Agente in background "${v?.description ?? ''}" completato.`,
  'notification.agent.failed': (v) =>
    `L'agente in background "${v?.description ?? ''}" non è riuscito.`,
  'notification.agent.cancelled': (v) =>
    `L'agente in background "${v?.description ?? ''}" è stato annullato.`,
  'branch.failed': 'Impossibile diramare la sessione.',
  'branch.openFailed':
    "La filiale è stata creata. Aprilo dall'elenco delle sessioni.",
  'branch.stale':
    'Questa risposta non si trova più nel percorso della cronologia attiva. La trascrizione è stata aggiornata.',
  'branch.staleRefreshFailed':
    'Questa risposta non si trova più nel percorso cronologico attivo e non è stato possibile aggiornare la trascrizione. Per favore riprova.',
  'branch.staleUnsupported':
    'Questa risposta non si trova più nel percorso della cronologia attiva. La diramazione da questo punto non è supportata dalla sessione corrente.',
  'branch.success': (v) =>
    `Sessione copiata. Nuovo nome della sessione: "${v?.['name'] ?? ''}". Passato alla nuova sessione.`,
  'branch.dialog.title': 'Sessione di filiale',
  'branch.dialog.current.title': 'Area di lavoro corrente',
  'branch.dialog.current.description':
    'Copia la conversazione e continua a utilizzare il checkout corrente.',
  'branch.dialog.worktree.title': 'Nuovo worktree',
  'branch.dialog.worktree.description':
    "Crea un checkout isolato dall'attuale Git HEAD. I file non vengono ripristinati allo stato di questa risposta.",
  'branch.dialog.cancel': 'Annulla',
  'branch.dialog.confirm': 'Ramo',
  'branch.dialog.creating': 'Creazione…',
  'branch.worktreeActivationFailed':
    "La sessione ramificata è stata creata, ma non è stato possibile aprire automaticamente il relativo worktree. Riaprirlo dall'elenco delle sessioni.",
  'fork.empty':
    'Si prega di fornire una direttiva. Utilizzo: /fork <direttiva>',
  'fork.failed': (v) => `Impossibile avviare il fork: ${v?.reason ?? ''}`,
  'fork.notStarted': "L'agente in background non è stato avviato.",
  'fork.started': (v) =>
    `Agente in background avviato: "${v?.['name'] ?? ''}". Tienilo traccia delle attività in background.`,
  'command.hidden': 'Questo comando non è disponibile.',
  'help.shortcut.approvals': 'Modalità di approvazione del ciclo',
  'help.shortcut.cancel':
    "Chiude le finestre di dialogo o annulla l'operazione",
  'bug.failed':
    'Impossibile caricare le informazioni di sistema per la segnalazione di bug.',
  'bug.popupBlocked': 'Popup bloccato: consenti i popup e riprova.',
  'bug.submitted': 'Segnalazione di bug aperta in una nuova scheda.',
  'clear.blocked':
    'Impossibile cancellare durante lo streaming: annulla prima (Esc).',
  'error.unknown': 'Errore sconosciuto',
  'error.modelStreamInterrupted':
    'Il flusso di risposta del modello è stato interrotto. Per favore riprova.',
  'error.loopDetected':
    "Il modello è rimasto bloccato durante l'utilizzo degli strumenti o ha raggiunto un limite di sicurezza, quindi la turno è stata interrotta. La tua sessione è ancora aperta: prova un'istruzione più specifica per continuare.",
  'error.loopDetected.explicitCap': (vars) =>
    `Questa turno ha raggiunto il limite di chiamate allo strumento ${vars?.limit} impostato da model.maxToolCallsPerTurn, quindi è stata interrotta. La tua sessione è ancora aperta: aumenta il limite nelle impostazioni o invia una nuova istruzione per continuare.`,
  'error.loopDetected.providerDuplicateId':
    'Il servizio modello ha inviato una chiamata allo strumento che era già stata eseguita, quindi questo turno è stato interrotto invece di eseguirlo nuovamente. La tua sessione è ancora aperta: invia un nuovo messaggio per continuare.',
  'shell.command': 'Comando della shell',
  'managed.shell.unavailable':
    'I comandi della shell non sono disponibili per questa sessione.',
  'managed.shell.idle':
    'Attendi che questa sessione sia inattiva prima di eseguire un comando di shell.',
  'managed.shell.textOnly': 'Immettere un comando senza allegati.',
  'shell.result.timedOut': 'Timeout',
  'shell.result.notices': 'Avvisi',
  'shell.result.truncated': 'Anteprima di output troncata',
  'shell.result.outputFiles': 'File di output',
  'shell.result.output': 'Output',
  'shell.result.command': 'Comando',
  'shell.result.copy': 'Copia comando',
  'shell.result.details': 'Dettagli di esecuzione',
  'shell.result.directory': 'Cartella',
  'shell.result.timeout': 'Tempo scaduto',
  'shell.result.timeoutMs': (v) => `${v?.milliseconds} ms`,
  'shell.result.defaultTimeout': 'Utilizza predefinito',
  'shell.result.exitCode': 'Codice di uscita',
  'shell.result.signal': 'Segnale',
  'shell.result.pending': 'In attesa',
  'shell.result.elapsed': 'Trascorso',
  'shell.result.lines': 'Linee di uscita',
  'shell.result.bytes': 'Byte di uscita',
  'shell.result.running': 'In esecuzione',
  'shell.result.completed': 'Completato',
  'shell.result.success': 'Riuscito',
  'shell.result.cancelled': 'Annullato',
  'shell.result.waiting': "In attesa dell'output...",
  'shell.result.empty': 'Nessuna uscita',
  'shell.result.unavailable':
    "L'output non è disponibile per questa chiamata allo strumento.",
  'shell.result.exited': (v) => `Uscito con il codice ${v?.code}`,
  'turnCalls.open': 'Visualizza le chiamate degli strumenti',
  'turnCalls.title': 'Chiamate degli strumenti',
  'turnCalls.count': (v) => `Chiamate dello strumento ${v?.count ?? 0}`,
  'turnCalls.tool': 'Chiamata allo strumento',
  'turnCalls.elapsed': (v) => `Trascorso: ${v?.duration ?? ''}`,
  'turnCalls.startedAt': (v) => `Orario di inizio: ${v?.time ?? ''}`,
  'turnCalls.endedAt': (v) => `Ora di fine: ${v?.time ?? ''}`,
  'turnCalls.empty': 'Nessun record di chiamate utensile per questo turno',
  'turnCalls.arguments': 'Argomenti',
  'turnCalls.result': 'Risultato',
  'turnCalls.other': 'Altro',
  'turnCalls.completed': 'Completato',
  'turnCalls.unknown': 'Stato sconosciuto',
  'turnCalls.loading': 'Caricamento dei record delle chiamate di questo turno…',
  'turnCalls.loadError':
    'Impossibile caricare tutti i record delle chiamate per questo turno.',
  'turnCalls.indexError': "Impossibile aggiornare l'elenco dei prompt.",
  'turnCalls.unresolved':
    'Impossibile individuare questo messaggio nella cronologia della sessione. Prova ad aggiornare.',
  'turnCalls.running': 'In esecuzione',
  'turnCalls.pending': 'In attesa',
  'turnCalls.cancelled': 'Annullato',
  'turnCalls.filter': 'Filtra per tipo di strumento',
  'turnCalls.prompt': 'Richiesta',
  'turnCalls.refresh': 'Aggiorna',
  'turnCalls.all': 'Tutti gli strumenti',
  'help.subcommands': 'sottocomandi',
  'help.tab.commands': 'Comandi integrati',
  'help.tab.custom': 'comandi personalizzati',
  'help.tab.general': 'scorciatoie',
  'help.title': 'Aiuto',
  'slash.category.custom': 'Comandi personalizzati',
  'slash.category.skill': 'Comandi di abilità',
  'slash.category.system': 'Comandi di sistema',
  'language.changed': (v) =>
    `Lingua dell’interfaccia impostata su ${v?.language ?? ''}`,
  'language.current': (v) =>
    `Lingua attuale dell’interfaccia: ${v?.language ?? ''}`,
  'language.invalid':
    'Lingua non valida. Disponibile: en, zh-CN, zh-TW, ru, ar, it',
  'language.options': 'Opzioni disponibili:',
  'language.set': "Imposta la lingua dell'interfaccia utente",
  'language.outputBusy':
    'La lingua di output non può essere modificata mentre la sessione è occupata. Riprova quando è inattivo.',
  'language.outputGoalBlocked':
    'La lingua di output non può essere modificata mentre un obiettivo possiede questa sessione o il suo stato è ancora in fase di caricamento.',
  'language.refreshFailed':
    "Lingua dell'interfaccia utente salvata, ma non è stato possibile applicarla completamente.",
  'language.usage':
    'Utilizzo: /language ui [en|zh-CN|zh-TW|ru|ar|it] [--project|--global] | output <lingua>',
  'localCommand.noSession':
    'Nessuna sessione attiva ancora. Invia il tuo primo messaggio prima di utilizzare questo comando.',
  'localCommand.diffNoWorkspace':
    'Non è ancora disponibile alcuna area di lavoro per cui mostrare le modifiche.',
  'localCommand.logNoWorkspace':
    'Non è ancora disponibile alcuna area di lavoro per cui mostrare la cronologia.',
  'localCommand.prsNoWorkspace':
    'Non è ancora disponibile alcuna area di lavoro per cui mostrare le richieste pull.',
  'localCommand.prsUnsupported':
    "Questo daemon non supporta l'elenco delle richieste pull.",
  'prCommand.usage': 'Utilizzo: /pr <numero | URL>',
  'prCommand.noneBound': 'Nessun PR legato a questa sessione.',
  'prCommand.boundList': (v) => `PR vincolati: ${v?.list ?? ''}`,
  'prCommand.invalidRef':
    'Riferimento PR non valido. Utilizzo: /pr <numero | URL>',
  'prCommand.resolveFailed': (v) =>
    `Impossibile risolvere PR #${v?.number ?? ''} tramite gh. Trasmetti invece l'URL completo del PR.`,
  'prCommand.ghUnavailable':
    "GitHub CLI (gh) non è disponibile o è scaduto. Passa l'URL PR completo per eseguire il collegamento senza di esso.",
  'prCommand.bound': (v) =>
    `Associato PR #${v?.number ?? ''} a questa sessione: ${v?.url ?? ''}`,
  'prCommand.alreadyBound': (v) =>
    `PR #${v?.number ?? ''} è già associato a questa sessione: ${v?.url ?? ''}`,
  'prCommand.bindFailed': (v) =>
    `Impossibile associare PR #${v?.number ?? ''}.`,
  'prCommand.bindFailedWithMessage': (v) =>
    `Impossibile associare PR #${v?.number ?? ''}: ${v?.message ?? ''}`,
  'prCommand.readFailed':
    'Impossibile leggere i collegamenti PR per questa sessione.',
  'prCommand.attachmentsUnsupported': 'Rimuovere gli allegati prima di /pr.',
  'local.agents': 'Gestisci i subagenti',
  'local.bug': 'Invia una segnalazione di bug',
  'local.compress': 'Comprimere il contesto in un riepilogo',
  'local.compressFast':
    'Compressione rapida del contesto senza intelligenza artificiale',
  'local.config':
    'Ottieni o imposta qualsiasi impostazione tramite il tasto punto-percorso',
  'local.diff':
    "Mostra le statistiche di modifica dell'worktree rispetto a HEAD",
  'local.log': "Mostra la cronologia dei commit per l'area di lavoro",
  'local.prs': "Mostra richieste pull GitHub aperte per l'area di lavoro",
  'local.directory': 'Gestire le directory dello area di lavoro',
  'local.docs': 'Apri la documentazione completa di Qwen Code',
  'local.doctor': "Eseguire la diagnostica dell'installazione e dell'ambiente",
  'local.dream':
    'Consolidare i file di argomenti di memoria automatica gestiti',
  'local.effort': 'Imposta lo sforzo di ragionamento per i modelli capaci',
  'local.export': 'Esporta la cronologia della sessione corrente in un file',
  'local.forget':
    'Rimuovi le voci corrispondenti dalla memoria automatica gestita',
  'local.pr': 'Associa una richiesta pull GitHub a questa sessione',
  'local.hooks': 'Gestisci gli hook Qwen Code',
  'local.importConfig': 'Importa server MCP dalle configurazioni Claude',
  'local.init': 'Analizzare il progetto e creare un file QWEN.md',
  'local.insight':
    'Genera informazioni dettagliate sulla programmazione dalla cronologia della chat',
  'local.lsp': 'Mostra lo stato del server LSP',
  'local.remember': 'Salvare una memoria durevole nel sistema di memoria',
  'local.summary': 'Generare un file di riepilogo del progetto',
  'local.workflows':
    "Elenca le esecuzioni del flusso di lavoro o sospendi/riprendi in modo cooperativo un'esecuzione live",
  'skilldesc.autofixPr':
    'Guarda una richiesta pull e correggi il relativo elemento della configurazione, esamina feedback e conflitti',
  'skilldesc.batch': 'Esegui operazioni batch su più file in parallelo',
  'skilldesc.dataviz':
    'Linee guida per la progettazione di grafici e visualizzazioni di dati',
  'skilldesc.extensionCreator':
    'Crea, testa e personalizza le estensioni Qwen Code',
  'skilldesc.goalDraft':
    "Trasforma un'intenzione confusa in un obiettivo /goal verificabile",
  'skilldesc.loop':
    'Esegui un messaggio in base a una pianificazione o risvegli personalizzati',
  'skilldesc.qcHelper': "Rispondi alle domande sull'utilizzo di Qwen Code",
  'skilldesc.review':
    'Esamina il codice modificato per verificare bug, sicurezza e qualità',
  'skilldesc.simplify':
    'Pulisci le modifiche recenti per riutilizzarle e semplificarle',
  'skilldesc.stuck': 'Diagnostica sessioni Qwen Code bloccate o lente',
  'skilldesc.agentReproduceAlign':
    "Allinea una caratteristica del codice Codex/Claude portato con l'originale",
  'skilldesc.agentReproduceFeature':
    'Riprodurre una funzione del codice Codex/Claude esistente',
  'skilldesc.autofix':
    'Esamina e correggi le modifiche locali o esegui flussi di lavoro di correzione automatica del repository',
  'skilldesc.bugfix': 'Risolvi un bug da un problema GitHub, riproduci prima',
  'skilldesc.codegraph':
    'Analizzare la base di codice tramite grafico e indice vettoriale',
  'skilldesc.createIssue':
    "Crea e invia un problema GitHub partendo da un'idea",
  'skilldesc.docsAuditAndRefresh':
    'Controlla e aggiorna i documenti/rispetto alla base di codice',
  'skilldesc.docsUpdateFromDiff':
    'Aggiorna i documenti ufficiali da git diff locale',
  'skilldesc.e2eTesting': 'Esegui test end-to-end della CLI Qwen Code',
  'skilldesc.featDev':
    'Flusso di lavoro end-to-end per una funzionalità non banale',
  'skilldesc.memoryLeakDebug':
    "Diagnosticare le perdite di memoria della CLI tramite snapshot dell'heap",
  'skilldesc.preparePr': 'Preparare un titolo e un corpo PR GitHub dal ramo',
  'skilldesc.qwenCodeClaw':
    'Utilizzare Qwen Code come agente di comprensione del codice',
  'skilldesc.structuredDebugging':
    'Metodologia basata su ipotesi per bug difficili',
  'skilldesc.terminalCapture':
    "Automatizza il test degli screenshot dell'interfaccia utente del terminale",
  'skilldesc.tmuxRealUserTesting':
    'Test con utenti reali con tmux, salvataggio dei log',
  'skilldesc.triage': 'Valuta e rivedi i problemi e le PR di Qwen Code',
  'local.approvalMode': 'Cambia modalità di approvazione',
  'local.auth': 'Connetti un provider LLM',
  'auth.title': 'Connetti un provider',
  'auth.connectModel': 'Collega il modello',
  'auth.required': 'Collega un modello prima di inviare il messaggio.',
  'auth.saved': 'Configurazione del modello salvata.',
  'auth.step.group': 'Tipo',
  'auth.step.authorization': 'Autorizzazione',
  'auth.step.provider': 'Provider',
  'auth.step.protocol': 'Protocollo',
  'auth.step.api': 'API',
  'auth.step.baseUrl': 'URL di base',
  'auth.step.apiKey': 'Chiave API',
  'auth.step.models': 'ID modello',
  'auth.step.advanced': 'Configurazione avanzata',
  'auth.format': 'Formato API',
  'auth.optionalAdvanced': 'Configurazione avanzata (opzionale)',
  'auth.reviewConfig': 'Esaminare la configurazione',
  'auth.protocol.openai': 'Compatibile con OpenAI',
  'auth.protocol.openaiDesc': 'Formato API OpenAI standard (il più comune)',
  'auth.protocol.anthropic': 'Compatibile con Anthropic',
  'auth.protocol.anthropicDesc': 'Anthropic Formato API messaggi',
  'auth.protocol.gemini': 'Compatibile con Gemini',
  'auth.protocol.geminiDesc': 'Formato API di Google Gemini',
  'auth.api.chatCompletions': 'Completamenti della chat',
  'auth.api.responses': 'Risposte',
  'auth.apiKeyRequired': 'La chiave API non può essere vuota.',
  'auth.baseUrlInvalid':
    'Inserisci un URL HTTP o HTTPS valido senza credenziali.',
  'auth.baseUrlPrompt': "Inserisci l'endpoint API per questo protocollo.",
  'auth.baseUrlRequired': "L'URL di base non può essere vuoto.",
  'auth.documentation': 'Documentazione',
  'auth.modelsRequired': 'Gli ID modello non possono essere vuoti.',
  'auth.review': 'Revisione',
  'auth.reviewText':
    'Rivedi la connessione e le impostazioni del modello prima di salvare.',
  'auth.save': 'Salva',
  'auth.saving': 'Salvataggio…',
  'auth.termsTitle': 'Termini di servizio e Informativa sulla privacy',
  'auth.continue': 'Continua',
  'auth.modelsPrompt': (v) =>
    `Inserisci gli ID modello separati da virgole. Esempi: ${v?.modelIds ?? ''}`,
  'auth.advanced.prompt':
    'Facoltativo: configurare le impostazioni di generazione avanzate.',
  'auth.advanced.thinking': 'Abilita il pensiero',
  'auth.advanced.thinkingDesc':
    'Abilita il ragionamento esteso. Lasciare disattivato per utilizzare il modello predefinito.',
  'auth.advanced.modality': 'Abilita modalità',
  'auth.advanced.modalityDesc':
    'Abilita funzionalità di input multimodali (immagine, video, ecc.).',
  'auth.advanced.modalityImage': 'Immagine',
  'auth.advanced.modalityVideo': 'Video',
  'auth.advanced.modalityAudio': 'Audio',
  'auth.advanced.modalityPdf': 'PDF',
  'auth.advanced.contextWindow': 'Finestra di contesto',
  'auth.advanced.contextDesc':
    "Capacità della finestra di contesto in token. Lasciare vuoto per dedurre il limite dall'ID del modello.",
  'auth.advanced.contextPlaceholder': 'Finestra contestuale (facoltativa)',
  'auth.advanced.maxTokens': 'Token di output massimo',
  'auth.advanced.maxTokensDesc':
    "Token massimi per risposta. Lasciare vuoto per dedurre il limite dall'ID del modello.",
  'auth.advanced.tokenLimitInvalid': (v) =>
    `${v?.field ?? 'Limite di token'} deve essere un numero intero compreso tra 1 e 10.000.000.`,
  'auth.advanced.modalitiesRequired':
    'Seleziona almeno un tipo di ingresso o disattiva la modalità.',
  'auth.advanced.defaults': 'Utilizza le impostazioni predefinite del modello',
  'auth.apiKeySet': 'Imposta (nascosto)',
  'local.btw':
    'Fai una breve domanda secondaria senza influenzare la conversazione principale. Utilizzo: /btw <la tua domanda>',
  'btw.empty':
    'Si prega di fornire una domanda. Utilizzo: /btw <la tua domanda>',
  'btw.side.empty':
    'Si prega di fornire una domanda. Utilizzo: lato /btw <la tua domanda>',
  'btw.emptyAnswer': 'Nessuna risposta ricevuta.',
  'btw.failed': 'Impossibile rispondere alla domanda',
  'btw.answering': '+ Rispondendo...',
  'btw.shortcuts.pending': 'Premi Esc, Ctrl+C o Ctrl+D per annullare',
  'btw.shortcuts.done': 'Premi Spazio, Invio o Esc per ignorare',
  'local.clear':
    'Inizia una nuova sessione con contesto vuoto; la sessione precedente rimane su disco (ripristinabile con /resume)',
  'local.context':
    'Mostra la ripartizione dell\'utilizzo della finestra di contesto. Utilizza "Dettaglio /context" per la suddivisione per articolo.',
  'local.copy': "Copia l'ultimo output o snippet",
  'local.delete': 'Elimina una sessione in modo permanente',
  'local.release': 'Rilascia una sessione dal vivo',
  'local.rewind': 'Riavvolgi la conversazione corrente',
  'local.branch': 'Dividere la conversazione corrente in una nuova sessione',
  'local.fork': 'Avvia un agente in background da questa conversazione',
  'local.help': 'Mostra aiuto e comandi',
  'local.language': "Cambia la lingua dell'interfaccia utente",
  'local.mcp': 'Gestisci i server MCP',
  'local.memory': 'Gestire la memoria',
  'local.model': 'Cambia modello o imposta modello veloce',
  'local.new': 'Inizia una nuova conversazione',
  'local.plan': 'Accedi alla modalità Pianificazione',
  'local.goal':
    'Stabilisci un obiettivo e continua a lavorare finché non lo raggiungi',
  'local.recap': 'Genera un riepilogo della sessione',
  'recap.label': 'Ricapitolare',
  'recap.title': "Riepilogo dell'ultimo turno",
  'recap.lastTurn': "L'ultimo turno è iniziato",
  'recap.dismiss': 'Ignora riepilogo',
  'recap.regenerate': 'Rigenerare il riepilogo',
  'recap.loading': 'Generazione riepilogo in corso...',
  'recap.empty':
    'Il contesto della conversazione non è ancora sufficiente per un riepilogo.',
  'recap.failed': 'Impossibile generare il riepilogo',
  'recap.unavailable': 'Nessun riepilogo disponibile.',
  'recap.goal': 'Obiettivo (richiesto)',
  'recap.done': 'Completato',
  'recap.blocked': 'Bloccanti',
  'recap.next': 'Prossimo passo',
  'recap.request': 'Mostra richiesta',
  'recap.answer': 'Mostra la risposta',
  'recap.draft': 'Bozza del passaggio successivo',
  'recap.sourceMissing': 'Fonte non più disponibile. Esegui nuovamente /recap.',
  'recap.draftBlocked':
    'Bozza invariata. Controlla la fonte e usa una finestra di messaggio vuota.',
  'rewind.action': 'Riavvolgi',
  'rewind.confirm': 'Conferma il riavvolgimento',
  'rewind.empty':
    'Non sono disponibili istantanee di riavvolgimento per questa sessione.',
  'rewind.failed': (v) =>
    `Impossibile riavvolgere la sessione: ${v?.reason ?? ''}`,
  'rewind.identityUnavailable':
    "Questa istantanea non ha un'identità tempestiva su cui riavvolgere.",
  'rewind.loading': 'Caricamento delle istantanee di riavvolgimento...',
  'rewind.promptFallback': (v) => `Richiedi ${v?.id ?? ''}`,
  'rewind.rewinding': 'Riavvolgimento...',
  'rewind.subtitle':
    'Solo la conversazione viene riavvolta. I file non vengono modificati.',
  'rewind.title': 'Riavvolgi la conversazione',
  'rewind.turn': (v) => `Richiedi ${v?.turn ?? 0}`,
  'local.rename': 'Rinomina la sessione corrente',
  'rename.empty':
    'Inserisci un nome di sessione, ad esempio /rename debugging del progetto, oppure utilizza /rename --auto.',
  'rename.success': (v) => `Sessione rinominata ${v?.['name'] ?? ''}`,
  'local.reset': 'Reimposta la conversazione corrente',
  'local.resume': 'Riprendere una sessione precedente',
  'local.skills': 'Visualizza le competenze disponibili',
  'local.stats': 'Mostra le statistiche della sessione',
  'local.tasks': 'Visualizza le attività in background',
  'local.status': 'Mostra informazioni sulla versione',
  'local.theme': 'Cambia tema',
  'local.settings': 'Visualizza e modifica le impostazioni',
  'local.schedule': 'Gestisci le attività pianificate',
  'local.extensions':
    'Gestisci estensioni. Utilizzo: /extensions gestisci|installa <fonte>',
  'extensions.label': 'estensione',
  'extensions.action.failed': (v) =>
    `Azione di estensione non riuscita${v?.name ? ` per "${v.name}"` : v?.source ? ` da "${v.source}"` : ''}: ${v?.error ?? 'Errore sconosciuto'}`,
  'extensions.commands.refreshFailed':
    "Impossibile aggiornare i comandi dell'estensione.",
  'extensions.install.failed': (v) =>
    `Impossibile installare l'estensione${v?.source ? ` da "${v.source}"` : ''}: ${v?.error ?? 'Errore sconosciuto'}`,
  'extensions.manage.agents': 'Agenti:',
  'extensions.manage.actions': 'Azioni di estensione',
  'extensions.manage.add': 'Aggiungi',
  'extensions.manage.checkingUpdates': 'Controllo aggiornamenti...',
  'extensions.manage.checkUpdates': 'Controlla gli aggiornamenti',
  'extensions.manage.commands': 'Comandi:',
  'extensions.manage.contextFiles': 'File di contesto:',
  'extensions.manage.count': (v) => `Estensioni ${v?.count ?? 0} installate`,
  'extensions.manage.setting.disabled': 'Disattivato',
  'extensions.manage.setting.default': 'Predefinito',
  'extensions.manage.setting.enabled': 'Attivo',
  'extensions.manage.setting.unknown': 'Non disponibile',
  'extensions.manage.setting.unavailableDescription':
    "Il servizio non ha restituito le impostazioni dell'estensione con ambito. Riavvia qwen serve e riprova.",
  'extensions.manage.userSetting': 'Impostazione globale',
  'extensions.manage.userSettingDescription':
    "Si applica alle aree di lavoro a meno che un'impostazione dell'area di lavoro non la sovrascriva.",
  'extensions.manage.workspaceSetting': "Impostazione dell'area di lavoro",
  'extensions.manage.workspaceSettingDescription':
    "Si applica solo all'area di lavoro corrente.",
  'extensions.manage.disable': 'Disabilita estensione',
  'extensions.manage.disabled': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" disabilitata.`,
  'extensions.manage.disabling': (v) =>
    `Disattivazione dell'estensione "${v?.name ?? 'estensione'}"...`,
  'extensions.manage.inherited': (v) =>
    `L'estensione "${v?.name ?? 'estensione'}" ora utilizza l'impostazione globale.`,
  'extensions.manage.inheriting': (v) =>
    `Ripristino dell'estensione "${v?.name ?? 'estensione'}" sull'impostazione globale…`,
  'extensions.manage.empty': 'Nessuna estensione installata.',
  'extensions.manage.emptyAgents': 'Questa estensione non ha agenti.',
  'extensions.manage.emptyCommands': 'Questa estensione non ha comandi.',
  'extensions.manage.emptyContextFiles':
    'Questa estensione non ha file di contesto.',
  'extensions.manage.emptyDescription':
    "Installa un'estensione per aggiungere comandi, competenze, agenti o server MCP.",
  'extensions.manage.emptyMcpServers': 'Questa estensione non ha server MCP.',
  'extensions.manage.emptySkills': 'Questa estensione non ha competenze.',
  'extensions.manage.enable': 'Abilita estensione',
  'extensions.manage.enabled': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" abilitata.`,
  'extensions.manage.enabling': (v) =>
    `Abilitazione dell'estensione "${v?.name ?? 'estensione'}"...`,
  'extensions.manage.install': 'Installare',
  'extensions.manage.installDescription':
    "Inserisci un'origine GitHub, Git o npm oppure carica un archivio di estensioni.",
  'extensions.manage.sourceTab': 'Fonte',
  'extensions.manage.archiveTab': 'Archivia',
  'extensions.manage.archiveSelect': 'Seleziona un archivio .zip o .tar.gz.',
  'extensions.manage.archiveSelected': (v) =>
    `Archivio selezionato: ${v?.name ?? 'archivio delle estensioni'}`,
  'extensions.manage.archiveTooLarge':
    'Gli archivi delle estensioni devono avere dimensioni pari o inferiori a 10 MB.',
  'extensions.manage.archiveEmpty':
    "L'archivio delle estensioni selezionato è vuoto.",
  'extensions.manage.archiveInvalid':
    'Seleziona un archivio con estensione .zip o .tar.gz con un nome file valido fino a 255 byte.',
  'extensions.manage.installSelectPluginDescription': (v) =>
    `Scegli un plugin da "${v?.marketplace ?? 'questo mercato'}".`,
  'extensions.manage.installTitle': 'Aggiungi estensione',
  'extensions.manage.installType': 'Tipo di installazione:',
  'extensions.manage.mcpServers': 'Server MCP:',
  'extensions.manage.marketplaceRoot': 'Radice del mercato',
  'extensions.manage.name': 'Nome:',
  'extensions.manage.notUpdatable': 'non aggiornabile',
  'extensions.manage.operationFailed': 'Operazione di estensione non riuscita.',
  'extensions.manage.noDescription': 'Nessuna descrizione',
  'extensions.manage.noMatches': 'Nessuna estensione corrispondente.',
  'extensions.manage.origin': 'Origine:',
  'extensions.manage.overview': 'Panoramica',
  'extensions.manage.path': 'Sentiero:',
  'extensions.manage.queued': (v) =>
    `Azione dell'interno in coda per "${v?.name ?? 'estensione'}".`,
  'extensions.manage.refreshFailed': (v) =>
    `Azione di estensione riuscita, ma aggiornamento della sessione non riuscito${v?.error ? `: ${v.error}` : '.'}`,
  'extensions.manage.restartRequired': 'aggiornato; è necessario riavviare',
  'extensions.manage.search': 'Cerca estensioni…',
  'extensions.manage.selectExtension': "Scegli un'estensione",
  'extensions.manage.settings': 'Impostazioni:',
  'extensions.manage.skills': 'Competenze:',
  'extensions.manage.source': 'Fonte:',
  'extensions.manage.sourcePlaceholder': 'https://github.com/owner/repository',
  'extensions.manage.status': 'Stato:',
  'extensions.manage.status.disabled': 'disabilitato',
  'extensions.manage.status.enabled': 'abilitato',
  'extensions.manage.title': 'Gestisci estensioni',
  'extensions.manage.unknownUpdate': 'sconosciuto',
  'extensions.manage.uninstalled': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" disinstallata.`,
  'extensions.manage.uninstalling': (v) =>
    `Disinstallazione dell'estensione "${v?.name ?? 'estensione'}"…`,
  'extensions.manage.uninstallAction': "Disinstallare l'estensione",
  'extensions.manage.uninstallConfirm': (v) =>
    `Disinstallare l'estensione "${v?.name ?? 'estensione'}"?`,
  'extensions.manage.upToDate': 'aggiornato',
  'extensions.manage.update': 'Aggiorna estensione',
  'extensions.manage.updateAvailable': 'aggiornamento disponibile',
  'extensions.manage.updateError': "controllo dell'aggiornamento non riuscito",
  'extensions.manage.updateComplete': 'aggiornato',
  'extensions.manage.updatedWithWarnings': 'aggiornato con avvisi',
  'extensions.manage.updateStatus': "Stato dell'aggiornamento:",
  'extensions.manage.updating': 'aggiornamento…',
  'extensions.manage.updatingExtension': (v) =>
    `Aggiornamento dell'estensione "${v?.name ?? 'estensione'}"…`,
  'extensions.manage.updated': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" aggiornata.`,
  'extensions.manage.updatedWithVersion': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" aggiornata a v${v?.version ?? ''}.`,
  'extensions.manage.version': 'Versione:',
  'extensions.manage.viewDetails': 'Visualizza dettagli',
  'extensions.install.installed': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" installata.`,
  'extensions.install.installedWithVersion': (v) =>
    `Estensione "${v?.name ?? 'estensione'}" v${v?.version ?? ''} installata.`,
  'extensions.install.missingOptionValue': (v) =>
    `Valore mancante per ${v?.option ?? 'opzione'}`,
  'extensions.install.requestFailed': "Impossibile installare l'estensione",
  'extensions.install.started': (v) =>
    `Installazione dell'estensione da "${v?.source ?? ''}"...`,
  'extensions.install.unknownOption': (v) =>
    `Opzione sconosciuta ${v?.option ?? ''}`,
  'extensions.install.usage': 'Utilizzo: /extensions gestisci|installa <fonte>',
  'extensions.install.waitForSession':
    "Attendi la connessione della sessione prima di installare un'estensione.",
  'local.tools': 'Elenca gli strumenti disponibili. Utilizzo: /tools [desc]',
  'loadWarning.commands':
    "Impossibile caricare l'elenco dei comandi; i comandi barra potrebbero essere incompleti.",
  'loadWarning.context':
    'Impossibile caricare il contesto della sessione; la modalità corrente potrebbe essere imprecisa.',
  'loadWarning.models':
    "Impossibile caricare l'elenco dei modelli; alcuni dettagli del modello potrebbero non essere disponibili.",
  'mcp.action.auth': 'Autenticare',
  'mcp.action.authHint': 'Non ancora esposto dal daemon',
  'mcp.action.authMessage':
    "Il servizio daemon non espone ancora l'autenticazione MCP.",
  'mcp.action.clearAuth': 'Cancella autenticazione',
  'mcp.action.disable': 'Disabilita',
  'mcp.action.done': (v) => `${v?.action ?? 'Azione'} completo.`,
  'mcp.action.enable': 'Abilitare',
  'mcp.action.enableMessage':
    "Il servizio del daemon non espone ancora l'abilitazione/disabilitazione di MCP.",
  'mcp.action.failed': (v) => `Non riuscito: ${v?.error ?? ''}`,
  'mcp.action.running': (v) => `${v?.action ?? 'Azione'}...`,
  'mcp.action.reauth': 'Riautenticarsi',
  'mcp.action.approve': 'Approvare',
  'mcp.actions': 'Azioni del server',
  'mcp.annotation.destructive': 'distruttivo',
  'mcp.annotation.idempotent': 'idempotente',
  'mcp.annotation.openWorld': 'mondo aperto',
  'mcp.annotation.readOnly': 'sola lettura',
  'mcp.annotations': 'Annotazioni',
  'mcp.oauth.server': 'Server',
  'mcp.oauth.starting': (v) =>
    `Avvio dell'autenticazione OAuth per il server MCP '${v?.['name'] ?? ''}'...`,
  'mcp.oauth.title': 'OAuth Autenticazione',
  'mcp.oauth.timeout':
    'Autenticazione scaduta. Aggiorna per verificare lo stato.',
  'mcp.oauth.authenticationFailed': 'Autenticazione non riuscita.',
  'mcp.oauth.statusFailed':
    'Impossibile verificare lo stato di autenticazione.',
  'mcp.oauth.serverRemoved':
    "Il server MCP è stato rimosso durante l'autenticazione.",
  'mcp.clientBudget': (v) =>
    `Client ${v?.count ?? 0}/${v?.budget ?? 0} · ${v?.mode ?? 'spento'}`,
  'mcp.command': 'Comando',
  'mcp.description': 'Descrizione:',
  'mcp.descriptionTitle': 'Descrizione',
  'mcp.basicInfo': 'Informazioni di base',
  'mcp.action.reconnect': 'Riconnettiti',
  'mcp.action.edit': 'Modifica',
  'mcp.reconnect.skipped': (v) =>
    `La riconnessione non è stata completata: ${v?.reason ?? 'motivo sconosciuto'}.`,
  'mcp.reconnect.authenticationRequired':
    "È richiesta l'autenticazione prima della riconnessione.",
  'mcp.action.restart': 'Ricomincia',
  'mcp.action.tools': 'Visualizza strumenti',
  'mcp.action.toolsHint': 'Entra per ispezionare',
  'mcp.empty': 'Nessun server MCP configurato.',
  'mcp.emptyDescription': 'Aggiungi un server MCP per gestirlo qui.',
  'mcp.emptyTools': 'Nessuno strumento scoperto.',
  'mcp.expand': 'Espandi il server MCP',
  'mcp.collapse': 'Comprimi il server MCP',
  'mcp.inputSchema': 'Schema di input',
  'mcp.loadingStatus': 'Caricamento stato MCP...',
  'mcp.loadingTools': 'Caricamento strumenti...',
  'mcp.name': 'Nome',
  'mcp.noDescription': 'Nessuna descrizione',
  'mcp.noMatches': 'Nessun server MCP corrispondente.',
  'mcp.add.button': 'Aggiungi',
  'mcp.add.adding': 'Aggiunta del server MCP…',
  'mcp.add.title': 'Aggiungi il server MCP',
  'mcp.add.description':
    'Salva un server MCP in questo area di lavoro con un nome e una configurazione.',
  'mcp.add.name': 'Nome',
  'mcp.add.serverDescription': 'Descrizione',
  'mcp.add.serverDescriptionPlaceholder': 'Descrivi questo server MCP',
  'mcp.add.scope': 'Posizione',
  'mcp.add.scope.global': 'Globale',
  'mcp.add.nameRequired': 'Immettere un nome server MCP.',
  'mcp.add.config': 'Configurazione (JSON)',
  'mcp.add.configInvalid': 'La configurazione deve essere un oggetto JSON.',
  'mcp.add.done': (v) => `Aggiunto ${v?.name ?? 'Server MCP'}.`,
  'mcp.edit.title': 'Modifica server MCP',
  'mcp.edit.description':
    'Aggiorna la descrizione o la configurazione. Il nome e la posizione non possono essere modificati.',
  'mcp.edit.save': 'Salva modifiche',
  'mcp.edit.saving': 'Salvataggio modifiche…',
  'mcp.edit.done': (v) => `${v?.name ?? 'Server MCP'} aggiornato.`,
  'mcp.edit.notFound': 'Il server MCP non è più presente nelle impostazioni.',
  'mcp.runtime.notUpdated':
    'La configurazione è stata salvata, ma la sessione corrente non è stata aggiornata.',
  'mcp.runtime.removeNotUpdated':
    'La configurazione è stata eliminata, ma la sessione corrente non è stata aggiornata.',
  'mcp.discovery.empty': 'Nessun server MCP configurato.',
  'mcp.discovery.timeout':
    'Il rilevamento di MCP sta richiedendo più tempo del previsto. Aggiorna per controllare di nuovo.',
  'mcp.add.settingsUnavailable':
    "Le impostazioni dell'area di lavoro non sono disponibili.",
  'mcp.action.remove': 'Elimina',
  'mcp.remove.title': 'Elimina il server MCP',
  'mcp.remove.description': (v) =>
    `Rimuovere il server MCP “${v?.['name'] ?? ''}” da questo area di lavoro?`,
  'mcp.remove.description.global': (v) =>
    `Rimuovere il server MCP “${v?.['name'] ?? ''}” dalle impostazioni globali?`,
  'mcp.remove.done': (v) => `${v?.name ?? 'Server MCP'} eliminato.`,
  'mcp.remove.notWorkspace':
    "Questo server MCP non è definito nelle impostazioni dell'area di lavoro.",
  'mcp.source.all': 'Tutti',
  'mcp.noSchema': 'Nessuno schema di input.',
  'mcp.oauth.open': 'Apri la pagina di autenticazione',
  'mcp.serverTool': 'Strumento server',
  'mcp.servers': (v) => `Server ${v?.count ?? 0}`,
  'mcp.configuredServers': 'Server MCP configurati:',
  'mcp.fromExtension': (v) => `(da ${v?.['name'] ?? ''})`,
  'mcp.extensionMcp': 'Estensione MCP',
  'mcp.invalidReason': (v) => `non valido: ${v?.reason ?? ''}`,
  'mcp.invalidReasonLabel': 'Motivo:',
  'mcp.invalidToolHelp':
    'Gli strumenti devono avere sia un nome che una descrizione per essere utilizzati da LLM.',
  'mcp.invalidToolWarning':
    'Avvertenza: questo strumento non può essere chiamato da LLM',
  'mcp.manageServers': 'Gestisci i server MCP',
  'mcp.viewDetails': 'Mostra dettagli',
  'mcp.parameters': 'parametri:',
  'mcp.required': ' necessario',
  'mcp.resources': 'Risorse',
  'mcp.resourcesUnavailable': 'Dettagli della risorsa non disponibili.',
  'mcp.noResources': 'Nessuna risorsa.',
  'mcp.resourceCount': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'risorsa' : 'risorse'}`,
  'mcp.promptCount': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'richiesta' : 'richiede'}`,
  'mcp.resource.uriLabel': 'URI:',
  'mcp.resource.nameLabel': 'Nome:',
  'mcp.resource.mimeTypeLabel': 'Tipo MIME:',
  'mcp.resource.sizeLabel': 'Misurare:',
  'mcp.resource.bytes': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'byte' : 'byte'}`,
  'mcp.scrollPosition': (v) => `${v?.current ?? 0}/${v?.total ?? 0}`,
  'mcp.shortcut.back': 'Esc per tornare indietro',
  'mcp.shortcut.close': 'Esc per chiudere',
  'mcp.shortcut.selectBack':
    '↑↓ per navigare · Invio per selezionare · Esc per tornare indietro',
  'mcp.shortcut.selectClose':
    '↑↓ per navigare · Invio per selezionare · Esc per chiudere',
  'mcp.settings': 'Impostazioni',
  'mcp.extension': (v) => `Estensione: ${v?.['name'] ?? ''}`,
  'mcp.starting': (v) =>
    `⏳ I server MCP si stanno avviando (inizializzazione di ${v?.count ?? 0})...`,
  'mcp.startingNote':
    'Nota: il primo avvio potrebbe richiedere più tempo. La disponibilità degli strumenti si aggiornerà automaticamente.',
  'mcp.restartSkipped': (v) =>
    `${v?.['name'] ?? ''} saltato: ${v?.reason ?? ''}`,
  'mcp.restarted': (v) =>
    `${v?.['name'] ?? ''} riavviato in ${v?.duration ?? 0}ms`,
  'mcp.restartEntries': (v) =>
    `Riavviato ${v?.restarted ?? 0}/${v?.total ?? 0} ${v?.['name'] ?? ''} voci${v?.failedReasons ? ` (fallito: ${v.failedReasons})` : ''}`,
  'mcp.source': 'Fonte',
  'mcp.source.extension': 'Estensione',
  'mcp.source.project': 'Progetto MCP (.mcp.json)',
  'mcp.source.workspace': "Impostazioni dell'area di lavoro",
  'mcp.source.user': 'Impostazioni globali',
  'mcp.status': 'Stato',
  'mcp.status.blocked': 'Bloccato',
  'mcp.status.authenticating': 'Autenticazione',
  'mcp.status.authenticationFailed': 'Autenticazione non riuscita',
  'mcp.status.needsAuthentication': 'Necessita di autenticazione',
  'mcp.status.needsApproval': 'Necessita di approvazione',
  'mcp.status.rejected': 'Respinto',
  'mcp.status.connected': 'collegato',
  'mcp.status.connecting': 'collegamento',
  'mcp.status.disconnected': 'disconnesso',
  'mcp.status.disconnectedTitle': 'Disconnesso',
  'mcp.status.disabled': 'disabilitato',
  'mcp.status.ready': 'Pronto',
  'mcp.status.starting':
    'Avvio... (il primo avvio potrebbe richiedere più tempo)',
  'mcp.status.unknown': 'sconosciuto',
  'mcp.tipDesc': 'per mostrare le descrizioni del server e dello strumento',
  'mcp.tipNodesc': 'per nascondere le descrizioni',
  'mcp.tipSchema': 'per mostrare gli schemi dei parametri dello strumento',
  'mcp.tips': '💡 Suggerimenti:',
  'mcp.toolCount': (v) => `Strumento ${v?.count ?? 0}`,
  'mcp.toolsCount': (v) => `Strumenti ${v?.count ?? 0}`,
  'mcp.toolsLabel': 'Utensili:',
  'mcp.title': 'Server MCP',
  'mcp.toolDetail': 'Dettagli dello strumento',
  'mcp.tools': 'Strumenti',
  'mcp.toolsForServer': (v) => `Strumenti per ${v?.name ?? 'Server'}`,
  'mcp.transport': 'Protocollo Trasporti',
  'mcp.use': 'Utilizzo',
  'mcp.userMcp': 'Globale MCP',
  'mcp.workingDirectory': 'Directory di lavoro',
  'goal.aborted': 'Gol annullato',
  'goal.blocked': 'Obiettivo bloccato',
  'goal.usageLimited': "Utilizzo dell'obiettivo limitato",
  'goal.paused': 'Obiettivo in pausa',
  'goal.achieved': 'Obiettivo raggiunto',
  'goal.check': 'Controllo del gol',
  'goal.cleared': 'Obiettivo annullato',
  'goal.failed': "Impossibile raggiungere l'obiettivo",
  'goal.judge': 'Giudice',
  'goal.label': 'Obiettivo',
  'goal.expandDetails': 'Espandi i dettagli',
  'goal.collapseDetails': 'Comprimi i dettagli',
  'goal.lastCheck': 'Ultimo controllo',
  'goal.notYetMet': 'non ancora incontrato',
  'goal.set': 'Obiettivo fissato',
  'goal.statusActive': '/goal attivo',
  'goal.status.active': 'In corso',
  'goal.status.paused': 'In pausa',
  'goal.status.blocked': 'Bloccato',
  'goal.status.usage_limited': 'Utilizzo limitato',
  'goal.status.complete': 'Completare',
  'goal.activity.idle': 'In attesa',
  'goal.activity.running': 'In esecuzione',
  'goal.activity.verifying': 'Verifica',
  'goal.edit': 'Modifica obiettivo',
  'goal.pause': 'Obiettivo in pausa',
  'goal.resume': "Riprendi l'obiettivo",
  'goal.turn': (v) => itPlural(v?.count, 'turno', 'turni'),
  'goal.turnLabel': (v) => `turno ${v?.count ?? 0}`,
  'goal.turns': (v) => itPlural(v?.count, 'turno', 'turni'),
  'goal.turnsOfBudget': (v) =>
    `${v?.count ?? 0} / ${v?.budget ?? 0} ${Number(v?.budget) === 1 ? 'turno' : 'turni'}`,
  'goal.activeOfBudget': (v) => `${v?.used ?? ''} / ${v?.budget ?? ''}`,
  'goal.tokens': (v) => `Token ${v?.used ?? 0}`,
  'goal.tokensOfBudget': (v) => `Token ${v?.used ?? 0} / ${v?.budget ?? 0}`,
  'goals.title': 'Obiettivi',
  'goals.subtitle':
    'Un obiettivo mantiene attiva la sessione finché la condizione non viene soddisfatta. Qui vengono visualizzate solo le sessioni attualmente caricate: un obiettivo avanza solo mentre la relativa sessione è in esecuzione.',
  'goals.loading': 'Caricamento obiettivi…',
  'goals.count': (v) =>
    `${v?.count ?? 0} attivo ${Number(v?.count) === 1 ? 'obiettivo' : 'obiettivi'}`,
  'goals.empty':
    'Nessun obiettivo attivo. Impostane uno con /goal <condizione>.',
  'goals.refresh': 'Aggiorna',
  'goals.new': 'Nuovo obiettivo',
  'goals.workspace': 'Area di lavoro',
  'goals.newHint':
    "L'obiettivo inizia in una nuova sessione e viene eseguito finché la sua condizione non viene mantenuta. Per un turno o un limite temporale forzato, esegui /config model.goalMaxTurns=20 o /config model.goalMaxActiveMinutes=30 nella chat; si applica dopo il riavvio del daemon, agli obiettivi creati successivamente.",
  'goals.condition': 'Condizione',
  'goals.conditionPlaceholder':
    "per esempio. `npm test` esce da 0 e `npm run lint` non riporta alcun avviso (incolla l'output); non modificare i file di test; come guida del modello, fermati come bloccato dopo 20 giri",
  'goals.cancel': 'Annulla',
  'goals.create': "Stabilisci l'obiettivo",
  'goals.creating': 'Avvio…',
  'goals.saving': 'Salvataggio…',
  'goals.save': 'Salva',
  'goals.edit': 'Modifica obiettivo',
  'goals.objective': 'Obiettivo',
  'goals.clear': 'Cancella obiettivo',
  'goals.clearConfirm': (v) =>
    `Cancellare l'obiettivo "${v?.condition ?? ''}"?`,
  'goals.running': 'In esecuzione',
  'goals.idle': 'In attesa',
  'goals.dropped': (v) =>
    `${itPlural(v?.count, 'sessione non raggiungibile', 'sessioni non raggiungibili')}: l’elenco non include tutti gli obiettivi in esecuzione.`,
  'goals.workspacesSkipped': (v) =>
    `${itPlural(v?.count, 'area di lavoro non visualizzata', 'aree di lavoro non visualizzate')} (non attendibili o remote).`,
  'goals.notYetEvaluated': 'non ancora valutato',
  'goals.openSessionHint': 'Apri la sessione di questo obiettivo',
  'goals.viewAll': 'Visualizza tutti gli obiettivi',
  'goals.budget.turns': 'Gira',
  'goals.budget.tokens': 'Token',
  'goals.budget.time': 'Tempo attivo',
  'goals.error.emptyCondition': "Inserisci una condizione per l'obiettivo.",
  'goals.error.clearKeyword': (v) =>
    `"${v?.word ?? ''}" cancella un obiettivo anziché impostarne uno. Descrivi la condizione su cui lavorare.`,
  'goals.error.createFailed': "Impossibile avviare l'obiettivo",
  'goals.error.workspaceUnavailable':
    "L'area di lavoro selezionata non è disponibile o non è attendibile.",
  'goals.error.saveFailed': 'Impossibile salvare il gol',
  'goals.error.goalUnavailable': "L'obiettivo non è più disponibile.",
  'goals.error.requiresObjective': (v) =>
    `/goal ${v?.keyword ?? 'impostato'} richiede un obiettivo.`,
  'goals.error.invalidCommand': 'Comando /goal non valido',
  'goals.error.goalsUnavailable':
    'La visualizzazione degli obiettivi non è disponibile su questa superficie.',
  'goals.error.attachmentsUnsupported':
    'Rimuovere gli allegati prima di utilizzare /goal.',
  'goals.error.editFailed': "Impossibile modificare l'obiettivo",
  'goals.error.pauseFailed': "Impossibile mettere in pausa l'obiettivo",
  'goals.error.resumeFailed': "Impossibile riprendere l'obiettivo",
  'goals.error.clearFailed': "Impossibile cancellare l'obiettivo",
  'goals.error.controlBusy':
    'Un altro controllo goal è ancora in corso. Riprovare una volta terminato.',
  'memory.add': 'Aggiungi',
  'memory.add.desc': 'Scrivi un ricordo durevole',
  'memory.autoDream': (v) =>
    `Auto-sogno: ${v?.status ?? 'sconosciuto'} · ${v?.lastDream ?? 'Mai'} · /dream per eseguire`,
  'memory.autoDreamUnsupported':
    'Le impostazioni del sogno automatico non sono ancora disponibili dalla web-shell.',
  'memory.autoFolder': 'Apri la cartella di memoria automatica',
  'memory.autoMemory': (v) =>
    `Memoria automatica: ${v?.status ?? 'sconosciuto'}`,
  'memory.autoMemoryUnsupported':
    'Le impostazioni di memoria automatica non sono ancora disponibili dalla Web Shell.',
  'memory.autoSkill': (v) =>
    `Abilità automatica: ${v?.status ?? 'sconosciuto'}`,
  'memory.autoSkillUnsupported':
    'Le impostazioni delle competenze automatiche non sono ancora disponibili dalla Web Shell.',
  'memory.chooseScope': 'Scegli dove salvare la memoria',
  'memory.closed': 'Pannello di memoria chiuso.',
  'memory.contentEmpty': 'Il contenuto della memoria è vuoto.',
  'memory.file': 'Archivio di memoria',
  'memory.fileOpen': 'File di memoria aperto.',
  'memory.fileTruncated':
    'Il testo completo del file di memoria non è disponibile. La modifica è disabilitata.',
  'memory.files': 'File di memoria',
  'memory.footer': 'Invio per confermare · Esc per annullare',
  'memory.footer.back': 'Esc per tornare indietro',
  'memory.global': 'Utente',
  'memory.global.desc': 'Salvato nel file della memoria utente globale',
  'memory.globalReadUnsupported':
    "La memoria globale è esterna all'area di lavoro associata, quindi l'attuale API di lettura file del daemon non può aprirne il contenuto.",
  'memory.loading': 'Caricamento memoria...',
  'memory.loadingFile': 'Caricamento file di memoria...',
  'memory.lastDream': '5 ore fa',
  'memory.menu': 'Memoria',
  'memory.never': 'Mai',
  'memory.noFiles': 'Nessun file di memoria trovato.',
  'memory.on': 'Attivo',
  'memory.openFolderUnsupported':
    "L'apertura della cartella di memoria automatica non è ancora disponibile dalla web-shell.",
  'memory.placeholder': (v) => `Scrivi contenuto ${v?.scope ?? 'memoria'}...`,
  'memory.project': 'Area di lavoro',
  'memory.project.desc':
    "Salvato in questo file di memoria dell'area di lavoro",
  'memory.refresh': 'Aggiorna',
  'memory.refresh.desc': 'Ricaricare le informazioni sul file di memoria',
  'memory.refreshed': 'Memoria rinfrescata.',
  'memory.refreshFailed':
    'Impossibile aggiornare la memoria. Per favore riprova.',
  'memory.refreshSuperseded':
    "La memoria è cambiata durante l'aggiornamento. Per favore riprova.",
  'memory.save': 'Salva memoria',
  'memory.savedIn': (v) => `Salvato in ${v?.path ?? ''}`,
  'memory.saved': (v) =>
    `${v?.scope ?? 'Memoria'} salvato: ${v?.bytes ?? 0} byte -> ${v?.path ?? ''}`,
  'memory.saving': 'Salvataggio…',
  'memory.show': 'Spettacolo',
  'memory.show.desc': 'Mostra i file di memoria configurati',
  'memory.status': "File dell'area di lavoro e della memoria utente",
  'memory.unknown': 'sconosciuto',
  'memory.write': 'Scrivere il contenuto della memoria',
  'mode.auto': 'Approvazione del classificatore',
  'mode.auto.desc':
    'Utilizza un classificatore per approvare le chiamate di strumenti sicuri e bloccare o richiedere quelli rischiosi',
  'mode.auto.notice':
    'Modalità automatica abilitata. Un classificatore LLM valuta ogni chiamata allo strumento e approva automaticamente le azioni sicure, blocca quelle rischiose. Per uscire: Maiusc+Tab o /approval-mode predefinito.',
  'mode.footer': '(Utilizzare Invio per selezionare, Esc per annullare)',
  'mode.name.plan': 'piano',
  'mode.name.default': 'predefinito',
  'mode.name.auto-edit': 'modifica automatica',
  'mode.name.auto': 'auto',
  'mode.name.yolo': 'yolo',
  'plan.toggle.on': 'Pianificare prima di eseguire',
  'plan.toggle.off': (v) =>
    `Pianificazione; eseguire con ${v?.mode} dopo l'approvazione. Fare clic per uscire dalla pianificazione.`,
  'approval.option.executePlan': (v) => `Approvare ed eseguire · ${v?.mode}`,
  'mode.label.plan': 'Piano',
  'mode.label.default': 'Chiedi approvazione',
  'mode.label.auto-edit': 'Modifica automatica',
  'mode.label.auto': 'Approvazione del classificatore',
  'mode.label.yolo': 'Accesso completo',
  'mode.listLabel.plan': 'Piano (piano)',
  'mode.listLabel.default': 'Chiedi approvazione (impostazione predefinita)',
  'mode.listLabel.auto-edit': 'Modifica automatica (modifica automatica)',
  'mode.listLabel.auto': 'Approvazione classificatore (automatica)',
  'mode.listLabel.yolo': 'Accesso completo (yolo)',
  'mode.desc.plan': 'Analizzare solo, non modificare file o eseguire comandi',
  'mode.desc.default':
    'Chiedi prima di eseguire comandi, modificare file o accedere a risorse esterne',
  'mode.desc.auto-edit':
    "Approva automaticamente le modifiche ai file e chiedi informazioni prima dell'esecuzione dei comandi o di altre azioni sensibili",
  'mode.desc.auto':
    'Valuta automaticamente i rischi degli strumenti, esegui azioni sicure e conferma quelle rischiose',
  'mode.desc.yolo':
    'Approva automaticamente tutte le chiamate agli strumenti in contesti attendibili',
  'mode.select': 'Modalità di approvazione',
  'mode.changePending':
    'È in sospeso un cambio di modalità o una conferma del piano. Riprovare al termine.',
  'mode.autoApproved': (v) =>
    v?.tool
      ? `Approvato automaticamente: ${v.tool}`
      : 'Chiamata strumento in sospeso approvata automaticamente dal cambio di modalità.',
  'mode.auto-edit': 'Accetta automaticamente le modifiche',
  'mode.auto-edit.desc':
    'Approva automaticamente le operazioni di lettura/scrittura dei file',
  'mode.default': 'Modalità predefinita',
  'mode.default.desc': 'Chiedi prima di ogni chiamata allo strumento',
  'mode.plan': 'Modalità pianificazione',
  'mode.plan.desc': 'Analizza e pianifica senza utilizzare strumenti',
  'mode.unknown': 'modalità sconosciuta',
  'mode.yolo': 'Modalità YOLO',
  'mode.yolo.desc': 'Approva automaticamente tutte le operazioni',
  'plan.title': 'Piano',
  'model.contextWindow': 'Finestra di contesto',
  'model.contextWindow.unknown': '(sconosciuto)',
  'model.current': (v) => `corrente: ${v?.model ?? 'sconosciuto'}`,
  'model.modality': 'Modalità',
  'model.modality.text': 'testo',
  'model.modality.textOnly': 'solo testo',
  'model.modality.image': 'immagine',
  'model.modality.pdf': 'pdf',
  'model.modality.audio': 'audio',
  'model.modality.video': 'video',
  'model.baseUrl': 'URL di base',
  'model.apiKey': 'Chiave API',
  'model.default': '(predefinito)',
  'model.notSet': '(non impostato)',
  'model.footer': 'Inserisci seleziona, ↑↓ naviga, Esc chiudi',
  'model.searchHint': 'Premere / per cercare',
  'model.fastHint': 'per suggerimenti e attività collaterali',
  'model.refresh': 'Aggiorna modelli',
  'model.refreshing': 'Aggiornamento dei modelli…',
  'model.refreshFailed': (v) =>
    `Impossibile aggiornare i modelli: ${v?.error ?? ''}`,
  'model.noMatch': (v) => `Nessun modello corrispondente a "${v?.query ?? ''}"`,
  'model.unavailable':
    'I modelli non sono disponibili; verrà utilizzato il daemon predefinito.',
  'model.none': 'Nessun modello disponibile',
  'model.select': 'Seleziona modello',
  'model.favorites': 'Preferiti',
  'model.recent': 'Usato di recente',
  'model.pin': 'Aggiungi ai preferiti',
  'model.unpin': 'Rimuovi dai preferiti',
  'model.shortcuts': 'Scorciatoie del modello',
  'model.section': 'Modello',
  'model.search': 'Cerca modelli',
  'reasoning.options': 'Opzioni',
  'reasoning.thinking': 'Ragionamento',
  'reasoning.thinkingOff': 'Pensando',
  'reasoning.effort': 'Sforzo',
  'reasoning.effort.none': 'Disattivato',
  'reasoning.effort.default': 'Attivo',
  'reasoning.effort.low': 'Basso',
  'reasoning.effort.medium': 'Medio',
  'reasoning.effort.high': 'Alto',
  'reasoning.effort.xhigh': 'Molto alto',
  'reasoning.effort.max': 'Massimo',
  'reasoning.effort.hint':
    'Abilita il ragionamento esteso prima di rispondere. Scegli Disattiva per risposte più rapide.',
  'reasoning.updateFailed': 'Impossibile aggiornare le opzioni di ragionamento',
  'model.setFast': 'Imposta il modello veloce',
  'model.setVoice': 'Imposta il modello vocale',
  'auth.purpose.label': 'Scopo del modello',
  'auth.purpose.chat': 'Conversazione',
  'auth.purpose.chatHint':
    'Utilizza questo provider per la conversazione. Il modello corrente viene mantenuto quando viene incluso nella configurazione.',
  'auth.purpose.image': 'Generazione di immagini',
  'auth.purpose.voice': 'Trascrizione vocale',
  'auth.purpose.realtime': 'Voce dal vivo',
  'auth.purpose.imageHint':
    "Utilizza un endpoint di generazione di immagini HTTPS compatibile con DashScope o MiniMax senza query o frammenti. L'aggiunta di questo modello mantiene il tuo modello di conversazione.",
  'auth.purpose.voiceHint':
    "Utilizza i completamenti chat OpenAI con qwen3-asr-flash, qwen3-asr-flash-realtime, fun-asr-realtime o paraformer-realtime. L'aggiunta di questo modello mantiene il tuo modello di conversazione.",
  'model.setAdvisor': 'Imposta il modello del consulente',
  'model.setImage': 'Imposta il modello di immagine',
  'model.useMain': 'Usa il modello principale',
  'model.disabled': 'Disattivato',
  'model.setVision': 'Imposta il modello di visione',
  'model.switch': 'Cambia modello',
  'model.unknown': 'sconosciuto',
  'resume.current': 'attuale',
  'resume.activePrompt': 'richiesta attiva',
  'resume.filter': 'Filtra',
  'resume.noMatch': (v) =>
    `Nessuna sessione corrispondente a "${v?.query ?? ''}"`,
  'resume.none': 'Nessuna sessione da riprendere',
  'resume.pressSearch': 'Premere / per cercare',
  'resume.search': 'Cerca',
  'resume.title': 'Riprendi la sessione',
  'parallelAgents.title': 'Agenti paralleli',
  'parallelAgents.done': (v) => `${v?.done ?? 0}/${v?.total ?? 0} fatto`,
  'parallelAgents.failed': (v) => `${v?.count ?? 0} non è riuscito`,
  'skills.actions': 'Azioni di abilità',
  'skills.disable': 'Disabilita',
  'skills.disableInWorkspace': "Disabilita in quest'area di lavoro",
  'skills.disabled': 'Abilità disabilitata.',
  'skills.enable': 'Abilitare',
  'skills.enabled': 'Abilità abilitata.',
  'skills.install.action': 'Carica',
  'skills.install.description':
    'Installa una competenza da GitHub, una cartella locale o un archivio ZIP.',
  'skills.install.archiveHelp': (v) =>
    `ZIP: ${v?.compressed ?? ''} MiB compresso, ${v?.expanded ?? ''} MiB estratto, voci ${v?.entries ?? ''}; root SKILL.md fino a ${v?.manifest ?? ''} MiB. L'installazione continua al termine del caricamento.`,
  'skills.install.legacyHelp':
    'Fino a 64 MiB totali, 32 MiB per file e 2000 file.',
  'skills.install.legacyZipHelp':
    'ZIP fino a 7.864.071 byte; 64 MiB estratti, 32 MiB per file e 2000 file.',
  'skills.install.error.archiveTooLarge': (v) =>
    `L'archivio ZIP supera il limite di compressione MiB ${v?.limit ?? ''}.`,
  'skills.install.error.archivePackageTooLarge':
    "L'archivio supera i 200 MiB estratti oppure la sua radice SKILL.md supera i 32 MiB.",
  'skills.install.error.archiveEntries':
    "L'archivio contiene troppe voci ZIP (max 4096, incluse cartelle e metadati ignorati).",
  'skills.install.error.zipUpgrade':
    'Questo daemon accetta file ZIP fino a 7.864.071 byte. Aggiorna il daemon per caricare archivi più grandi.',
  'skills.install.checkingResult': "Verifica del risultato dell'installazione…",
  'skills.install.stillRunning':
    "L'installazione è ancora in esecuzione. Controlla di nuovo il risultato; l'archivio non verrà caricato nuovamente.",
  'skills.install.resultUnknown':
    "Impossibile confermare il risultato dell'installazione. Ricontrollare; ciò non significa che l'installazione non sia riuscita.",
  'skills.install.notCommitted': 'Questo archivio non è stato installato.',
  'skills.install.recoveryRequired':
    "È necessario il ripristino dell'installazione. Conservare i percorsi di ripristino mostrati di seguito.",
  'skills.install.checkResult': 'Controlla il risultato',
  'skills.install.stopChecking': 'Smetti di controllare',
  'skills.install.stoppedChecking':
    "Ho smesso di controllare. Ciò non annulla o annulla l'installazione. Verificane l'esito prima di effettuare nuovamente il caricamento.",
  'skills.install.cancelRequest': "Annulla l'installazione",
  'skills.install.activationWarning': (v) =>
    `Installato, ma l'attivazione del runtime non è riuscita: ${v?.detail ?? ''}`,
  'skills.install.error.authentication':
    "Per caricare le competenze è necessaria l'autenticazione.",
  'skills.install.error.folderRequired':
    'Inserisci il percorso di una cartella.',
  'skills.install.error.githubRequired': 'Inserisci un URL GitHub SKILL.md.',
  'skills.install.error.invalidName':
    'Inserisci un nome come mia-competenza utilizzando solo lettere ASCII, cifre, punti, trattini bassi o trattini.',
  'skills.install.error.manifestMissing':
    'Il pacchetto deve contenere un file SKILL.md nella radice.',
  'skills.install.error.invalidPackage':
    'Correggi il file segnalato o la struttura del pacchetto, quindi carica nuovamente la competenza.',
  'skills.install.error.frontmatter':
    "Inserisci l'apertura --- sulla prima riga di SKILL.md (rimuovi eventuali righe vuote iniziali) e aggiungi una chiusura --- dopo i campi YAML.",
  'skills.install.error.invalidManifest':
    'Apri SKILL.md, correggi il campo sopra riportato, quindi carica nuovamente la skill.',
  'skills.install.error.nameMismatch':
    'Fai in modo che il nome della competenza inserito corrisponda al nome in SKILL.md, quindi carica nuovamente la competenza.',
  'skills.install.error.unsafePath':
    'Utilizzare una normale directory e file delle competenze invece di collegamenti simbolici e controllare il percorso di installazione segnalato.',
  'skills.install.error.packageTooLarge':
    "La competenza supera il limite dell'installatore di 32 MiB per file o 64 MiB totali.",
  'skills.install.error.tooManyFiles':
    'Il pacchetto abilità contiene troppi file (max 2000).',
  'skills.install.error.zipTooLarge':
    'Il file ZIP non deve superare i 7.864.071 byte.',
  'skills.install.error.invalidFolder':
    'Inserisci una cartella di competenze locale valida.',
  'skills.install.error.githubFailed':
    "Impossibile scaricare la competenza da GitHub. Controlla l'URL o l'autenticazione e riprova.",
  'skills.install.error.invalidScope':
    "Scegli l'area di lavoro o il percorso di installazione globale.",
  'skills.install.error.invalidSource':
    'Il daemon non riconosce questa origine di caricamento. Riavviare il daemon aggiornato e riprovare.',
  'skills.install.error.notFound':
    'La competenza richiesta non è stata trovata.',
  'skills.install.error.nameRequired': 'Inserisci il nome della competenza.',
  'skills.install.error.untrusted':
    'Affidati a questo area di lavoro prima di caricare le competenze.',
  'skills.install.failed': 'Impossibile caricare la competenza.',
  'skills.install.folder': 'Cartella locale',
  'skills.install.folderPath': 'Percorso della cartella',
  'skills.install.githubUrl': 'URL SKILL.md',
  'skills.install.name': "Nome dell'abilità",
  'skills.install.scope': 'Installa su',
  'skills.install.scope.global': 'Globale',
  'skills.install.scope.workspace': 'Area di lavoro',
  'skills.install.selectZip': 'Seleziona un archivio ZIP.',
  'skills.install.title': 'Carica abilità',
  'skills.install.succeeded': (v) =>
    `Abilità "${v?.['name'] ?? ''}" installata correttamente.`,
  'skills.install.zipSelected': (v) => `Selezionato: ${v?.['name'] ?? ''}`,
  'skills.delete.action': 'Elimina abilità',
  'skills.delete.description': (v) =>
    `Eliminare "${v?.['name'] ?? ''}" dal disco? Questa operazione non può essere annullata.`,
  'skills.delete.failed': 'Impossibile eliminare la competenza.',
  'skills.delete.succeeded': (v) =>
    `Abilità "${v?.['name'] ?? ''}" eliminata correttamente.`,
  'skills.delete.title': 'Eliminare la competenza?',
  'skills.empty': 'Nessuna competenza disponibile.',
  'skills.count': (v) =>
    [
      `Competenze ${v?.count ?? 0}`,
      ...(v?.enabled ? [`${v.enabled} abilitato`] : []),
      ...(v?.disabled ? [`${v.disabled} disabilitato`] : []),
    ].join(', '),
  'skills.details': 'Dettagli sulle abilità',
  'skills.extension': 'Estensione',
  'skills.filter.all': 'Tutti',
  'skills.filter.bundled': 'Integrato',
  'skills.filter.extension': 'Estensioni',
  'skills.filter.label': 'Filtra le competenze per fonte',
  'skills.filter.project': "Impostazioni dell'area di lavoro",
  'skills.filter.status.all': 'Tutti',
  'skills.filter.status.disabled': 'Disattivato',
  'skills.filter.status.enabled': 'Attivo',
  'skills.filter.status.label': 'Filtra le competenze per stato',
  'skills.filter.user': 'Impostazioni globali',
  'skills.hint': 'Suggerimento',
  'skills.invocation': 'Invocazione',
  'skills.level': 'Ambito',
  'skills.level.bundled': 'In bundle',
  'skills.level.extension': 'Estensione',
  'skills.level.project': 'Progetto',
  'skills.level.user': 'Globale',
  'skills.loading': 'Caricamento competenze...',
  'skills.manualReference': 'Riferimento manuale',
  'skills.manualReferenceHint':
    'Il modello non può scoprire questa abilità automaticamente. Fare riferimento manualmente.',
  'skills.model': 'Modello',
  'skills.modelAccess': 'Accesso al modello',
  'skills.modelAccess.disabled': 'Non richiamabile dal modello',
  'skills.modelAccess.enabled': 'Modello invocabile',
  'skills.modelInvocable': 'Modello',
  'skills.noDescription': 'Nessuna descrizione',
  'skills.noMatches': 'Nessuna abilità corrispondente.',
  'skills.notToggleable':
    'Questa abilità non può essere abilitata o disabilitata.',
  'skills.run': 'Abilità di riferimento',
  'skills.search': 'Cerca competenze...',
  'skills.settingUpdated': "Impostazione dell'area di lavoro aggiornata.",
  'skills.settingUpdatedAvailabilityUnchanged':
    "Impostazione dell'area di lavoro aggiornata. La disponibilità effettiva delle Abilità non è cambiata.",
  'skills.settingUnchanged':
    "La competenza dispone già dell'impostazione dell'area di lavoro richiesta; nessuna impostazione è stata modificata.",
  'skills.status': 'Stato',
  'skills.status.disabled': 'disabilitato',
  'skills.status.enabled': 'abilitato',
  'skills.toggleFailed': 'Impossibile aggiornare la competenza.',
  'skills.error.inactiveExtension':
    "Questa abilità appartiene a un'estensione inattiva. Abilita prima l'estensione.",
  'skills.toggleUnsupported':
    'Il daemon connesso non supporta le azioni di abilitazione o disabilitazione delle abilità.',
  'skills.title': 'Competenze',
  'plugins.backToChat': 'Torniamo alla conversazione',
  'plugins.extensions': 'Estensioni',
  'plugins.agents': 'Agenti',
  'plugins.mcp': 'MCP',
  'plugins.sections': 'Sezioni dei plugin',
  'plugins.skills': 'Competenze',
  'plugins.title': 'Plugin',
  'plugins.tools': 'Strumenti',
  'stats.accepted': 'Accettato:',
  'stats.agreementRate': 'Tasso di contratto complessivo:',
  'stats.api': 'API',
  'stats.apiTime': "Orario dell'API",
  'stats.avgDuration': 'Durata media',
  'stats.avgLatency': 'Latenza media',
  'stats.cached': 'Memorizzato nella cache',
  'stats.cacheDesc':
    'di token di input sono stati serviti dalla cache, riducendo i costi.',
  'stats.calls': 'Chiamate',
  'stats.codeChanges': 'Modifiche al codice',
  'stats.decisionSummary': "Riepilogo delle decisioni dell'utente",
  'stats.duration': 'Durata',
  'stats.errors': 'Errori',
  'stats.inputTokens': 'Token di input',
  'stats.metric': 'Metrico',
  'stats.modelStats': 'Statistiche del modello',
  'stats.modelTip':
    "Suggerimento: per un'analisi completa dei token, eseguire il modello /stats.",
  'stats.modelUsage': 'Utilizzo del modello',
  'stats.modified': 'Modificato:',
  'stats.noApiCalls':
    'In questa sessione non sono state effettuate chiamate API.',
  'stats.noToolCalls':
    'Non sono state effettuate chiamate allo strumento in questa sessione.',
  'stats.outputTokens': 'Token di uscita',
  'stats.overview': 'Panoramica della sessione',
  'stats.performance': 'Prestazione',
  'stats.prompts': 'Richiede',
  'stats.rejected': 'Respinto:',
  'stats.reqs': 'Richieste',
  'stats.requests': 'Richieste',
  'stats.savingsHighlight': 'Evidenziazione del risparmio:',
  'stats.successRate': 'Tasso di successo',
  'stats.thoughts': 'Pensieri',
  'stats.title': 'Statistiche della sessione',
  'stats.tokens': 'Token',
  'stats.toolCalls': 'Chiamate degli strumenti',
  'stats.toolName': 'Nome dello strumento',
  'stats.toolStats': 'Statistiche degli strumenti',
  'stats.toolTime': 'Tempo dello strumento',
  'stats.total': 'Totale',
  'stats.totalReviewed': 'Totale suggerimenti esaminati:',
  'contextUsage.refresh': 'Aggiorna',
  'contextUsage.remaining': 'Rimanente',
  'contextUsage.advanced': 'Avanzate · utilizzo per categoria',
  'contextUsage.snapshot': 'Istantanea',
  'contextUsage.viewCurrent': 'Visualizza il contesto attuale',
  'contextUsage.compress': 'Comprimi il contesto',
  'contextUsage.compressing': 'Compressione…',
  'contextUsage.compressed':
    'Compressione completata. Utilizzo del contesto aggiornato.',
  'contextUsage.compressedUnknown':
    'Compressione completata. Utilizzo del contesto aggiornato.',
  'managed.compression.unconfirmed':
    'La compressione non è confermata. Controllane lo stato prima di continuare.',
  'managed.compression.recoveryBlocked':
    'La compressione è in attesa di recupero.',
  'managed.compression.confirm': 'Controlla lo stato della compressione',
  'managed.compression.storage':
    'Impossibile salvare la richiesta di compressione. La compressione non è stata avviata.',
  'managed.compression.storageUpdate':
    "Impossibile salvare l'ultimo stato di compressione. Controllalo di nuovo dopo l'aggiornamento.",
  'managed.compression.conflict':
    'Il contesto è cambiato. Controlla il suo stato più recente e riprova.',
  'managed.compression.busy':
    'La sessione è occupata. Attendi che sia inattiva prima di compattarla.',
  'contextUsage.compressCancelled':
    "Richiesta cancellazione. Aggiorna per verificare l'utilizzo corrente.",
  'contextUsage.compressInterrupted':
    "La connessione è cambiata durante la compressione. Aggiorna per verificare l'utilizzo corrente.",
  'contextUsage.compressFailed':
    'La compressione non è riuscita. Puoi riprovare.',
  'contextUsage.previewTruncated':
    "Questo file è di grandi dimensioni; l'anteprima ne mostra solo l'inizio.",
  'contextUsage.compressRefreshFailed':
    "Compressione completata, ma non è stato possibile aggiornare l'utilizzo. Utilizzare Aggiorna per riprovare.",
  'contextUsage.compressUnavailable':
    "Richiede una sessione inattiva e connessa con l'autorizzazione per comprimere il contesto.",
  'contextCompression.result': (v) =>
    `Contesto compresso ${v?.from ?? ''} → ${v?.to ?? ''}`,
  'contextCompression.instructionsTruncated': (v) =>
    `Le istruzioni di compressione sono state troncate ai caratteri ${v?.max ?? ''}.`,
  'contextCompression.noop': 'Nessuna compressione necessaria.',
  'contextUsage.retry': 'Riprova',
  'contextUsage.loadError': "Impossibile caricare l'utilizzo del contesto.",
  'contextUsage.previousReading':
    'Impossibile aggiornare. Mostra una lettura precedente.',
  'contextUsage.unavailable':
    "L'utilizzo del contesto non è disponibile per questa sessione.",
  'contextUsage.unknown':
    "L'utilizzo del contesto non è stato ancora osservato per questa sessione.",
  'tokenUsage.total': 'Token totali',
  'tokenUsage.avgLatency': 'Latenza media',
  'tokenUsage.firstToken': 'Primo token',
  'tokenUsage.generation': 'Generazione',
  'tokenUsage.outputSpeed': 'Velocità di uscita',
  'tokenUsage.tokensPerSecond': (v) => `${v?.rate ?? ''} tok/s`,
  'tokenUsage.cachedDetail': (v) =>
    `Cache: ${v?.count ?? 0} (${v?.percent ?? '0.0'}%)`,
  'tokenUsage.input': 'Input',
  'tokenUsage.inputWithCacheRate': (v) =>
    `${v?.count ?? 0} (velocità di cache: ${v?.percent ?? '0.0'}%)`,
  'tokenUsage.loadError': "Impossibile caricare l'utilizzo.",
  'tokenUsage.models': 'Per modello',
  'tokenUsage.noData': 'Nessuna chiamata API ancora in questa sessione.',
  'tokenUsage.open': 'Utilizzo e durata della sessione',
  'tokenUsage.output': 'Produzione totale',
  'tokenUsage.refresh': 'Aggiorna',
  'tokenUsage.retry': 'Riprova',
  'tokenUsage.agents': 'Per agente',
  'tokenUsage.mainAgent': 'Agente principale',
  'timeline.title': 'Cronologia di esecuzione',
  'timeline.start': 'Avvia',
  'timeline.end': 'FINE',
  'timeline.pin': 'Spilla per confronto',
  'timeline.zoom': 'Zoom sulla selezione',
  'timeline.reset': 'Ripristina',
  'timeline.selection': 'Selezione',
  'timeline.reference': 'Riferimento',
  'timeline.elapsed': 'Trascorso',
  'timeline.work': 'Lavoro cumulativo',
  'timeline.wait': 'Aspettare',
  'timeline.model': 'Modello',
  'timeline.tool': 'Strumento',
  'timeline.agent': 'Agente',
  'timeline.gap': 'Nessuna attività registrata',
  'timeline.summary': (v) => `Campate ${v?.spans ?? 0} · ${v?.duration ?? ''}`,
  'timeline.backgroundMemory': (v) =>
    `Memoria di background · ${v?.runs ?? 0} funziona · ${v?.spans ?? 0} si estende`,
  'timeline.truncated':
    'La sequenza temporale mostra solo gli intervalli di esecuzione recenti.',
  'timeline.note':
    'Il lavoro aggiunge tempi di modello e strumento, comprese chiamate parallele ed eventuali approvazioni. Le attese esplicite contano una volta e possono sovrapporsi al lavoro. Le lacune sono sconosciute.',
  'tokenUsage.thoughts': 'Ragionamento',
  'tokenUsage.title': 'Utilizzo e tempo',
  'tokenUsage.updatedAt': (v) => `${v?.time ?? ''} aggiornato`,
  'tokenUsage.successDetail': (v) =>
    String(v?.failed ?? '0') === '0'
      ? `Tutte le richieste ${v?.requests ?? 0} sono riuscite`
      : `${v?.failed} delle richieste ${v?.requests ?? 0} non sono riuscite`,
  'tokenUsage.totalTime': 'Tempo totale',
  'tokenUsage.attributedTime': 'Tempo attribuito',
  'tokenUsage.tokens': 'Token',
  'tokenUsage.inputTotal': (v) => `Ingresso: ${v?.count ?? 0}`,
  'tokenUsage.time': 'Tempo',
  'tokenUsage.performance': 'Modelli',
  'tokenUsage.timeTotal': (v) => `${v?.duration ?? ''} totale`,
  'tokenUsage.attributedTimeTotal': (v) => `${v?.duration ?? ''} attribuito`,
  'tokenUsage.tokenComposition': (v) =>
    `Ingresso ${v?.input ?? 0} (velocità cache: ${v?.percent ?? '0.0'}%) · Uscita ${v?.output ?? 0}`,
  'tokenUsage.uncachedDetail': (v) =>
    `Ingresso non memorizzato nella cache: ${v?.count ?? 0}`,
  'tokenUsage.unknownCacheInput': (v) =>
    `Ingresso (cache non disponibile): ${v?.count ?? 0}`,
  'tokenUsage.outputDetail': (v) =>
    `Uscita: ${v?.count ?? 0} (ragionamento ${v?.thoughts ?? 0})`,
  'tokenUsage.rowCacheRate': (v) => `cache ${v?.percent ?? '0.0'}%`,
  'tokenUsage.timeComposition': (v) =>
    `API ${v?.api ?? '0.0'}% · Strumenti ${v?.tools ?? '0.0'}%`,
  'tokenUsage.apiTime': (v) =>
    `API ${v?.duration ?? ''} · ${v?.percent ?? '0.0'}%`,
  'tokenUsage.toolTime': (v) =>
    `Strumenti ${v?.duration ?? ''} · ${v?.percent ?? '0.0'}%`,
  'tokenUsage.apiRequests': (v) =>
    `API · ${v?.count ?? 0} ${String(v?.count) === '1' ? 'richiesta' : 'richieste'}`,
  'tokenUsage.calls': (v) =>
    `${v?.count ?? 0} ${String(v?.count) === '1' ? 'chiamata' : 'chiamate'}`,
  'tokenUsage.unsuccessfulCount': (v) => `${v?.count ?? 0} non riuscito`,
  'tokenUsage.toolDetail': (v) =>
    `${v?.name ?? ''} · medio ${v?.duration ?? ''} · ${v?.success ?? 0}/${v?.count ?? 0} riuscito`,
  'tokenUsage.fullToolDetail': (v) =>
    `${v?.name ?? ''} · ${v?.duration ?? ''} media per chiamata completa · ${v?.success ?? 0}/${v?.count ?? 0} riuscita`,
  'tokenUsage.showMore': (v) =>
    `Mostra ${v?.count ?? 0} altro · ${v?.duration ?? ''}`,
  'tokenUsage.showFewer': 'Mostra meno',
  'tokenUsage.approvalTimeNote':
    "Le durate dello strumento includono il tempo trascorso in attesa dell'approvazione.",
  'tokenUsage.excludedTime': 'Tempo utensile escluso',
  'tokenUsage.overlapTime': (v) => `Sovrapposizione: ${v?.duration ?? ''}`,
  'tokenUsage.unallocatedTime': (v) => `Non allocato: ${v?.duration ?? ''}`,
  'tokenUsage.overlapTimeNote':
    'Il tempo di sovrapposizione viene visualizzato anche negli strumenti nidificati o nelle chiamate API.',
  'tokenUsage.unallocatedTimeNote':
    'Il tempo non assegnato può includere lavoro già conteggiato altrove o lavoro mancante dal totale.',
  'tokenUsage.cached': 'Cache',
  'tokenUsage.speedDetails': 'Andamento della velocità',
  'tokenUsage.cacheHit': 'Hit della cache',
  'tokenUsage.modelCount': (v) =>
    `${v?.count ?? 0} ${String(v?.count) === '1' ? 'modello' : 'modelli'}`,
  'tokenUsage.tools': 'Strumenti',
  'tokenUsage.toolAverage': (v) => `medio ${v?.duration ?? ''}`,
  'tokenUsage.timedRequests': (v) => `${v?.count ?? 0} richieste a tempo`,
  'tokenUsage.trendWindow': (v) =>
    `Ultime ${Number(v?.count ?? 0).toLocaleString('it-IT')} ${Number(v?.count) === 1 ? 'osservazione' : 'osservazioni'}`,
  'tokenUsage.trendTitle': 'Velocità nel tempo',
  'tokenUsage.trendMode': 'Metrica della velocità',
  'tokenUsage.trendSeconds': 'secondi',
  'tokenUsage.trendRange': "Intervallo di tempo che termina all'ultimo evento",
  'tokenUsage.trendAll': 'Tutti',
  'tokenUsage.effective': 'Velocità effettiva',
  'tokenUsage.generationSpeed': 'Velocità di generazione',
  'tokenUsage.previous': 'rispetto alla finestra precedente',
  'tokenUsage.legacyTrend': 'Legacy: solo generazione (≥100 ms).',
  'tokenUsage.timingLimit': (v) =>
    `La cronologia dei tempi potrebbe essere incompleta (${v?.count ?? 0}/modello). Nessun confronto.`,
  'tokenUsage.failureLimit': (v) =>
    `La cronologia dei guasti potrebbe essere incompleta (${v?.count ?? 0}/modello).`,
  'tokenUsage.trendNote': (v) =>
    `${v?.count ?? 0} si trova nell'ultima · finestra campione · × non riuscita · — nessun dato`,
  'tokenUsage.trendTooltipHint':
    'Passa il mouse o strofina il grafico per ispezionare un secchio.',
  'tokenUsage.trendNoSamplesInBin': 'Nessun campione in questo intervallo.',
  'tokenUsage.trendFailure': (v) => `Non riuscito · ${v?.kind ?? ''}`,
  'tokenUsage.trendTtftOnly': (v) => `Primo token ${v?.ttft ?? ''}`,
  'tokenUsage.trendOutput': (v) =>
    `Token di uscita ${v?.count ?? 0} in ${v?.duration ?? ''}`,
  'tokenUsage.speedSpread': (v) =>
    `p50 ${v?.p50 ?? ''} · p10–p90 ${v?.p10 ?? ''}–${v?.p90 ?? ''} tok/s`,
  'tokenUsage.failuresByKind': (v) => `Non riuscito: ${v?.kinds ?? ''}`,
  'tokenUsage.unknown': 'Non disponibile',
  'tokenUsage.apiTimeOnly': "Tempo dell'API",
  'tokenUsage.toolTimeUnavailable':
    'Il tempo dello strumento non è disponibile da questo backend.',
  'tokenUsage.allModels': 'Tutti i modelli',
  'tokenUsage.otherModels': 'Altri modelli',
  'tokenUsage.cachedDetailMeasured': (v) =>
    `Cache: ${v?.count ?? 0} (${v?.percent ?? '0.0'}% di ${v?.measured ?? 0})`,
  'tokenUsage.tokenCompositionPartialCache': (v) =>
    `Ingresso ${v?.input ?? 0} (${v?.cached ?? 0} memorizzato nella cache di ${v?.measured ?? 0} misurato, ${v?.percent ?? '0.0'}%; cache ${v?.unknown ?? 0} non disponibile) · Uscita ${v?.output ?? 0}`,
  'tokenUsage.tokenCompositionNoCache': (v) =>
    `Ingresso ${v?.input ?? 0} · Uscita ${v?.output ?? 0}`,
  'tokenUsage.unavailable': "L'utilizzo non è disponibile per questa sessione.",
  'tokenUsage.bar.turns': (v) => itPlural(v?.count, 'turno', 'turni'),
  'tokenUsage.bar.tokens': (v) => `${v?.count ?? 0} tok`,
  'tokenUsage.bar.cacheHit': (v) => `Riscontro cache ${v?.percent ?? 0}%.`,
  'tokenUsage.bar.detailTokens': (v) =>
    `Totale ${v?.total ?? 0} · Ingresso ${v?.input ?? 0} (cache ${v?.cached ?? 0}) · Uscita ${v?.output ?? 0}`,
  'tokenUsage.bar.speedRecentEffective': (v) =>
    `${v?.model ? `${v.model} · ` : ''}${v?.count ?? 0} ${Number(v?.count) === 1 ? 'richiesta principale' : 'principali richieste'} recente (incl. TTFT): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedRecentGeneration': (v) =>
    `${v?.model ? `${v.model} · ` : ''}${v?.count ?? 0} ${Number(v?.count) === 1 ? 'richiesta principale' : 'principali richieste'} recente (solo generazione): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedModelEffective': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Modello cumulativo (incl. TTFT): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedModelGeneration': (v) =>
    `${v?.model ? `${v.model} · ` : ''}Cumulativo modello (solo generazione): ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedGenDetail': (v) => `Generazione ${v?.speed ?? ''}`,
  'tokenUsage.bar.speedSessionAvg': (v) => `Sessione media ${v?.speed ?? ''}`,
  'tokenUsage.history.title': 'Cronologia dal vivo · 1 min',
  'tokenUsage.history.minutesSection': 'Al minuto',
  'tokenUsage.history.cache': 'Hit della cache',
  'tokenUsage.history.context': 'Ultimo input',
  'tokenUsage.history.avg': 'Media',
  'tokenUsage.history.requests': 'Chiamate',
  'tokenUsage.history.errors': 'Errori',
  'tokenUsage.history.tools': 'Strumenti',
  'tokenUsage.history.turns': "L'utente gira",
  'tokenUsage.history.slow': 'Il più lento',
  'tokenUsage.history.truncated': 'Dati più vecchi omessi',
  'tokenUsage.history.retry': 'Riprova',
  'tokenUsage.history.compression': 'Compressione',
  'tokenUsage.history.modelChange': 'Interruttore del modello',
  'tokenUsage.history.jump': 'Vai a girare',
  'channelEvents.title': 'Eventi del canale',
  'channelEvents.subtitle':
    'Cosa ha fatto ciascun canale: cosa ha accettato o saltato, cosa ha pubblicato, come si sono spostati i suoi compiti e come sono andati i suoi sondaggi.',
  'channelEvents.refresh': 'Aggiorna',
  'channelEvents.filterChannel': 'Canale',
  'channelEvents.allChannels': 'Tutti i canali',
  'channelEvents.filterType': 'Tipo',
  'channelEvents.typeAll': 'Tutti',
  'channelEvents.type.inbound': 'In entrata',
  'channelEvents.type.outbound': 'In uscita',
  'channelEvents.type.task': 'Attività',
  'channelEvents.type.poll': 'Sondaggio',
  'channelEvents.outcome.accepted': 'Accettato',
  'channelEvents.outcome.skipped': 'Saltato',
  'channelEvents.outcome.posted': 'Pubblicato',
  'channelEvents.outcome.suppressed': 'Soppresso',
  'channelEvents.outcome.posting': 'Pubblicazione',
  'channelEvents.outcome.failed': 'Non riuscito',
  'channelEvents.outcome.failed_ambiguous':
    'Non riuscito (potrebbe aver pubblicato)',
  'channelEvents.outcome.ok': 'OK',
  'channelEvents.outcome.degraded': 'Degradato',
  'channelEvents.outcome.recovered': 'Recuperato',
  'channelEvents.outcome.running': 'In esecuzione',
  'channelEvents.outcome.delivered': 'Consegnato',
  'channelEvents.outcome.retired': 'Pensionato',
  'channelEvents.outcome.reply_pending': 'Risposta in sospeso',
  'channelEvents.outcome.cancelled': 'Annullato',
  'channelEvents.emptyTitle': 'Nessun evento ancora',
  'channelEvents.emptyDescription':
    'Gli eventi vengono visualizzati non appena un canale esegue un sondaggio, riceve un messaggio o pubblica una risposta.',
  'channelEvents.errorTitle': 'Impossibile caricare gli eventi del canale',
  'channelEvents.unavailable':
    'Gli eventi del canale richiedono la gestione del canale in questa area di lavoro.',
  'channelEvents.truncated': 'Gli eventi precedenti non vengono visualizzati.',
  'channelEvents.loading': 'Caricamento eventi…',
  'channelEvents.duration': (v) => `${v?.ms ?? 0} ms`,
  'channelEvents.notifications': (v) =>
    itPlural(v?.count, 'notifica', 'notifiche'),
  'channelEvents.moreFiltered': (v) =>
    `${v?.count ?? 0} ha filtrato di più questo sondaggio`,
  'channelEvents.session': (v) => `sessione ${v?.id ?? ''}`,
  'channelEvents.streak': (v) =>
    itPlural(
      v?.count,
      'scansione consecutiva delle associazioni',
      'scansioni consecutive delle associazioni',
    ),
  'channelEvents.sessions': (v) =>
    itPlural(v?.count, 'sessione elencata', 'sessioni elencate'),
  'channelEvents.budget': (v) =>
    `budget ${v?.remaining ?? 0} rimanente, riserva ${v?.reserve ?? 0}`,
  'channelEvents.openTarget': (v) => `Apri ${v?.target ?? ''} su GitHub`,
  'channelEvents.openSession': 'Sessione aperta',
  'trajectory.title': 'Traiettoria',
  'trajectory.description': 'Visualizza tempo e token',
  'trajectory.turn': (v) => `Ruota ${v?.index ?? 0}`,
  'trajectory.turnPartial': (v) => `Girare ${v?.index ?? 0} (continua)`,
  'trajectory.turnSummary': (v) =>
    `${itPlural(v?.requests, 'richiesta', 'richieste')} · ${itPlural(v?.tools, 'strumento', 'strumenti')} · modello principale totale ${v?.duration ?? ''}`,
  'trajectory.turnSummaryNoRequests': (v) =>
    `— · ${itPlural(v?.tools, 'strumento', 'strumenti')} · modello principale totale ${v?.duration ?? ''}`,
  'trajectory.request': 'Richiesta modello',
  'trajectory.requestFailed': 'Richiesta non riuscita',
  'trajectory.toolFailed': 'Strumento non riuscito',
  'trajectory.ttft': (v) => `Primo token ${v?.duration ?? ''}`,
  'trajectory.subagentRollup': (v) =>
    `subagente ${itPlural(v?.requests, 'richiesta', 'richieste')} · ${itPlural(v?.tools, 'strumento', 'strumenti')} · ${v?.duration ?? ''}`,
  'trajectory.badge.user': 'Voi',
  'trajectory.badge.message': 'Dire',
  'trajectory.badge.thought': 'pensare',
  'trajectory.badge.tool': 'strumento',
  'trajectory.badge.subagent': 'sub',
  'trajectory.badge.shell': 'shell',
  'trajectory.badge.permission': 'chiedere',
  'trajectory.badge.status': 'nota',
  'trajectory.badge.cancelled': 'fermare',
  'trajectory.badge.other': 'altro',
  'trajectory.cancelled': 'Turno annullato',
  'trajectory.overview.label': (v) =>
    `Cronologia dell'attività di ${itPlural(v?.spans, 'evento temporizzato', 'eventi temporizzati')}, ${v?.busy ?? ''}`,
  'trajectory.overview.busy': (v) => `${v?.duration ?? ''} attivo`,
  'trajectory.range.status': (v) =>
    `Record visibili ${v?.shown ?? 0} / record finestra ${v?.total ?? 0} (compreso il contesto)`,
  'trajectory.collapsed': (v) => `I record ${v?.count ?? 0} sono crollati`,
  'trajectory.expand': (v) => `Espandi ${v?.['name'] ?? ''}`,
  'trajectory.collapse': (v) => `Comprimi ${v?.['name'] ?? ''}`,
  'trajectory.parentUnresolved': 'Chiamata genitore non localizzata',
  'trajectory.contextRow': 'Contesto',
  'trajectory.inspector.hiddenByCollapse':
    'Il gruppo contenente questo record è compresso.',
  'trajectory.reveal': 'Espandi e localizza',
  'trajectory.range.clear': "Cancella la selezione dell'ora",
  'trajectory.range.empty':
    'Nessuna richiesta o strumento è stato eseguito nel tempo selezionato.',
  'trajectory.mode.clock': 'Tempo reale, inattività inclusa',
  'trajectory.clock.window': (v) =>
    `${v?.elapsed ?? ''} trascorso, ${v?.active ?? ''} attivo`,
  'trajectory.clock.label': (v) =>
    `Cronologia delle registrazioni cronometrate di ${v?.spans ?? 0} su ${v?.elapsed ?? ''}, ${v?.active ?? ''} di attività`,
  'trajectory.clock.status':
    'Visualizzazione in tempo reale, inattività inclusa',
  'trajectory.active.status': 'Mostra solo il tempo attivo',
  'trajectory.zoom.in': 'Ingrandisci',
  'trajectory.zoom.out': 'Rimpicciolisci',
  'trajectory.zoom.reset': "Mostra l'intera esecuzione",
  'trajectory.zoom.window': (v) => `${v?.to ?? ''} di ${v?.busy ?? ''}`,
  'trajectory.zoom.aria': (v) =>
    `, ingrandito su ${v?.from ?? ''}–${v?.to ?? ''}`,
  'trajectory.zoom.status': (v) =>
    `Mostra ${v?.from ?? ''}–${v?.to ?? ''} di ${v?.busy ?? ''}`,
  'trajectory.range.aria': (v) =>
    `, da ${v?.from ?? ''} a ${v?.to ?? ''} selezionati`,
  'trajectory.metric.elapsed.help':
    "Intervallo trascorso: dal primo inizio registrato all'ultima fine, compresi gli intervalli; solo record tracciati.",
  'trajectory.metric.active.help':
    'Copertura attiva: tempo con almeno una richiesta registrata o strumento in funzione. Il tempo parallelo conta una volta.',
  'trajectory.metric.main.help':
    "Totale modello principale: somma delle durate delle richieste del modello della sessione principale, escluse le richieste e gli strumenti dell'agente secondario. I tentativi falliti possono contare.",
  'trajectory.metric.missing.help':
    "Le richieste e gli strumenti non tracciati rimangono nell'elenco. Un trattino significa non registrato; zero è uno zero misurato.",
  'trajectory.unplotted': (v) =>
    `Non tracciato: ${v?.starts ?? 0} senza inizio · ${v?.timing ?? 0} senza durata`,
  'trajectory.noStart':
    "Le durate registrate non hanno un'ora di inizio, quindi non è possibile tracciare barre.",
  'trajectory.refreshStale':
    "Aggiornamento non riuscito; mostrando l'ultima lettura riuscita",
  'trajectory.historyGap':
    "La cronologia potrebbe essere cambiata durante la disconnessione. Aggiorna l'ultima finestra per aggiornare.",
  'trajectory.lifecycleIncomplete':
    'I dettagli del ciclo di vita potrebbero essere incompleti o al di fuori del limite conservato.',
  'trajectory.inspector.title': 'Registra i dettagli',
  'trajectory.inspector.close': 'Chiudi i dettagli',
  'trajectory.inspector.selectRecord': 'Seleziona un record da controllare.',
  'trajectory.inspector.stale':
    'La finestra di registrazione è cambiata. Seleziona di nuovo un record.',
  'trajectory.inspector.hiddenByRange':
    "Questo record è al di fuori dell'orario selezionato.",
  'trajectory.inspector.model': 'Modello',
  'trajectory.inspector.status': 'Stato',
  'trajectory.inspector.permissionTitle': 'Titolo',
  'trajectory.inspector.permissionPending': 'in attesa di',
  'trajectory.inspector.executionId': 'ID di esecuzione',
  'trajectory.inspector.responseId': 'Identificativo della risposta',
  'trajectory.inspector.promptId': 'Richiedi ID',
  'trajectory.inspector.subagent': 'Subagente',
  'trajectory.inspector.parentCall': 'ID chiamata genitore',
  'trajectory.inspector.duration': 'Durata',
  'trajectory.inspector.start': 'Inizio registrato',
  'trajectory.inspector.end': 'Fine calcolata',
  'trajectory.inspector.ttft': 'Primo token',
  'trajectory.inspector.invalidTtft':
    'La sincronizzazione del primo token registrata non è coerente',
  'trajectory.inspector.tool': 'Strumento',
  'trajectory.inspector.callId': 'ID chiamata',
  'trajectory.inspector.kind': 'Tipo',
  'trajectory.inspector.images': 'Tipi di immagini',
  'trajectory.inspector.files': 'File',
  'trajectory.inspector.resourceLinks': 'Collegamenti alle risorse',
  'trajectory.inspector.command': 'Comando',
  'trajectory.inspector.reason': 'Motivo',
  'trajectory.inspector.truncated': 'Contenuto troncato',
  'trajectory.inspector.formatFailed':
    'Impossibile formattare il campo registrato',
  'trajectory.inspector.expand': 'Mostra altro',
  'trajectory.inspector.copied': 'Copiato',
  'trajectory.inspector.copyFailed': 'Impossibile copiare il contenuto',
  'trajectory.mode.group': 'Scala temporale',
  'trajectory.mode.active': 'Tempo attivo, inattivo rimosso',
  'trajectory.mode.active.short': 'Tempo attivo',
  'trajectory.mode.clock.short': 'Tempo reale',
  'trajectory.legend.ttft': 'Principale: attesa del primo token',
  'trajectory.legend.after': 'Dopo il primo token',
  'trajectory.legend.error': 'Non riuscito',
  'trajectory.overview.lane.requests': 'Richieste di modello',
  'trajectory.overview.lane.tools': 'Chiamate degli strumenti',
  'trajectory.overview.lane.subagents': 'Richieste del subagente',
  'status.contextUsed': (v) => `${v?.pct ?? '0.0'}% contesto utilizzato`,
  'status.disconnected': 'Disconnesso',
  'stream.cancel': 'esc per annullare',
  'stream.cancelArmed': 'Premi nuovamente Esc per interrompere',
  'stream.duration': (v) => {
    const hours = Number(v?.hours ?? 0);
    const minutes = Number(v?.minutes ?? 0);
    const seconds = Number(v?.seconds ?? 0);
    const parts = [];
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0) parts.push(`${seconds}s`);
    return parts.length > 0 ? parts.join(' ') : '0s';
  },
  'stream.tokens': (v) => `${v?.count ?? 0} tok`,
  'stream.tokensEstimate':
    'Token di output stimati, derivati ​​da personaggi in streaming; include argomenti dello strumento e utilizzo del subagente.',
  'waitingGame.title': 'Rilassati e basta',
  'waitingGame.activityTitle': 'Attività di domande e risposte',
  'waitingGame.usageTitle': 'Utilizzo dei token',
  'waitingGame.openActivity': "Apri l'attività dell'attività",
  'waitingGame.startGame': 'Inizia un gioco casuale',
  'waitingGame.backToHeatmap': "Ritorno all'attività",
  'waitingGame.heatmap': 'Attività',
  'waitingGame.tokens': 'Utilizzo',
  'waitingGame.heatmapTooltip': (v) =>
    `${v?.time ?? ''} · ${v?.count ?? 0} Domande e risposte`,
  'waitingGame.jumpToMessage': 'Fare clic per individuare',
  'waitingGame.tokenTotal': 'Token totali',
  'waitingGame.tokenInput': 'Input',
  'waitingGame.tokenOutput': 'Output',
  'waitingGame.tokenCached': 'Memorizzato nella cache',
  'waitingGame.tokenContext': 'Contesto',
  'waitingGame.tokenEmpty': 'Nessun dato token ancora',
  'waitingGame.snakeControls':
    'Frecce / rotazione WASD · Pausa spazio · Chiusura Esc',
  'waitingGame.collapse': 'Comprimi',
  'waitingGame.region': 'Minigioco di attesa',
  'waitingGame.score': (v) => `Punteggio ${v?.score ?? 0}`,
  'waitingGame.best': (v) => `Il migliore ${v?.score ?? 0}`,
  'waitingGame.controls':
    '↑↓ muovi · → accelera · ← ruota · Spazio pausa/riprendi · cancella una colonna +50',
  'waitingGame.paused': 'In pausa',
  'waitingGame.pausedHint': 'Premi la barra spaziatrice per riprendere',
  'waitingGame.gameOver': 'Game Over',
  'waitingGame.restart': 'Gioca di nuovo',
  'waitingGame.cleared': (v) =>
    `Cancellato ${v?.count ?? 0} · +${v?.score ?? 0}`,
  'waitingGame.mute': "Disattiva l'audio del gioco",
  'waitingGame.unmute': "Riattiva l'audio del gioco",
  'theme.current': (v) => `corrente: ${v?.theme ?? ''}`,
  'theme.auto': 'Automatico',
  'theme.dark': 'Scuro',
  'theme.dark.desc': 'Pelle scura in stile terminale.',
  'theme.light': 'Chiaro',
  'theme.light.desc': 'Pelle chiara in stile terminale.',
  'theme.title': 'Tema',
  'todo.allDone': 'Tutte le attività completate',
  'todo.collapse': "Comprimi l'elenco delle attività",
  'todo.completedAbove': (v) => `✓ ${v?.count ?? 0} completato`,
  'todo.detail.api': 'API',
  'todo.detail.cached': 'Memorizzato nella cache',
  'todo.detail.end': 'FINE',
  'todo.detail.hide': "Nascondi i dettagli dell'attività",
  'todo.detail.input': 'Input',
  'todo.detail.noResources':
    "L'utilizzo di token e tempo non è stato acquisito per questa attività.",
  'todo.detail.output': 'Output',
  'todo.detail.sectionSpent': 'Tempo trascorso',
  'todo.detail.sectionTime': 'Tempo',
  'todo.detail.sectionTokens': 'Token',
  'todo.detail.show': "Mostra i dettagli dell'attività",
  'todo.detail.start': 'Avvia',
  'todo.detail.tool': 'Strumento',
  'todo.expand': "Espandi l'elenco delle attività",
  'todo.more': (v) => `... ${v?.count ?? 0} altro`,
  'todo.moreAbove': (v) => `... ${v?.count ?? 0} prima`,
  'todo.showLess': 'Mostra meno',
  'todo.stepProgress': (v) => `Passo ${v?.current ?? 0} / ${v?.total ?? 0}`,
  'todo.stepFraction': (v) => `${v?.current ?? 0} / ${v?.total ?? 0}`,
  'todo.title': 'Compiti attuali',
  'planExecution.dialogTitle': 'Piano e attività',
  'planExecution.title': "Pianificare l'esecuzione",
  'planExecution.overview': 'Panoramica del flusso di lavoro',
  'planExecution.overallProgress': 'Progresso complessivo',
  'planExecution.stepsCompleted': 'Passaggi completati',
  'planExecution.activeAgents': 'Agenti attivi',
  'planExecution.needsAttention': 'Ha bisogno di attenzione',
  'planExecution.stepDetails': 'Dettagli del passo',
  'planExecution.subagents': 'Subagenti',
  'planExecution.noSubagents':
    'Nessun agente è stato ancora collegato a questo passaggio.',
  'planExecution.openDetails': 'Apri i dettagli del subagente',
  'planExecution.currentActivity': 'Attività attuale:',
  'planExecution.toolCalls': (v) => `Chiamate dello strumento ${v?.count ?? 0}`,
  'planExecution.tokens': (v) => `Token ${v?.count ?? 0}`,
  'planExecution.view': "Visualizza l'esecuzione del piano",
  'planExecution.dependsOn': 'Dipende da:',
  'planExecution.unblocks': 'Sblocca:',
  'planExecution.unassigned': 'Esecuzioni non assegnate',
  'planExecution.attention': 'Ha bisogno di attenzione',
  'planExecution.agentCount': (v) =>
    `${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'agente' : 'agenti'}`,
  'planExecution.status.running': 'In esecuzione',
  'planExecution.status.paused': 'In pausa',
  'planExecution.status.completed': 'Completato',
  'planExecution.status.blocked': 'Bloccato',
  'planExecution.status.in_progress': 'In corso',
  'planExecution.status.ready': 'Pronto',
  'planExecution.edgesHidden': (v) =>
    `Troppe dipendenze da disegnare (${v?.count ?? 0}). Ogni passaggio elenca invece da cosa dipende.`,
  'workflow.chatTitle': 'Chiacchierata',
  'workflow.title': 'Flusso di lavoro',
  'workflow.inspector.summary': 'Avanzamento del flusso di lavoro',
  'workflow.inspector.selectedStep': 'Passaggio selezionato',
  'workflow.inspector.allSteps': 'Passi',
  'workflow.inspector.recentActivity': "Attività recente dell'agente",
  'workflow.inspector.expandGraph': 'Espandi il grafico delle dipendenze',
  'workflow.inspector.graphCanvas': 'Grafico delle dipendenze',
  'workflow.inspector.canvasHint':
    "Seleziona un nodo del grafico per esaminarne le dipendenze e l'agente verrà eseguito qui.",
  'workflow.inspector.activeAgents': (v) =>
    itPlural(v?.count, 'agente attivo', 'agenti attivi'),
  'workflow.inspector.attentionCount': (v) =>
    `${v?.count ?? 0} richiede attenzione`,
  'workflow.planReview.title': 'Pianifica e rivedi',
  'workflow.planReview.question':
    'Confermare il piano e avviare la collaborazione?',
  'workflow.planReview.confirm': 'Conferma e inizia',
  'workflow.planReview.continuePlanning': 'Continua a pianificare',
  'workflow.empty.title':
    'Questa sessione non ha ancora un flusso di lavoro strutturato',
  'workflow.empty.copy':
    'Torna alla chat, entra in Pianifica e rivedi e richiedi cose da fare con ID e dipendenze stabili.',
  'workflow.empty.action': 'Torna alla chat e crea un piano',
  'workflow.tabs.attention': 'Ha bisogno di attenzione',
  'workflow.connection.connected': 'Daemon connesso',
  'workflow.connection.reconnecting': 'Il daemon si ricollega',
  'workflow.session.defaultTitle': 'Flusso di lavoro della sessione corrente',
  'workflow.session.workspace': 'area di lavoro',
  'workflow.dependencies.upstream': 'Dipende da',
  'workflow.dependencies.none': 'Nessuno',
  'workflow.dependencies.unblocks': 'Sblocca',
  'workflow.dependencies.noDownstream': 'Nessun passaggio a valle',
  'workflow.activity.empty':
    "Nessuna esecuzione dell'agente è ancora collegata a una cosa da fare.",
  'workflow.activity.showAll': (v) =>
    `Mostra tutte le esecuzioni ${v?.count ?? 0}`,
  'workflow.deliverables.title': 'Risultati della sessione',
  'workflow.deliverables.none': 'Nessun artefatto è stato ancora pubblicato',
  'workflow.status.running': 'In esecuzione',
  'workflow.status.paused': 'In pausa',
  'workflow.status.completed': 'Completato',
  'workflow.status.failed': 'Non riuscito',
  'workflow.status.cancelled': 'Annullato',
  'workflow.task.completed': 'Completato',
  'workflow.task.attention': 'Ha bisogno di attenzione',
  'workflow.task.running': 'Collaborazione in corso',
  'workflow.task.waitingExecution': 'In attesa di esecuzione',
  'planExecution.locateCurrent': 'Individua il passaggio corrente',
  'status.mode': 'Modalità di approvazione',
  'chat.scrollToBottom': 'Scorri fino in fondo',
  'chatHeader.toggleEnvironment':
    "Attiva/disattiva le informazioni sull'ambiente",
  'chatHeader.backToParentSession': (v) =>
    `Torna alla sessione principale: ${v?.['name'] ?? ''}`,
  'chatHeader.toggleRightPanel': 'Attiva/disattiva il pannello di destra',
  'chatHeader.openArtifacts': (v) => `Artefatti (${v?.count ?? 0})`,
  'chatHeader.openScheduledTasks': (v) =>
    `Attività pianificate (${v?.count ?? 0})`,
  'chatHeader.scheduledTasksPaused': (v) =>
    `Attività pianificate (${v?.count ?? 0}, in pausa)`,
  'environment.scheduledTasks': 'Attività pianificate',
  'environment.scheduledTasks.scopeDurable': 'Persistente',
  'environment.scheduledTasks.scopeSession': 'Sessione',
  'environment.scheduledTasks.scopeWakeup': 'Ciclo continuo',
  'environment.scheduledTasks.statusActive': 'Attivo',
  'environment.scheduledTasks.statusPaused': 'In pausa',
  'environment.scheduledTasks.nextRun': (v) => `Avanti in ${v?.when ?? ''}`,
  'environment.scheduledTasks.stop': 'Interrompi',
  'environment.scheduledTasks.viewAll': 'Gestisci tutto',
  'scheduledTasks.durableHistoricalSnapshot':
    "Si tratta di un'attività pianificata durevole. Mostra la sua istantanea di creazione perché il suo stato live non è disponibile.",
  'scheduledTasks.sessionScopedActive':
    "Attivo in questa sessione. L'arresto annulla immediatamente le esecuzioni future.",
  'scheduledTasks.sessionScopedPaused':
    "In pausa in questa sessione. L'interruzione rimuove la pianificazione rimanente.",
  'scheduledTasks.sessionScopedCancelled':
    'Questa attività pianificata con ambito sessione non è più attiva.',
  'scheduledTasks.stopSessionTask': "Interrompere l'attività",
  'scheduledTasks.error.cancelFailed':
    "Impossibile interrompere l'attività pianificata",
  'tasks.pill.scheduled': (v) =>
    `${v?.count ?? 0} ${(v?.count ?? 0) === 1 ? 'attività pianificata' : 'attività pianificate'}`,
  'environment.title': 'Ambiente',
  'environment.changes': 'Cambiamenti',
  'environment.changeCount': (v) => `${v?.count ?? 0} è cambiato`,
  'environment.clean': 'Pulito',
  'environment.workspace': 'Area di lavoro',
  'environment.branch': 'Ramo',
  'environment.history': 'Commetti la cronologia',
  'environment.agents': 'Subagenti',
  'environment.unnamedAgent': (v) => `Agente (${v?.index ?? 0})`,
  'environment.subSessions': 'Sottosessioni',
  'workflow.open': "Flusso di lavoro dell'agente aperto",
  'workflow.mainAgent': 'Agente principale',
  'workflow.empty': 'Nessun agente secondario in questo flusso di lavoro',
  'workflow.loadFailed': "Impossibile caricare il flusso di lavoro dell'agente",
  'environment.unavailable': 'Non disponibile',
  'sources.title': 'Fonti',
  'sources.count': (v) =>
    `${v?.count ?? 0} ${(v?.count ?? 0) === 1 ? 'fonte' : 'fonti'}`,
  'sources.currentTurn': 'Fonti per questa turno',
  'sources.add': 'Aggiungi fonte',
  'sources.empty': 'Aggiungi file o collegamenti come riferimento.',
  'sources.explanation':
    "L'aggiunta di un riferimento non invia il suo contenuto all'assistente.",
  'sources.remove': 'Rimuovi la fonte',
  'sources.open': 'Fonte aperta',
  'sources.viewAll': 'Visualizza tutto',
  'sources.type': 'Tipo di riferimento',
  'sources.workspaceFile': "File dell'area di lavoro",
  'sources.link': 'Collegamento',
  'sources.location': 'Percorso o collegamento',
  'sources.name': 'Titolo (facoltativo)',
  'sources.description': 'Descrizione (facoltativa)',
  'sources.registrationFailed':
    'Messaggio inviato; non è stato possibile salvare alcuni dettagli della fonte',
  'sources.attachmentsLoadFailed': (v) =>
    `Impossibile caricare i file caricati: ${v?.error ?? 'Errore sconosciuto'}`,
  'sources.openOriginal': 'Apri originale',
  'sources.unavailable':
    "Questo riferimento non è più disponibile in quest'area di lavoro.",
  'environment.attachments': 'Allegati',
  'environment.artifacts': 'Artefatti',
  'environment.artifactsEmpty':
    'Gli artefatti generati in questa sessione verranno visualizzati qui.',
  'rightPanel.attachmentLoadFailed': (v) =>
    `Impossibile caricare l'allegato: ${v?.error ?? 'Errore sconosciuto'}`,
  'rightPanel.savedContentUnavailable':
    'Il contenuto del pannello salvato non è disponibile',
  'rightPanel.restoreFailed': (v) =>
    `Impossibile ripristinare il pannello: ${v?.error ?? 'Errore sconosciuto'}`,
  'userMessage.showMore': 'Mostra altro',
  'userMessage.showLess': 'Comprimi',
  'userMessage.automatic.title': 'Innesco automatico',
  'userMessage.retrySend': 'Invia nuovamente',
  'userMessage.retryUncertain':
    'Potrebbe non aver inviato: fai clic per inviare nuovamente',
  'userMessage.deliveryUncertain':
    'Il messaggio potrebbe non essere stato inviato. Clicca! inviare nuovamente.',
  'userMessage.edit': 'Modifica messaggio',
  'message.moreActions': 'Più azioni sui messaggi',
  'messageDelete.commandFailed': 'Comando fallito.',
  'messageDelete.entry': 'Elimina messaggi',
  'messageDelete.selected': (vars) =>
    `${itPlural(vars?.['count'], 'gruppo', 'gruppi')} selezionato`,
  'messageDelete.delete': 'Elimina selezionato',
  'messageDelete.confirm': 'Elimina definitivamente',
  'messageDelete.confirmTitle': (vars) =>
    `Eliminare ${itPlural(vars?.['count'], 'gruppo di messaggi', 'gruppi di messaggi')}?`,
  'messageDelete.confirmDescription':
    'Ciò elimina permanentemente i messaggi originali selezionati dalla cronologia. I riepiloghi, gli effetti dei comandi e i file di progetto esistenti vengono conservati. Le informazioni già incluse in un riepilogo potrebbero comunque influenzare le risposte future.',
  'messageDelete.selectGroup': 'Seleziona il gruppo di messaggi',
  'messageDelete.processing': 'Elaborazione...',
  'messageDelete.failed':
    'Impossibile eliminare i messaggi. Ricarica e riprova.',
  'messageDelete.unsupported':
    "L'eliminazione dei messaggi salvati non è supportata per questa sessione.",
  'messageDelete.conflict':
    'La cronologia delle sessioni è cambiata. Selezionare nuovamente i messaggi prima di eliminarli.',
  'messageDelete.reopenRequired':
    'I messaggi sono stati eliminati. Riapri questa sessione prima di inviare un altro messaggio.',
  'messageDelete.busy':
    'La sessione sta elaborando un turno. Riprovare al termine.',
  'messageDelete.invalidHistory':
    'Questa cronologia non dispone delle identità affidabili necessarie per eliminare in modo sicuro i messaggi selezionati.',
  'messageDelete.unavailable':
    'Questo messaggio non può essere abbinato in modo sicuro alla cronologia salvata. Ricarica e riprova.',
  'messageDelete.reloadFailed':
    'I messaggi sono stati eliminati, ma non è stato possibile ricaricare la cronologia. Ricaricare la sessione per aggiornare i messaggi rimanenti.',
  'userMessage.editSubmit': 'Invia',
  'userMessage.editSending': 'Invio…',
  'userMessage.editBusy':
    'Attendi la fine del turno corrente prima di modificarlo.',
  'userMessage.editStale':
    "Il messaggio è cambiato. Riapri l'editor e riprova.",
  'userMessage.editAttachmentUnavailable':
    'Un allegato non è disponibile. Il messaggio non è stato riavvolto.',
  'userMessage.editSyncFailed':
    "Impossibile confermare il riavvolgimento. La modifica viene mantenuta durante l'attesa della sincronizzazione.",
  'userMessage.editFailed': (v) =>
    `Impossibile inviare nuovamente il messaggio modificato: ${v?.reason ?? ''}`,
  'turn.processed': 'Elaborato',
  'turn.processing': 'Elaborazione',
  'turn.collapse': 'Comprimi i passaggi',
  'turn.expand': 'Espandi i passaggi',
  'turn.cached': 'memorizzato nella cache',
  'turn.executionSteps': (v) => itPlural(v?.count, 'passaggio', 'passaggi'),
  'turn.toolCalls': (v) =>
    itPlural(v?.count, 'chiamata a strumento', 'chiamate a strumenti'),
  'turn.thinkingCount': (v) =>
    itPlural(v?.count, 'ragionamento', 'ragionamenti'),
  'turn.stopped': 'Hai annullato questa richiesta',
  'turn.stoppedAfter': (v) =>
    `Hai annullato questa richiesta dopo ${v?.duration ?? '0s'}`,
  'turn.stoppedNeutral': 'Richiesta interrotta',
  'turn.stoppedNeutralAfter': (v) =>
    `Richiesta interrotta dopo ${v?.duration ?? '0s'}`,
  'turn.stoppedPermissionTimeout':
    'Timeout in attesa di approvazione; richiesta interrotta',
  'turn.stoppedPermissionTimeoutAfter': (v) =>
    `Timeout in attesa di approvazione; richiesta interrotta dopo ${v?.duration ?? '0s'}`,
  'turn.stoppedQuestionTimeout':
    'Timeout in attesa della tua risposta; richiesta interrotta',
  'turn.stoppedQuestionTimeoutAfter': (v) =>
    `Timeout in attesa della tua risposta; richiesta interrotta dopo ${v?.duration ?? '0s'}`,
  'message.renderError': 'Impossibile visualizzare questo messaggio.',
  'tasks.title': 'Attività in background',
  'tasks.empty': 'Nessuna attività attualmente in esecuzione',
  'tasks.refreshStale':
    "Lo stato dell'attività potrebbe essere obsoleto; riconnessione...",
  'tasks.cancelFailed': "Impossibile annullare l'attività",
  'tasks.alreadyStopped': 'Attività già interrotta',
  'tasks.moreAbove': (v) => `^ ${v?.count ?? 0} più sopra`,
  'tasks.moreBelow': (v) => `v ${v?.count ?? 0} più sotto`,
  'tasks.running': 'In esecuzione',
  'tasks.pausing': 'Pausa',
  'tasks.completed': 'Completato',
  'tasks.failed': 'Non riuscito',
  'tasks.cancelled': 'Fermato',
  'tasks.paused': 'In pausa',
  'tasks.kind.shell': 'Conchiglia',
  'tasks.kind.monitor': 'Monitorare',
  'tasks.kind.workflow': 'Flusso di lavoro',
  'workflow.graph.waiting': "In attesa dell'invio del primo agente…",
  'workflow.graph.notRecorded':
    'Nessun grafico di esecuzione è stato salvato per questa esecuzione.',
  'workflow.inline.loading':
    "Caricamento dell'esecuzione del flusso di lavoro in tempo reale…",
  'workflow.inline.unavailable':
    "L'esecuzione di questo flusso di lavoro non è più disponibile nella sessione corrente.",
  'workflow.graph.omitted': (v) =>
    `Grafico limitato per le prestazioni: fasi ${v?.lanes ?? 0}, agenti ${v?.nodes ?? 0} e connessioni ${v?.edges ?? 0} omessi.`,
  'workflow.noPhase': 'Nessuna fase',
  'workflow.phase.notStarted': 'Non iniziato',
  'workflow.dispatchCount': (v) =>
    itPlural(v?.count, 'assegnazione', 'assegnazioni'),
  'workflow.selectedDispatch': 'Spedizione selezionata',
  'workflow.dependencies': 'Dipende da',
  'workflow.action.pause': 'Pausa',
  'workflow.action.resume': 'Riprendi',
  'workflow.action.retry': 'Riprovare il percorso non riuscito',
  'workflow.action.rerun': 'Riesegui tutto',
  'workflow.action.unavailable':
    "Lo stato del flusso di lavoro è cambiato prima dell'azione.",
  'workflow.action.argsUnavailable':
    'Nessun riavvio: la sua cronologia non ha gli argomenti con cui è stato lanciato.',
  'workflow.action.failed': 'Impossibile aggiornare il flusso di lavoro.',
  'workflow.history.retry': (v) => `Riprovato da ${v?.runId ?? ''}`,
  'workflow.history.rerun': (v) => `Rieseguito da ${v?.runId ?? ''}`,
  'workflow.history.cached': (v) => `${v?.count ?? 0} memorizzato nella cache`,
  'workflow.history.saved': (v) => `${v?.count ?? 0} esecuzioni salvate`,
  'workflow.history.restored': 'Corsa salvata',
  'workflow.history.showRuns': (v) =>
    `Cronologia esecuzione (${v?.count ?? 0})`,
  'workflow.history.hideRuns': 'Nascondi la cronologia',
  'workflow.history.filter': 'Il filtro viene eseguito',
  'workflow.history.filterAll': 'Tutti gli stati',
  'workflow.history.visibleCount': (v) =>
    `${v?.count ?? 0} di ${v?.total ?? 0}`,
  'workflow.history.filterEmpty':
    'Nessuna esecuzione salvata corrisponde a questo filtro.',
  'workflow.history.exportVisible': 'Esporta visibile',
  'workflow.history.delete': 'Elimina',
  'workflow.history.deleteSaved': 'Elimina la esecuzione salvata',
  'workflow.history.confirmDelete': "Conferma l'eliminazione",
  'workflow.history.deleteUnavailable':
    'La esecuzione salvata non è più disponibile.',
  'workflow.history.deleteFailed':
    'Impossibile eliminare la esecuzione salvata.',
  'workflow.history.compareRun': (v) =>
    `Confronta la esecuzione ${v?.runId ?? ''}`,
  'workflow.history.compare': 'Confronta le esecuzioni',
  'workflow.history.hideComparison': 'Nascondi il confronto',
  'workflow.history.source': 'Esecuzione della fonte',
  'workflow.history.compared': 'Corsa comparata',
  'workflow.history.current': 'Corsa attuale',
  'workflow.history.status': 'Stato',
  'workflow.history.agents': 'Agenti',
  'workflow.approvalNeeded': "Necessaria l'approvazione",
  'workflow.respondInChat': 'Rispondi in chat',
  'workflow.metric.agents': 'agenti',
  'workflow.metric.running': 'esecuzione',
  'workflow.metric.queued': 'in coda',
  'workflow.metric.tokens': 'token',
  'workflow.dispatch.queued': 'In coda',
  'workflow.dispatch.running': 'In esecuzione',
  'workflow.dispatch.completed': 'Completato',
  'workflow.dispatch.failed': 'Non riuscito',
  'workflow.dispatch.cancelled': 'Annullato',
  'workflow.dispatch.cached': 'Memorizzato nella cache',
  'tasks.action.stop': 'Interrompi',
  'tasks.action.abandon': 'Abbandono',
  'tasks.action.confirmStop': 'Conferma la fermata',
  'tasks.action.confirmAbandon': "Conferma l'abbandono",
  'tasks.action.confirmHint': 'Questo porrà fine al turno di blocco.',
  'tasks.pill.agent': (v) => `${v?.count ?? 0} agente locale`,
  'tasks.pill.agents': (v) => `${v?.count ?? 0} agenti locali`,
  'tasks.pill.session': (v) => `${v?.count ?? 0} altra sessione`,
  'tasks.pill.sessions': (v) => `${v?.count ?? 0} altre sessioni`,
  'tasks.pill.sessionWaiting': (v) =>
    `${v?.count ?? 0} ${v?.count === 1 ? 'esigenze della sessione' : 'le sessioni necessitano'} la tua risposta`,
  'tasks.waitingForInput': 'Ha bisogno della tua risposta',
  'tasks.pill.monitor': (v) => `Monitor ${v?.count ?? 0}`,
  'tasks.pill.monitors': (v) => `Monitor ${v?.count ?? 0}`,
  'tasks.pill.shell': (v) => `Calotta ${v?.count ?? 0}`,
  'tasks.pill.shells': (v) => `Conchiglie ${v?.count ?? 0}`,
  'tasks.pill.workflow': (v) => `Flusso di lavoro ${v?.count ?? 0}`,
  'tasks.pill.workflows': (v) => `Flussi di lavoro ${v?.count ?? 0}`,
  'tasks.explain.tooltip': 'Spiegare cosa sta facendo questa attività',
  'tasks.explain.aria': (v) => `Spiegare l'attività: ${v?.label ?? ''}`,
  'tasks.explain.display': (v) =>
    `Spiega cosa sta facendo questa attività: ${v?.label ?? ''}`,
  'tasks.explain.question': (
    v,
  ) => `Questa sessione ha un'attività in background. Utilizzando il contesto della conversazione e i fatti dell'attività riportati di seguito, spiega cosa sta facendo questa attività e perché è stata avviata. Rispondi in modo conciso in 2-4 frasi.

Fatti del compito:
${v?.facts ?? ''}`,
  'tasks.confirmStop':
    "x ancora per confermare l'arresto · termina il turno di blocco",
  'tasks.shortcut.select': '↑/↓ selezionare',
  'tasks.shortcut.view': 'Entra nella vista',
  'tasks.shortcut.stop': 'x fermarsi',
  'tasks.shortcut.abandon': 'x abbandonare',
  'tasks.shortcut.listClose': '←/Esc chiudi',
  'tasks.shortcut.detailBack': '← torna indietro',
  'tasks.shortcut.detailClose': 'Esc/Invio/Spazio chiudi',
  'tasks.shortcut.close': 'Esci chiudi',
  'tasks.shortcut.cancelConfirm': 'Esc annulla',
  'tasks.detail.workingDir': 'Dir. di lavoro',
  'tasks.detail.outputFile': 'File di output',
  'tasks.detail.startedAt': 'Iniziato',
  'tasks.detail.endedAt': 'Finito',
  'tasks.detail.totalDuration': 'Durata totale',
  'tasks.detail.residentMemory': 'Memoria residente',
  'tasks.detail.output': 'Output',
  'tasks.detail.outputSize': (v) => `: ${v?.size ?? ''}`,
  'tasks.detail.outputEmpty': 'Nessuna uscita ancora',
  'tasks.detail.outputNone': 'Nessuna uscita',
  'tasks.detail.runtimeUnavailable':
    "I dettagli dell'attività non sono più disponibili",
  'tasks.detail.outputPartial':
    "L'output è disponibile, ma non è stato possibile leggere i dettagli del file",
  'tasks.detail.outputRefreshFailed': "Impossibile aggiornare l'output. ",
  'tasks.detail.outputTruncated': 'Mostrando solo la fine',
  'tasks.detail.outputUnavailable': 'Uscita non disponibile',
  'tasks.detail.lastWrite': 'Ultima scrittura',
  'tasks.detail.command': 'Comando',
  'tasks.detail.events': (v) => `Eventi ${v?.count ?? 0}`,
  'tasks.detail.exit': (v) => `uscire da ${v?.exitCode ?? ''}`,
  'tasks.detail.dropped': (v) => `${v?.count ?? 0} è caduto`,
  'tasks.detail.error': 'Errore',
  'tasks.detail.stoppedBecause': 'Fermato perché',
  'tasks.detail.resumeBlocked': 'Curriculum bloccato',
  'tasks.detail.progress': 'Progressi',
  'tasks.detail.prompt': 'Richiesta',
  'tasks.detail.type': 'Tipo',
  'tasks.detail.runtime': 'Tempo',
  'tasks.detail.eventCount': 'Eventi',
  'tasks.detail.pid': 'PID',
  'tasks.detail.lastEvent': 'Ultimo evento',
  'tasks.detail.droppedCount': 'Caduto',
  'tasks.detail.exitCode': 'Codice di uscita',
  'tasks.detail.tokenCount': 'Token',
  'tasks.detail.toolCallCount': 'Chiamate degli strumenti',
  'tasks.detail.tokens': (v) => `Token ${v?.count ?? 0}`,
  'tasks.detail.toolCalls': (v) => `Chiamate dello strumento ${v?.count ?? 0}`,
  'tasks.detail.nesting': 'Nidificazione',
  'tasks.detail.nestingValue': (v) =>
    `Livello ${v?.level ?? '?'} · da ${v?.parent ?? '?'}`,
  'tasks.detail.nestingLevel': (v) => `Livello ${v?.level ?? '?'}`,
  'tasks.row.from': (v) => `da ${v?.parent ?? '?'}`,
  'tasks.row.nested': 'nidificato',
  'tips.items':
    'Digita / per visualizzare tutti i comandi disponibili.|Usa @ per fare riferimento ai percorsi dei file.|Premi Esc per annullare una richiesta in corso.|Usa Maiusc+Invio per una nuova riga.|Premi ↑↓ per sfogliare la cronologia dei messaggi.',
  'tools.available': 'Strumenti disponibili:',
  'tools.none': 'Nessuno strumento disponibile.',
  'tools.empty':
    'Nessuno strumento integrato disponibile. Apri prima una sessione.',
  'tools.footer': (v) =>
    v?.name
      ? `${v?.details ? 'Entra/Spazio per i dettagli · ' : ''}t per attivare/disattivare ${v.name} · r per aggiornare · Esc per chiudere`
      : 'r per aggiornare · Esc per chiudere',
  'tools.details.hide': 'Nascondi dettagli',
  'tools.details.show': 'Mostra dettagli',
  'tools.description': 'Descrizione',
  'tools.details': 'Dettagli dello strumento',
  'tools.loading': 'Caricamento strumenti...',
  'tools.name': 'Nome dello strumento',
  'tools.noDescription': 'Nessuna descrizione',
  'tools.noMatches': 'Nessuno strumento corrispondente.',
  'tools.search': 'Strumenti di ricerca...',
  'tools.status': 'Stato',
  'tools.status.disabled': 'disabilitato',
  'tools.status.enabled': 'abilitato',
  'tools.summary': (v) => `${v?.enabled ?? 0}/${v?.total ?? 0} abilitato`,
  'tools.title': 'Strumenti',
  'tools.update.disable': 'Disabilita',
  'tools.update.enable': 'Abilitare',
  'tools.updating': 'Aggiornamento...',
  'tool.collapse': '▲ Comprimi',
  'tool.expand': 'Espandi',
  'tool.viewFile': 'Visualizza file',
  'tool.viewImage': "Visualizza l'immagine",
  'tool.viewCurrentFile': 'Visualizza il file corrente',
  'tool.collapseHint': 'Comprimi',
  'tool.status.failed': 'Non riuscito',
  'toolGroup.moreKinds': (v) => ` +${v?.count ?? 0}`,
  'toolGroup.summary': (v) =>
    v?.compact
      ? itPlural(v?.count, 'strumento', 'strumenti')
      : `${itPlural(v?.count, 'strumento', 'strumenti')} ${Number(v?.count) === 1 ? 'eseguito' : 'eseguiti'}`,
  'toolGroup.summary.ranAgents': (v) =>
    `${v?.compact ? '' : Number(v?.count) === 1 ? 'Eseguito ' : 'Eseguiti '}${itPlural(v?.count, 'agente', 'agenti')}`,
  'toolGroup.summary.editedFiles': (v) =>
    itPlural(v?.count, 'modifica a file', 'modifiche a file'),
  'toolGroup.summary.ranCommands': (v) =>
    v?.compact
      ? itPlural(v?.count, 'comando', 'comandi')
      : `${itPlural(v?.count, 'comando', 'comandi')} ${Number(v?.count) === 1 ? 'eseguito' : 'eseguiti'}`,
  'toolGroup.summary.readFiles': (v) =>
    itPlural(v?.count, 'lettura di file', 'letture di file'),
  'toolGroup.summary.searched': (v) =>
    `${itPlural(v?.count, 'ricerca', 'ricerche')}${v?.compact ? '' : Number(v?.count) === 1 ? ' eseguita' : ' eseguite'}`,
  'toolGroup.summary.updatedTodos': (v) =>
    `Elenco attività aggiornato${v?.count === 1 ? '' : ` ${v?.count ?? 0} volte`}`,
  'toolGroup.summary.provideInformation': 'Fornire informazioni',
  'toolGroup.summary.askedQuestions': (v) =>
    `${itPlural(v?.count, 'domanda', 'domande')}${v?.compact ? '' : Number(v?.count) === 1 ? ' posta' : ' poste'}`,
  'toolGroup.summary.otherTools': (v) =>
    itPlural(v?.count, 'altro strumento', 'altri strumenti'),
  'toolGroup.running': (v) =>
    Number(v?.count ?? 0) > 1
      ? `Esecuzione degli strumenti ${v?.count ?? 0}: ${v?.name ?? 'strumento'}`
      : `In esecuzione ${v?.name ?? 'strumento'}`,
  'toolGroup.runningPrefix': 'In esecuzione',
  'thinking.expand': 'Espandi il pensiero',
  'thinking.collapse': 'Crollo del pensiero',
  'thinking.running': (v) => `Pensando${v?.duration ? ` ${v.duration}` : ''}`,
  'thinking.doneBriefly': 'Ci ho pensato brevemente',
  'thinking.done': (v) =>
    v?.duration ? `Pensato per ${v.duration}` : 'Basta pensare',
  'thinking.translate': 'Tradurre',
  'thinking.translation': 'Pensiero tradotto',
  'thinking.translating': 'Traduzione...',
  'thinking.translationThinking': 'Pensiero...',
  'thinking.translationFailed': 'Traduzione fallita',
  'thinking.retranslate': 'Traduci di nuovo',
  'thinking.cancelTranslation': 'Annulla',
  'thinking.closeTranslation': 'Chiudi',
  'thinking.inputTokens': (v) => `Token di input: ${v?.count ?? '--'}`,
  'thinking.outputTokens': (v) => `Token di uscita: ${v?.count ?? '--'}`,
  'sessionsOverview.current': 'Attuale',
  'sessionsOverview.empty':
    'Invia un messaggio per avviare una sessione e monitorarne lo stato qui.',
  'changeOverview.emptyUncommitted':
    "Dopo aver modificato un file dell'area di lavoro, aggiorna per visualizzare le modifiche non salvate.",
  'sessionsOverview.loadFailed': 'Impossibile caricare le sessioni',
  'sessionsOverview.loading': 'Caricamento sessioni…',
  'sessionsOverview.noData': 'Nessuna sessione corrispondente',
  'sessionsOverview.openInSplit': 'Aperto in frazionamento',
  'sessionsOverview.openInSplitHint':
    'Mostra le sessioni selezionate affiancate in questa finestra',
  'sessionsOverview.splitLimit': (v) =>
    `Seleziona al massimo le sessioni ${v?.max ?? 6} per aprirle insieme`,
  'sessionsOverview.openInTab': 'Apri in una nuova scheda',
  'sessionsOverview.openInTabHint':
    'Apri le sessioni selezionate come vista divisa in una nuova scheda del browser',
  'sessionsOverview.popupBlocked':
    'Popup bloccato. Consenti popup per questo sito per aprire sessioni in nuove schede.',
  'sessionsOverview.refresh': 'Aggiorna',
  'sessionsOverview.restoreWorktree': 'Ripristina istantanea',
  'sessionsOverview.restoreWorktreeUnavailable':
    'Lo snapshot non è disponibile per questa area di lavoro',
  'sessionsOverview.restoringWorktree': 'Ripristino…',
  'sessionsOverview.restoreWorktreeFailed':
    "Ripristino dell'istantanea non riuscito",
  'sessionsOverview.selectAll': 'Seleziona tutto',
  'sessionsOverview.titleColumn': 'Titolo',
  'sessionsOverview.actions': 'Azioni',
  'sessionsOverview.time': 'Tempo',
  'sessionsOverview.selectedRows': (v) =>
    `${v?.count ?? 0} delle righe ${v?.total ?? 0} selezionate.`,
  'sessionsOverview.previousPage': 'Precedente',
  'sessionsOverview.nextPage': 'Avanti',
  'sessionsOverview.pageInfo': (v) =>
    `Pagina ${v?.page ?? 0} di ${v?.total ?? 0}`,
  'sessionsOverview.rowsPerPage': 'Righe per pagina',
  'sessionsOverview.workspaceFilter': 'Filtra per area di lavoro',
  'sessionsOverview.allWorkspaces': 'Tutti',
  'sessionsOverview.searchPlaceholder': 'Cerca titolo, filiale, PR o ID...',
  'sessionsOverview.workspaceAll': 'Tutti gli aree di lavoro',
  'sessionsOverview.workspacesSelected': (v) =>
    `Aree di lavoro ${v?.count ?? 0}/${v?.total ?? 0}`,
  'sessionsOverview.statusColumn': 'Stato',
  'sessionsOverview.statusFilter': 'Filtra per stato della sessione',
  'sessionsOverview.filter.all': 'Tutti',
  'sessionsOverview.filter.attention': 'Ha bisogno di attenzione',
  'sessionsOverview.filter.running': 'In esecuzione',
  'sessionsOverview.filter.idle': 'Inattivo',
  'sessionsOverview.status.idle': 'Inattivo',
  'sessionsOverview.details': (v) => `Dettagli per ${v?.['name'] ?? ''}`,
  'sessionsOverview.sessionCount': (v) => `Sessioni ${v?.total ?? 0}`,
  'sessionsOverview.confirmArchiveTitle': 'Sessione di archiviazione?',
  'sessionsOverview.confirmArchive': (v) =>
    `"${v?.['name'] ?? ''}" verrà spostato nelle sessioni archiviate.`,
  'sessionsOverview.confirmArchiveBulkTitle': (v) =>
    `Archiviare le sessioni ${v?.count ?? 0}?`,
  'sessionsOverview.confirmArchiveBulk': (v) =>
    `${v?.count ?? 0} le sessioni selezionate verranno spostate nelle sessioni archiviate.`,
  'sessionsOverview.confirmDeleteTitle': 'Eliminare la sessione?',
  'sessionsOverview.confirmDelete': (v) =>
    `"${v?.['name'] ?? ''}" e la relativa cronologia delle conversazioni verranno eliminati definitivamente. Questa operazione non può essere annullata.`,
  'sessionsOverview.deleteFailed': 'Impossibile eliminare la sessione',
  'sessionsOverview.archiveFailed': 'Impossibile archiviare la sessione',
  'sessionsOverview.actionUnavailable':
    "Questa azione non è disponibile per la sessione o l'area di lavoro selezionata",
  'sessionsOverview.bulkArchive': 'Archivia',
  'sessionsOverview.bulkArchiveHint': (v) =>
    `Archivia le sessioni selezionate ${v?.count ?? 0}`,
  'sessionsOverview.bulkDelete': 'Elimina',
  'sessionsOverview.bulkDeleteHint': (v) =>
    `Elimina le sessioni selezionate ${v?.count ?? 0}`,
  'sessionsOverview.confirmDeleteBulkTitle': (v) =>
    `Eliminare le sessioni ${v?.count ?? 0}?`,
  'sessionsOverview.confirmDeleteBulk': (v) =>
    `${v?.count ?? 0} le sessioni selezionate e la relativa cronologia delle conversazioni verranno eliminate definitivamente. Questa operazione non può essere annullata.`,
  'sessionsOverview.selectSession': (v) => `Seleziona ${v?.['name'] ?? ''}`,
  'sessionsOverview.status.askUserQuestion': "È necessario l'input dell'utente",
  'sessionsOverview.status.needsApproval': 'Necessita di approvazione',
  'sessionsOverview.status.running': 'In esecuzione',
  'sessionsOverview.title': 'Panoramica della sessione',
  'workspacesOverview.title': 'Aree di lavoro',
  'workspacesOverview.count': (v) => `Aree di lavoro ${v?.count ?? 0}`,
  'workspacesOverview.column.name': 'Nome',
  'workspacesOverview.column.path': 'Percorso',
  'workspacesOverview.column.sessions': 'Sessioni',
  'workspacesOverview.column.mcp': 'MCP',
  'workspacesOverview.column.git': 'Ramo',
  'workspacesOverview.column.lastActivity': 'Ultima attività',
  'workspacesOverview.column.actions': 'Azioni',
  'workspacesOverview.primaryBadge': 'primario',
  'workspacesOverview.running': (v) => `${v?.count ?? 0} in esecuzione`,
  'workspacesOverview.attention': (v) => `${v?.count ?? 0} richiede attenzione`,
  'workspacesOverview.truncated':
    'Più sessioni di una pagina; i conteggi sono un limite inferiore.',
  'workspacesOverview.dirty': (v) => `${v?.count ?? 0} è cambiato`,
  'workspacesOverview.mcpFailed': (v) => `${v?.count ?? 0} non è riuscito`,
  'workspacesOverview.newTask': 'Nuova sessione',
  'workspacesOverview.trust': 'Fiducia',
  'workspacesOverview.trusting': 'Fidarsi…',
  'workspacesOverview.trustFailed': "Non potevo fidarmi dell'area di lavoro",
  'workspacesOverview.remove': "Rimuovere l'area di lavoro",
  'workspacesOverview.back': 'Indietro',
  'splitView.title': 'Vista divisa',
  'splitView.count': (v) => `riquadri ${v?.count ?? 0}`,
  'splitView.addPane': 'Aggiungi sessione',
  'splitView.closePane': 'Chiudi riquadro',
  'splitView.maximizePane': 'Riquadro Ingrandisci',
  'splitView.restorePane': 'Riquadro Ripristina',
  'splitView.morePaneActions': 'Altre azioni nel riquadro',
  'splitView.defaultActionLabel': 'Azione',
  'splitView.paneError':
    'Si è verificato un errore in questo riquadro della sessione',
  'splitView.paneConnectionError': 'Connessione persa',
  'splitView.outerApprovalPending':
    'La tua sessione principale è in attesa di approvazione.',
  'splitView.goToApproval': 'Vai ad esso',
  'splitView.pendingCount': (v) => `${v?.count ?? 0} in attesa di input`,
  'splitView.nextPending': 'Vai alla sessione successiva in attesa di input',
  'splitView.noOtherSessions': "Nessun'altra sessione",
  'splitView.empty':
    'Nessuna sessione nella divisione. Aggiungine uno per iniziare.',
  'splitView.composerPlaceholder': 'Invia un messaggio a questa sessione...',
  'splitView.openInChat': 'Apri in chat',
  'splitView.paneReconnect': 'Riconnettiti',
  'splitView.paneReconnecting': 'Riconnessione…',
  'splitView.paneStatusRunning': 'In esecuzione',
  'splitView.paneStatusApproval': 'In attesa di input',
  'splitView.paneStatusError': 'Errore di connessione',
  'splitView.paneTabs': 'Riquadri di visualizzazione suddivisi',
  'splitView.pickerSearchPlaceholder': 'Cerca sessioni...',
  'splitView.pickerSearchLabel': 'Filtra le sessioni da aggiungere',
  'splitView.pickerNoMatches': 'Nessuna sessione corrispondente',
  'channels.title': 'Canali',
  'channels.description':
    'Collega Qwen Code ai luoghi in cui già lavora il tuo team.',
  'channels.summary': (v) =>
    `${v?.workspace ?? ''} · ${v?.count ?? 0} configurato`,
  'channels.workspace.current': 'Area di lavoro corrente',
  'channels.workspace.label': 'Area di lavoro',
  'channels.workspace.primary': 'Primario',
  'channels.loading': 'Caricamento canali',
  'channels.configuredCount': (v) =>
    itPlural(v?.count, 'canale configurato', 'canali configurati'),
  'channels.configured': 'Canali configurati',
  'channels.configured.description':
    'Gestisci i bot che ricevono e consegnano messaggi per questa area di lavoro.',
  'channels.availablePlatforms': 'Piattaforme disponibili',
  'channels.availablePlatforms.description':
    "Scegli una piattaforma per aggiungere un'altra connessione a questo area di lavoro.",
  'channels.platform.available': 'Disponibile',
  'channels.platform.configure': 'Configura',
  'channels.platform.add': 'Aggiungi connessione',
  'channels.platform.name.dingtalk': 'DingTalk',
  'channels.platform.name.feishu': 'Feishu',
  'channels.platform.name.wecom': 'WeCom',
  'channels.platform.name.generic-webhook': 'Webhook generico',
  'channels.method.title': (v) =>
    `Scegli una connessione ${v?.platform ?? 'Canale'}`,
  'channels.method.description': (v) =>
    `Scegli come questo canale si connette a ${v?.platform ?? 'la piattaforma'}.`,
  'channels.method.applicationBot': "Bot dell'applicazione",
  'channels.method.applicationBot.description':
    "Ricevi messaggi e rispondi utilizzando un bot dell'applicazione.",
  'channels.method.intelligentBot': 'Bot intelligente',
  'channels.method.intelligentBot.description':
    'Ricevi messaggi e rispondi utilizzando un bot intelligente.',
  'channels.method.webhook': 'Webhook (solo invio)',
  'channels.method.webhook.description':
    'Invia notifiche al gruppo configurato da un webhook bot personalizzato.',
  'channels.status.readyToSend': "Pronto per l'invio",
  'channels.statusDescription.readyToSend':
    "Pronto localmente. Le credenziali remote vengono controllate durante l'invio.",
  'channels.statusDescription.notReadyToSend':
    'Non pronto per inviare notifiche.',
  'channels.statusDescription.outbound':
    'Invia notifiche alla destinazione configurata.',
  'channels.platform.configureNamed': (v) =>
    `Configura ${v?.platform ?? 'Canale'}`,
  'channels.status.stopped': 'Fermato',
  'channels.status.starting': 'Di partenza',
  'channels.status.connected': 'Collegato',
  'channels.status.partial': 'Parzialmente connesso',
  'channels.status.error': 'Errore',
  'channels.statusDescription.stopped': 'Offline e non ricevo messaggi.',
  'channels.statusDescription.starting': 'Mi connetto adesso alla piattaforma.',
  'channels.statusDescription.connected':
    'Online e pronto a ricevere messaggi.',
  'channels.statusDescription.partial':
    'Connesso, ma alcune funzionalità non sono disponibili.',
  'channels.statusDescription.error':
    'Richiede attenzione prima di potersi connettere.',
  'channels.startsWithServe': "Connettersi all'avvio di Qwen Code",
  'channels.startsWithServe.description':
    "Porta automaticamente questo canale online dopo l'avvio di Qwen Code.",
  'channels.unsupported.title': 'La gestione dei canali non è supportata',
  'channels.unsupported.description':
    'Aggiorna Qwen Code a una versione che supporta la gestione dei canali.',
  'channels.readOnly.title': 'La gestione dei canali è di sola lettura',
  'channels.readOnly.description':
    'Riavvia Qwen Code con un token al portatore per controllare i canali.',
  'channels.loadError.title': 'Impossibile caricare i canali',
  'channels.empty.title': 'Nessun canale supportato configurato',
  'channels.empty.description':
    "Configura WeChat, DingTalk, WeCom, Feishu, GitHub, GitLab o Email per ricevere messaggi in quest'area di lavoro.",
  'channels.runtimeError': 'Errore di runtime del canale',
  'channels.action.back': 'Indietro',
  'channels.action.refresh': 'Aggiorna',
  'channels.action.start': 'Avvia',
  'channels.action.stop': 'Interrompi',
  'channels.action.restart': 'Ricomincia',
  'channels.action.retry': 'Riprova',
  'channels.action.edit': 'Modifica',
  'channels.action.editNamed': (v) => `Modifica ${v?.name ?? 'Canale'}`,
  'channels.action.moreNamed': (v) => `Più azioni per ${v?.name ?? 'Canale'}`,
  'channels.action.delete': 'Elimina',
  'channels.action.deleteNamed': (v) => `Elimina ${v?.name ?? 'Canale'}`,
  'channels.action.startWithServeNamed': (v) =>
    `Inizia ${v?.['name'] ?? ''} con il servizio`,
  'channels.delete.title': (v) => `Eliminare ${v?.name ?? 'Canale'}?`,
  'channels.delete.description':
    "Il canale verrà interrotto e rimosso da quest'area di lavoro. Questa azione non può essere annullata.",
  'channels.delete.error': 'Il canale non è stato eliminato',
  'channels.editor.addTitle': (v) => `Configura ${v?.platform ?? 'Canale'}`,
  'channels.editor.editTitle': (v) => `Modifica ${v?.platform ?? 'Canale'}`,
  'channels.editor.addDescription':
    "Connetti un'area di lavoro registrata con un'applicazione della piattaforma esistente.",
  'channels.editor.editDescription':
    'Aggiorna le impostazioni pubbliche o modifica esplicitamente le credenziali archiviate.',
  'channels.editor.section.identity': 'Identità',
  'channels.editor.section.credentials': 'Credenziali',
  'channels.editor.section.connection': 'Connessione',
  'channels.editor.section.routing': 'Notifiche e routing',
  'channels.editor.section.boundSessions': 'Sessioni legate alle PR',
  'channels.editor.section.boundSessions.description':
    'Guarda gli eventi si applicano ai PR vincolati a una sessione dal vivo. Abilita prima la consegna, quindi scegli le transizioni da guardare.',
  'channels.editor.section.session': 'Gestione della conversazione',
  'channels.editor.section.access': 'Controllo degli accessi',
  'channels.editor.section.access.description':
    "Configura separatamente l'accesso al messaggio diretto e al gruppo.",
  'channels.editor.section.advanced': 'Impostazioni avanzate',
  'channels.editor.section.advanced.description':
    'Ottimizzazione modificata raramente per connessione, routing e comportamento della sessione.',
  'channels.editor.section.advanced.configuredCount': (v) =>
    `${v?.count ?? 0} configurato`,
  'channels.editor.session.isolation': 'Isolamento della conversazione',
  'channels.editor.instanceName': "Nome dell'istanza",
  'channels.editor.instanceNamePlaceholder': 'per esempio. rilascio-bot',
  'channels.editor.workspace': 'Area di lavoro',
  'channels.editor.workspace.description':
    "Messaggi, sessioni e impostazioni del canale appartengono a quest'area di lavoro. L'area di lavoro principale è selezionata per impostazione predefinita.",
  'channels.editor.workspace.lockedDescription':
    "Un canale configurato rimane legato al suo area di lavoro. Crea un'altra istanza per utilizzare un'area di lavoro diversa.",
  'channels.editor.environmentReference': '$ENV_VAR supportato',
  'channels.editor.field.sessionScope': 'Ambito della sessione',
  'channels.editor.field.sessionScope.description':
    "Controlla quali conversazioni in entrata condividono una sessione dell'agente.",
  'channels.editor.field.sessionScope.option.user': 'Per utente e chat',
  'channels.editor.field.sessionScope.option.thread': 'Per discussione',
  'channels.editor.field.sessionScope.option.chat_thread': 'Per chat e thread',
  'channels.editor.field.sessionScope.option.single': 'Una sessione condivisa',
  'channels.qrLogin.title': 'Associa tramite codice QR',
  'channels.qrLogin.description':
    "Esegui la scansione con l'app mobile QQ per associare un bot. Il segreto rimane su questa macchina.",
  'channels.qrLogin.start': 'Scansione per rilegare',
  'channels.qrLogin.refresh': 'Nuovo codice',
  'channels.qrLogin.waiting': 'Preparazione del codice QR...',
  'channels.qrLogin.scanHint':
    'Apri QQ sul tuo telefono e scansiona questo codice.',
  'channels.qrLogin.imageAlt': 'Codice QR vincolante per bot QQ',
  'channels.qrLogin.bound':
    'Bot legato. Il canale ora utilizza le nuove credenziali.',
  'channels.qrLogin.failed': 'Associazione non riuscita',
  'channels.qrLogin.expired': 'Il codice è scaduto. Richiedine uno nuovo.',
  'channels.qrLogin.cancelled': 'Rilegatura annullata.',
  'channels.qrLogin.error': "Impossibile completare l'associazione QR.",
  'channels.editor.field.dingtalk.clientId': 'ID cliente (AppKey)',
  'channels.editor.field.dingtalk.clientSecret': 'Segreto client (AppSecret)',
  'channels.editor.field.webhook.webhookUrl': 'URL del webhook',
  'channels.editor.field.webhook.webhookUrl.description':
    "L'indirizzo webhook segreto del tuo bot personalizzato.",
  'channels.editor.field.webhook.signingSecret': 'Firma segreta',
  'channels.editor.field.webhook.signingSecret.description':
    'Obbligatorio se la verifica della firma è abilitata per il bot personalizzato.',
  'channels.editor.field.genericWebhook.webhookUrl': 'URL del webhook',
  'channels.editor.field.genericWebhook.webhookUrl.description':
    "L'endpoint HTTPS del tuo destinatario. Gli endpoint locali o privati ​​richiedono l'impostazione avanzata riportata di seguito.",
  'channels.editor.field.genericWebhook.bearerToken': 'Gettone al portatore',
  'channels.editor.field.genericWebhook.bearerToken.description':
    "Token facoltativo inviato nell'intestazione Authorization. Lascia vuoto se il tuo ricevitore non lo richiede.",
  'channels.editor.field.genericWebhook.allowPrivateNetwork':
    'Consenti endpoint locali e privati',
  'channels.editor.field.genericWebhook.networkDescription':
    'Accesso alla rete per questo endpoint.',
  'channels.editor.field.genericWebhook.allowPrivateNetwork.description':
    "Consenti a questo endpoint di utilizzare indirizzi locali o privati, incluso HTTP. Localhost si riferisce all'host o al contenitore del daemon Qwen Code. Gli endpoint pubblici richiedono ancora HTTPS.",
  'channels.editor.field.weixin.groupPolicy': 'Politica del gruppo',
  'channels.editor.field.weixin.groupPolicy.description':
    'WeChat iLink Bot supporta solo i messaggi diretti, quindi i gruppi rimangono disabilitati.',
  'channels.editor.field.weixin.groupPolicy.option.disabled': 'Disattivato',
  'channels.editor.field.weixin.allowedUsers':
    'Utenti pre-approvati (facoltativo)',
  'channels.editor.field.weixin.allowedUsers.description':
    'Lascia vuoto il campo e approva invece le persone in "Richieste in sospeso" di seguito: l\'approvazione viene ricordata. Compila questo campo solo per pre-approvare qualcuno di cui già possiedi l\'ID utente della piattaforma (sembra oAbCd…@im.wechat). Un nome o un handle WeChat non corrisponde qui e viene ignorato silenziosamente.',
  'channels.weixin.title': 'Conto WeChat',
  'channels.weixin.description':
    'Accedi scansionando un codice QR con WeChat. Questo account è condiviso da ogni canale WeChat su questo daemon.',
  'channels.weixin.loggedIn': "Effettuato l'accesso",
  'channels.weixin.loggedOut': "Non effettuato l'accesso",
  'channels.weixin.login': 'Accedi con il codice QR',
  'channels.weixin.relogin': 'Accedi di nuovo',
  'channels.weixin.logout': 'Esci',
  'channels.weixin.refresh': 'Aggiorna il codice QR',
  'channels.weixin.waiting': 'Scansiona il codice QR con WeChat.',
  'channels.weixin.preparing': 'Preparazione di un nuovo codice QR…',
  'channels.weixin.scanned': 'Scansionato. Conferma sul tuo telefono.',
  'channels.weixin.ready': 'WeChat collegato.',
  'channels.weixin.expired': 'Il codice QR è scaduto. Aggiorna per riprovare.',
  'channels.weixin.error': 'WeChat accesso non riuscito. Riprova.',
  'channels.weixin.credentialsError':
    'WeChat si è connesso, ma il daemon non è riuscito a salvare la credenziale. Verifica che la sua directory home sia scrivibile, quindi riprova.',
  'channels.weixin.unsupported':
    'Questo daemon non supporta l\'accesso WeChat. Aggiorna il daemon o esegui "qwen channel configure-weixin" sull\'host.',
  'channels.weixin.restartHint':
    "I canali già in esecuzione mantengono l'account precedente finché non vengono riavviati.",
  'channels.weixin.userId': (v) => `ID utente: ${v?.id ?? ''}`,
  'channels.weixin.savedAt': (v) => `Effettuato l'accesso a ${v?.time ?? ''}`,
  'channels.weixin.qrAlt': 'Codice QR di accesso WeChat',
  'channels.weixin.openUrl': "Apri l'URL di accesso",
  'channels.editor.field.wecom.botId': 'ID del bot',
  'channels.editor.field.wecom.secret': 'Bot segreto',
  'channels.editor.field.wecom.wsUrl': 'URL del WebSocket',
  'channels.editor.field.feishu.clientId': "ID dell'app",
  'channels.editor.field.feishu.clientSecret': "Segreto dell'app",
  'channels.editor.field.github.token': 'Token di accesso personale',
  'channels.editor.field.github.token.description':
    'PAT classico opzionale con ambito "notifiche". Sostituisce l\'autenticazione gh locale',
  'channels.editor.field.github.token.localGhHint':
    "È selezionata l'autenticazione gh locale. Il token non può essere modificato qui e qualsiasi token memorizzato viene rimosso al momento del salvataggio.",
  'channels.editor.field.github.allowedRepos': 'Repository consentiti',
  'channels.editor.field.github.allowedRepos.description':
    'Nomi completi del repository separati da virgole, ad esempio proprietario/repo.',
  'channels.editor.field.github.allowedRepos.placeholder':
    'proprietario/repository',
  'channels.editor.field.gitlab.allowedRepos': 'Progetti ammessi',
  'channels.editor.field.gitlab.allowedRepos.description':
    'Percorsi di progetto separati da virgole, ad esempio gruppo/sottogruppo/progetto.',
  'channels.editor.field.gitlab.allowedRepos.placeholder': 'gruppo/progetto',
  'channels.editor.field.github.useLocalGh':
    "Utilizza l'autenticazione CLI GitHub locale",
  'channels.editor.field.github.useLocalGh.description':
    "Riutilizza esplicitamente il login gh a livello di account dell'host daemon quando non è configurato alcun token",
  'channels.editor.field.github.baseUrl': "URL di base dell'API",
  'channels.editor.field.github.baseUrl.description':
    'GitHub Enterprise API root (ad esempio https://ghe.example.com/api/v3). Lascia vuoto per github.com',
  'channels.editor.field.github.pollInterval': 'Intervallo di sondaggio (ms)',
  'channels.editor.field.github.pollInterval.description':
    "Con quale frequenza controllare GitHub per le nuove notifiche. Lascia vuoto per 60000 (un minuto). Un sondaggio in stato stazionario viene portato all'X-Poll-Interval dell'endpoint quando è maggiore, il che stimola anche l'orologio PR, quindi un valore più piccolo non renderà il rilevamento più veloce; per impostazione predefinita anche l'intestazione è 60s.",
  'channels.editor.field.github.repositorySettings':
    'Impostazioni per repository',
  'channels.editor.field.github.repositorySettings.description':
    'Ciascun repository incluso nella lista consentita eredita le impostazioni a livello di canale riportate di seguito finché non le sostituisci qui.',
  'channels.editor.field.github.requireMention': 'Richiedi una menzione',
  'channels.editor.field.github.requireMention.inheritOn':
    'Eredita (richiedi una menzione)',
  'channels.editor.field.github.requireMention.inheritOff':
    'Eredita (risposta senza menzione)',
  'channels.editor.field.github.requireMention.on': 'Richiedi una menzione',
  'channels.editor.field.github.requireMention.off':
    'Rispondi senza menzionare',
  'channels.editor.field.github.repositorySenders': 'Chi può parlare',
  'channels.editor.field.github.repositorySenders.inheritOpen':
    'Eredita (chiunque)',
  'channels.editor.field.github.repositorySenders.inheritAllowlist':
    'Eredita (solo lista consentita)',
  'channels.editor.field.github.repositorySenders.open': 'Chiunque',
  'channels.editor.field.github.repositorySenders.allowlist':
    'Solo lista consentita',
  'channels.editor.field.github.repositorySpeakers': 'Relatori ammessi',
  'channels.editor.field.github.repositorySpeakers.placeholder': 'Alice, Bob',
  'channels.editor.field.github.repositorySpeakers.description':
    'Gli accessi GitHub sono autorizzati ad avviare attività in questo repository. Vuoto significa nessuno.',
  'channels.editor.field.github.repositorySpeakers.inherited':
    "Login GitHub consentiti in questo repository. Lascia vuoto per utilizzare l'elenco dell'intero canale.",
  'channels.editor.field.gitlab.repositorySpeakers.description':
    'Nomi utente GitLab autorizzati ad avviare attività in questo progetto. Vuoto significa nessuno.',
  'channels.editor.field.gitlab.repositorySpeakers.inherited':
    "Nomi utente GitLab consentiti in questo progetto. Lascia vuoto per utilizzare l'elenco dell'intero canale.",
  'channels.editor.field.github.retainedRepositorySettings.title':
    'Le impostazioni del repository continuano a essere valide',
  'channels.editor.field.github.retainedRepositorySettings.description': (v) =>
    `Questi repository mantengono il proprio altoparlante e menzionano le impostazioni anche se i criteri di gruppo non utilizzano più una lista consentita: ${v?.repositories ?? ''}. Riporta i criteri di gruppo alla lista consentita per modificarli.`,
  'channels.editor.field.github.retainedRepositorySettings.disabled.title':
    'Le impostazioni del repository vengono mantenute ma non applicate',
  'channels.editor.field.github.retainedRepositorySettings.disabled.description':
    (v) =>
      `La policy di gruppo è disabilitata, quindi non viene elaborato alcun traffico del repository. Questi repository mantengono le proprie impostazioni di altoparlante e menzione e si applicano nuovamente una volta che la policy ammette il traffico di gruppo: ${v?.repositories ?? ''}. Riporta i criteri di gruppo alla lista consentita per modificarli.`,
  'channels.editor.field.github.groupPolicy': 'Criteri di gruppo',
  'channels.editor.field.github.groupPolicy.description':
    'Deve essere "Aperto", "Lista consentita" o "Associazione" affinché le notifiche possano fluire',
  'channels.editor.field.github.reasonFilter': 'Filtro motivo',
  'channels.editor.field.github.reasonFilter.description':
    'Opzionale. Vengono elaborate solo le notifiche con un motivo selezionato. Lascia tutti i motivi deselezionati per elaborarli tutti.',
  'channels.editor.field.github.reasonFilter.option.mention':
    'menzione: il bot è @menzionato',
  'channels.editor.field.github.reasonFilter.option.review_requested':
    'review_requested: al bot, o al team a cui appartiene, è stato chiesto di rivedere una richiesta pull',
  'channels.editor.field.github.reasonFilter.option.assign':
    'assegnare: al bot è stato assegnato il problema',
  'channels.editor.field.github.reasonFilter.option.author':
    'autore: il bot ha creato il thread',
  'channels.editor.field.github.reasonFilter.option.comment':
    'commento: il bot ha commentato il thread',
  'channels.editor.field.github.reasonFilter.option.ci_activity':
    'ci_activity: un flusso di lavoro eseguito dal bot attivato è stato completato',
  'channels.editor.field.github.reasonFilter.option.manual':
    'manuale: il bot si è iscritto al thread da un problema o da una richiesta pull',
  'channels.editor.field.github.reasonFilter.option.state_change':
    'state_change: il bot ha modificato lo stato del thread, ad esempio chiudendo un problema',
  'channels.editor.field.github.reasonFilter.option.subscribed':
    'iscritto: il bot sta guardando il repository',
  'channels.editor.field.github.reasonFilter.option.team_mention':
    'team_mention: il team a cui appartiene il bot è @menzionato',
  'channels.editor.field.github.reasonFilter.option.security_alert':
    'security_alert: GitHub ha rilevato una vulnerabilità di sicurezza nel repository',
  'channels.editor.field.github.reasonFilter.option.approval_requested':
    'approve_requested: al bot è stato chiesto di rivedere e approvare una distribuzione',
  'channels.editor.field.github.reasonFilter.option.invitation':
    'invito: il bot ha accettato un invito a contribuire al repository',
  'channels.editor.field.github.reasonFilter.option.member_feature_requested':
    "member_feature_requested: i membri dell'organizzazione hanno chiesto di abilitare una funzionalità come Copilot",
  'channels.editor.field.github.reasonFilter.option.security_advisory_credit':
    'security_advisory_credit: al bot è stato attribuito il merito di aver contribuito a un avviso di sicurezza',
  'channels.editor.field.github.repoFilterMode': "Filtro dell'archivio",
  'channels.editor.field.github.repoFilterMode.description':
    'Filtra le notifiche in arrivo per repository. Vengono filtrate anche le notifiche relative ai PR legati a una sessione; solo gli eventi di monitoraggio dello stato PR ignorano il filtro.',
  'channels.editor.field.github.repoFilterMode.option.off':
    'Disattivato: tutti i repository',
  'channels.editor.field.github.repoFilterMode.option.allowlist':
    'Lista consentita: solo i repository elencati',
  'channels.editor.field.github.repoFilterMode.option.blocklist':
    'Blocklist: tutti tranne i repository elencati',
  'channels.editor.field.github.repoFilter': 'Repository filtrati',
  'channels.editor.field.github.repoFilter.description':
    'Nomi proprietario/repo separati da virgole. Puoi incollare repository o URL PR; vengono abbreviati in proprietario/repo al momento del salvataggio.',
  'channels.editor.field.github.deliverToBoundSessions':
    'Consegna a sessioni vincolate alle PR',
  'channels.editor.field.github.deliverToBoundSessions.description':
    'Fornisci eventi per i PR associati a una sessione live in quella sessione come prompt, invece che in una sessione di proprietà del canale. Richiede un canale gestito da daemon.',
  'channels.editor.field.github.requireBoundWatch':
    'Richiedi controllo attivo per sessioni di revisione/verifica',
  'channels.editor.field.github.requireBoundWatch.description':
    'Invia eventi solo per rivedere/verificare le sessioni associate mentre tengono un controllo attivo su quel PR (un controllo /autofix-pr o /verify-pr --watch). Le sessioni /review e /verify-pr one-shot rimangono associate ma non ricevono nulla; gli eventi senza sessioni idonee vengono ritirati privatamente anziché con una risposta pubblica. Richiede la consegna a sessioni destinate al PR. Lo stato di sorveglianza sconosciuto (errore di rilevamento) continua a fornire.',
  'channels.editor.field.github.requireBoundWatch.disabledHint':
    'Abilita "Consegna a sessioni vincolate a PR" qui sopra per richiedere un controllo attivo.',
  'channels.editor.field.github.prCommentWatch': 'Guarda i commenti delle PR',
  'channels.editor.field.github.prCommentWatch.description':
    'Effettua il sondaggio sulle conversazioni dello stesso account e sui commenti di revisione in linea sui PR associati e consegnane uno nuovo a ogni sessione associata che non lo ha pubblicato. Abilitato per impostazione predefinita; spegnere per disabilitare. Richiede la consegna a sessioni destinate al PR.',
  'channels.editor.field.github.trustedCiBotLogin':
    'Accesso al bot CI affidabile',
  'channels.editor.field.github.trustedCiBotLogin.description':
    'Accesso GitHub opzionale del bot di pattuglia di errori CI attendibile. Se impostati insieme a Consegna a sessioni associate a PR, gli avvisi di errore CI verificati condividono la ricevuta di deduplicazione privata con le osservazioni di monitoraggio PR del daemon.',
  'channels.editor.field.github.prWatchEvents': 'PR Guarda gli eventi',
  'channels.editor.field.github.prWatchEvents.description':
    "Deprecato. Il daemon ora rileva le transizioni dello stato PR: configura serve.sessionPrWatch nelle impostazioni del daemon. Per una versione minore, la chiave viene accettata e letta come alias per host per i PR sull'host web di questo canale mentre tale impostazione non è configurata e Consegna a sessioni vincolate a PR è attivo.",
  'channels.editor.field.github.prWatchEvents.disabledHint':
    'Abilita "Invia a sessioni vincolate a PR" qui sopra per selezionare gli eventi di visualizzazione.',
  'channels.editor.field.github.prWatchEvents.option.ci_failure':
    'ci_failure — I controlli CI diventano rossi in caso di head commit',
  'channels.editor.field.github.prWatchEvents.option.merge_conflict':
    'merge_conflect: il PR sviluppa un conflitto di unione',
  'channels.editor.field.github.prWatchEvents.option.head_change':
    'head_change: le modifiche del commit principale del PR',
  'channels.editor.field.github.prWatchEvents.option.state_change':
    'state_change: il PR viene unito o chiuso',
  'channels.editor.field.github.boundSessionActions':
    'Azioni della sessione vincolata',
  'channels.editor.field.github.boundSessionActions.description':
    "Opzionale. Modelli di istruzioni consegnati alle sessioni vincolate al PR. Scegli una chiave evento di seguito; un prefisso di ruolo (review:, verify:, fix:) si rivolge solo a quel ruolo vincolante. Richiede la consegna a sessioni destinate al PR. Ogni ruolo con una chiave corrispondente riceve la propria consegna; ruoli senza che uno salti l'evento. Variabili: %repo%, %pr%, %url%, %title%, %event%, %sender%, %role%; %% per un % letterale. Lasciare vuoto per il prompt generico predefinito.",
  'channels.editor.field.github.boundSessionActions.disabledHint':
    'Abilita "Consegna a sessioni vincolate a PR" qui sopra per aggiungere modelli.',
  'channels.editor.field.github.boundSessionActions.group.any':
    'Qualsiasi ruolo',
  'channels.editor.field.github.boundSessionActions.group.review':
    'review: sessioni di revisione del codice',
  'channels.editor.field.github.boundSessionActions.group.verify':
    'verificare: sessioni di verifica',
  'channels.editor.field.github.boundSessionActions.group.fix':
    'fix: correggi le sessioni',
  'channels.editor.field.github.boundSessionActions.empty':
    'Nessun modello ancora configurato.',
  'channels.editor.field.github.boundSessionActions.addPlaceholder':
    'Aggiungi modello...',
  'channels.editor.field.gitlab.action_prompt_template.empty':
    'Nessun modello ancora configurato.',
  'channels.editor.field.gitlab.action_prompt_template.addPlaceholder':
    'Aggiungi modello...',
  'channels.editor.record.addPlaceholder': 'Aggiungi voce...',
  'channels.editor.record.empty': 'Nessuna voce ancora configurata.',
  'channels.editor.record.remove': (v) => `Rimuovere ${v?.key ?? ''}`,
  'channels.editor.field.gitlab.token': 'Token di accesso personale',
  'channels.editor.field.gitlab.token.description':
    'PAT con ambiti "read_api" + "api".',
  'channels.editor.field.gitlab.baseUrl': "URL dell'istanza",
  'channels.editor.field.gitlab.baseUrl.description':
    "URL dell'istanza self-hosted (ad esempio https://gitlab.example.com). Lascia vuoto per gitlab.com",
  'channels.editor.field.gitlab.groupPolicy': 'Criteri di gruppo',
  'channels.editor.field.gitlab.groupPolicy.description':
    'Deve essere "Aperto", "Lista consentita" o "Associazione" affinché le cose da fare vengano elaborate',
  'channels.editor.field.gitlab.action_prompt_template': 'Modelli di azione',
  'channels.editor.field.gitlab.action_prompt_template.description':
    'Vengono elaborate solo le azioni con un modello; altri vengono saltati. Variabili del modello: %project%, %project_url%, %author%, %target_type%, %iid%, %title%, %description%, %todo_id%. Utilizzare %% per un % letterale. Esempio per "menzionato": Progetto: %progetto% | Autore: %autore% | Titolo: %titolo%',
  'channels.editor.field.gitlab.action_prompt_template.option.mentioned':
    'Menzionato: @bot in un commento o in una descrizione',
  'channels.editor.field.gitlab.action_prompt_template.option.directly_addressed':
    'Indirizzato direttamente: il commento inizia con @bot',
  'channels.editor.field.gitlab.action_prompt_template.option.assigned':
    'Assegnato: bot assegnato a un problema o MR',
  'channels.editor.field.gitlab.action_prompt_template.option.review_requested':
    'Revisione richiesta: bot richiesto come revisore MR',
  'channels.editor.field.gitlab.action_prompt_template.option.approval_required':
    "Approvazione richiesta: MR necessita dell'approvazione del bot",
  'channels.editor.field.gitlab.action_prompt_template.option.marked':
    'Contrassegnato: qualcuno segnala il commento/problema/MR del bot',
  'channels.editor.field.gitlab.action_prompt_template.option.build_failed':
    'Compilazione non riuscita: la pipeline CI/CD non riesce sul ramo bot/MR',
  'channels.editor.field.gitlab.action_prompt_template.option.unmergeable':
    'Non unificabile: MR diventa non unificabile (conflitti)',
  'channels.editor.field.gitlab.action_prompt_template.option.merge_train_removed':
    'Unisci treno rimosso: MR rimosso dal treno unificato',
  'channels.editor.field.email.address': 'Indirizzo della casella di posta',
  'channels.editor.field.email.imapHost': 'Ospite IMAP',
  'channels.editor.field.email.imapUser': 'Nome utente IMAP',
  'channels.editor.field.email.imapPassword': 'Password IMAP',
  'channels.editor.field.email.smtpHost': 'Host SMTP',
  'channels.editor.field.email.smtpUser': 'Nome utente SMTP',
  'channels.editor.field.email.smtpPassword': 'Password SMTP',
  'channels.editor.field.email.folder': 'Cartella IMAP',
  'channels.editor.field.email.imapPort': 'Porta IMAP',
  'channels.editor.field.email.smtpPort': 'Porta SMTP',
  'channels.editor.field.email.imapSecure': 'IMAP TLS implicito',
  'channels.editor.field.email.imapSecure.description':
    'Se disabilitato, STARTTLS è obbligatorio.',
  'channels.editor.field.email.smtpSecure': 'SMTP TLS implicito',
  'channels.editor.field.email.smtpSecure.description':
    'Se disabilitato, STARTTLS è obbligatorio.',
  'channels.editor.field.email.proactiveRecipients': 'Destinatari proattivi',
  'channels.editor.field.email.proactiveRecipients.description':
    "Indirizzi nudi espliciti. Vuoto disabilita l'e-mail proattiva.",
  'channels.editor.field.email.pollInterval': 'Intervallo di sondaggio (ms)',
  'channels.editor.field.email.maxMessageBytes':
    'Limite dimensione messaggio (byte)',
  'channels.editor.field.email.maxAttachmentBytes':
    'Limite dimensione allegato (byte)',
  'channels.editor.field.email.maxTextLength': 'Limite di caratteri del testo',
  'channels.editor.field.email.allowedUsers': 'Indirizzi email consentiti',
  'channels.editor.field.email.allowedUsers.description':
    'Indirizzi di cassette postali nudi separati da virgole che possono avviare conversazioni private.',
  'channels.editor.field.email.operators':
    'Indirizzi degli operatori di sessione',
  'channels.editor.field.email.operators.description':
    "Indirizzi di cassette postali nudi separati da virgole che possono approvare l'utilizzo dello strumento ed eseguire /cancel, /clear o /loop in sessioni condivise.",
  'channels.editor.secret.environment': "Conservato nell'ambiente",
  'channels.editor.secret.stored': 'Conservato in modo sicuro',
  'channels.editor.secret.preserve': 'Mantenere',
  'channels.editor.secret.replace': 'Sostituire',
  'channels.editor.secret.clear': 'Cancella',
  'channels.editor.secret.placeholder': (v) =>
    `Inserisci ${v?.label ?? 'segreto'}`,
  'channels.editor.secret.clearHint':
    'Questa credenziale verrà rimossa quando salvi.',
  'channels.editor.field.shared.outputMode': 'Modalità di uscita',
  'channels.editor.field.shared.outputMode.description':
    "Scegli un risultato finale per l'attività completa, ciascuna risposta completa dell'assistente o l'ultima risposta in ogni turno. Il valore predefinito è per turno: la risposta principale termina indipendentemente dai follow-up in background. Si applica alle carte e ai messaggi ordinari.",
  'channels.editor.field.shared.outputMode.option.per_task': 'Per attività',
  'channels.editor.field.shared.outputMode.option.per_response': 'Per risposta',
  'channels.editor.field.shared.outputMode.option.per_turn':
    'Per turno (impostazione predefinita)',
  'channels.editor.field.shared.privatePolicy': 'Politica dei messaggi diretti',
  'channels.editor.field.dws.privatePolicy': 'Politica dei messaggi diretti',
  'channels.editor.field.dws.privatePolicy.description':
    'Controlla quali utenti possono avviare attività di messaggio diretto, notifica di documenti e attività native.',
  'channels.editor.field.shared.privatePolicy.description':
    'Scegli chi può avviare una conversazione diretta con questo canale.',
  'channels.editor.field.shared.privatePolicy.option.disabled': 'Disattivato',
  'channels.editor.field.shared.privatePolicy.option.pairing': 'Associazione',
  'channels.editor.field.shared.privatePolicy.option.allowlist':
    'Lista consentita',
  'channels.editor.field.shared.privatePolicy.option.open': 'Apri',
  'channels.editor.field.shared.allowedUsers': 'ID utente consentiti',
  'channels.editor.field.shared.allowedUsers.description':
    'ID utente stabili separati da virgole che possono avviare conversazioni private senza abbinamento.',
  'channels.editor.field.shared.groupPolicy': 'Politica del gruppo',
  'channels.editor.field.shared.groupPolicy.description':
    'Scegli quali conversazioni di gruppo possono utilizzare questo canale.',
  'channels.editor.field.shared.groupPolicy.option.disabled': 'Disattivato',
  'channels.editor.field.shared.groupPolicy.option.pairing': 'Associazione',
  'channels.editor.field.shared.groupPolicy.option.allowlist':
    'Lista consentita',
  'channels.editor.field.shared.groupPolicy.option.open': 'Apri',
  'channels.editor.field.shared.allowedGroupIds': 'ID di gruppo consentiti',
  'channels.editor.field.shared.allowedGroupIds.description':
    'ID di chat o repository stabili separati da virgole autorizzati a utilizzare questo canale.',
  'channels.editor.field.shared.allowedGroupIds.placeholder':
    'gruppo-a, gruppo-b',
  'channels.editor.field.shared.groupSenders': 'Chi può parlare in gruppo',
  'channels.editor.field.shared.groupSenders.description':
    'Vale per ogni gruppo ammesso. Imposta un singolo gruppo in modo diverso in settings.json.',
  'channels.editor.field.shared.groupSenders.option.open':
    'Qualsiasi membro del gruppo',
  'channels.editor.field.shared.groupSenders.option.allowlist':
    'Solo membri elencati',
  'channels.editor.field.shared.groupAllowedUsers':
    'ID dei membri del gruppo consentiti',
  'channels.editor.field.shared.groupAllowedUsers.description':
    'ID utente stabili separati da virgole che possono parlare in gruppi. Separato dagli ID utente consentiti per i messaggi diretti.',
  'channels.editor.field.shared.groupAllowedUsers.placeholder':
    'utente-a, utente-b',
  'channels.editor.field.shared.operators': 'Operatori di sessione',
  'channels.editor.field.shared.operators.description':
    "ID utente separati da virgole che possono approvare l'utilizzo dello strumento ed eseguire /cancel, /clear o /loop in sessioni condivise. Lasciare vuoto per non concedere autorizzazioni all'operatore per la sessione condivisa.",
  'channels.editor.field.shared.sessionScope': 'Isolamento della conversazione',
  'channels.editor.field.shared.sessionScope.description':
    "Scegli il modo in cui le conversazioni condividono il contesto persistente dell'agente.",
  'channels.editor.field.shared.sessionScope.option.user': 'Per utente',
  'channels.editor.field.shared.sessionScope.option.thread':
    'Per thread (legacy)',
  'channels.editor.field.shared.sessionScope.option.chat_thread':
    'Tramite chat o thread',
  'channels.editor.field.shared.sessionScope.option.single': 'Condividi tutto',
  'channels.editor.field.shared.sessionScope.detail.user':
    'I messaggi dello stesso utente continuano in una conversazione; gli utenti rimangono isolati gli uni dagli altri.',
  'channels.editor.field.shared.sessionScope.detail.thread':
    'Conserva il routing dei thread legacy utilizzato dalle sessioni del canale esistenti.',
  'channels.editor.field.shared.sessionScope.detail.chat_thread':
    'I messaggi nello stesso gruppo o argomento condividono una conversazione; meglio per la collaborazione.',
  'channels.editor.field.shared.sessionScope.detail.single':
    'Ogni messaggio condivide una conversazione; migliore per un canale di servizio a bot singolo.',
  'channels.editor.field.shared.multiSession': 'Compiti denominati',
  'channels.editor.field.shared.instructions': 'Istruzioni',
  'channels.editor.field.shared.instructions.description':
    'Guida inserita nel contesto di ciascuna sessione del canale. Alcuni canali sostituiscono la propria guida predefinita quando questa è impostata.',
  'channels.editor.field.shared.multiSession.description':
    'Mantieni un catalogo separato con ambito proprietario di attività denominate in modalità gestita da daemon.',
  'channels.editor.policy.disabled.title': 'Disattivato',
  'channels.editor.policy.disabled.description':
    'Disattiva le conversazioni private.',
  'channels.editor.policy.allowlist.title': 'Lista consentita',
  'channels.editor.policy.allowlist.description':
    'Solo gli utenti elencati possono avviare conversazioni private.',
  'channels.editor.policy.pairing.title': 'Associazione',
  'channels.editor.policy.pairing.description':
    'Le persone ricevono un codice di abbinamento e possono chattare dopo la tua approvazione.',
  'channels.editor.pairing.title': 'Richieste in sospeso',
  'channels.editor.pairing.description':
    "Abbina il codice condiviso prima di approvare l'accesso. Le approvazioni hanno effetto immediato; Salva e Annulla non annullarli.",
  'channels.editor.pairing.subject.group': (v) =>
    `Gruppo: ${v?.name ?? 'Sconosciuto'}`,
  'channels.editor.pairing.requestedBy': (v) =>
    `Richiesto da ${v?.sender ?? 'Sconosciuto'}`,
  'channels.editor.pairing.refresh': 'Aggiorna le richieste di abbinamento',
  'channels.editor.pairing.approve': 'Approvare',
  'channels.editor.pairing.approveFor': (v) =>
    `Approvare ${v?.sender ?? 'richiesta'}, codice ${v?.code ?? ''}`,
  'channels.editor.pairing.approved': (v) =>
    `${v?.sender ?? 'Questa persona'} ora può utilizzare questo canale.`,
  'channels.editor.pairing.error':
    'Le richieste di abbinamento non sono state aggiornate',
  'channels.editor.pairing.unavailable':
    'Le richieste di abbinamento sono temporaneamente non disponibili. Riprova.',
  'channels.editor.pairing.retry': 'Riprova',
  'channels.editor.pairing.empty.title': 'Nessuna richiesta in sospeso',
  'channels.editor.pairing.empty.description':
    'Le nuove richieste vengono visualizzate qui dopo che qualcuno invia un messaggio al bot.',
  'channels.editor.pairing.saveFirst.title':
    'Salvare prima la modalità di abbinamento',
  'channels.editor.pairing.saveFirst.description':
    'Le richieste in sospeso verranno visualizzate qui dopo che questo canale sarà stato salvato in modalità di accoppiamento.',
  'channels.editor.pairing.approvals.title': "Approvazioni per l'abbinamento",
  'channels.editor.pairing.approvals.description':
    "ID utente e gruppo approvati tramite l'accoppiamento per questo canale.",
  'channels.editor.pairing.approvals.refresh':
    "Aggiorna le approvazioni dell'associazione",
  'channels.editor.pairing.approvals.revoke': 'Revocare',
  'channels.editor.pairing.approvals.revokeFor': (v) =>
    `Revoca ${v?.senderId ?? "approvazione dell'abbinamento"}`,
  'channels.editor.pairing.approvals.revoked': (v) =>
    `L'approvazione dell'associazione per ${v?.senderId ?? 'questo mittente'} è stata revocata.`,
  'channels.editor.pairing.approvals.error':
    "Le approvazioni dell'associazione non sono state aggiornate",
  'channels.editor.pairing.approvals.unavailable':
    "Le approvazioni dell'associazione sono temporaneamente non disponibili. Riprova.",
  'channels.editor.pairing.approvals.empty.title':
    "Nessuna approvazione per l'abbinamento",
  'channels.editor.pairing.approvals.empty.description':
    'Gli ID utente e gruppo approvati verranno visualizzati qui.',
  'channels.editor.pairing.approvals.confirm.title': (v) =>
    `Revocare l'approvazione dell'associazione per ${v?.senderId || 'questo mittente'}?`,
  'channels.editor.pairing.approvals.confirm.description':
    "Verrà rimossa solo l'approvazione creata tramite l'associazione. L'accesso configurato nella lista consentita del canale non viene modificato.",
  'channels.editor.pairing.approvals.confirm.action': "Revoca l'approvazione",
  'channels.editor.pairing.allowlist.title': 'Lista consentita configurata',
  'channels.editor.pairing.allowlist.description':
    "Gli utenti della lista consentita configurata rimangono consentiti dopo la revoca dell'approvazione dell'associazione.",
  'channels.editor.policy.open.title': 'Apri',
  'channels.editor.policy.open.description':
    'Chiunque riesca a raggiungere il bot può avviare una conversazione.',
  'channels.editor.validation.required': (v) =>
    `${v?.label ?? 'Questo campo'} è obbligatorio.`,
  'channels.editor.validation.credential':
    "Inserisci un token o abilita l'autenticazione CLI GitHub locale.",
  'channels.editor.validation.duplicate':
    'Esiste già un canale con questo nome.',
  'channels.editor.validation.invalidName':
    'Scegli un nome di istanza diverso.',
  'channels.editor.validation.invalidGroupId':
    'Inserisci un ID gruppo diverso da __proto__, costruttore o prototipo.',
  'channels.editor.validation.invalidRepoId':
    'Inserisci ciascun repository come proprietario/repo.',
  'channels.editor.validation.invalidProjectPath':
    'Inserisci ciascun progetto come percorso, ad esempio gruppo/sottogruppo/progetto.',
  'channels.editor.validation.conflictingRepoAliases':
    'Questo canale elenca un repository due volte con impostazioni diverse, scritte in modo diverso (ad esempio Proprietario/repo e proprietario/repo). Rimuovi una delle voci da settings.json prima di salvare.',
  'channels.editor.validation.conflictingProjectAliases':
    'Questo canale elenca un progetto due volte con impostazioni diverse, scritte in modo diverso (ad esempio Gruppo/Progetto e gruppo/progetto). Rimuovi una delle voci da settings.json prima di salvare.',
  'channels.editor.validation.invalidGroupEntry': (v) =>
    `Questo canale memorizza una voce di gruppo che non è un oggetto: ${v?.repositories ?? ''}. Il daemon rifiuta ogni salvataggio mentre è lì e il modulo non ha una riga per esso. Correggi o rimuovi la voce in settings.json, quindi ricarica il canale.`,
  'channels.editor.validation.invalidOption':
    "Rimuovi i valori che non sono nell'elenco consentito.",
  'channels.editor.validation.requiresBoundDeliveryForWatchGate':
    'Abilita "Consegna a sessioni vincolate a PR" per richiedere un controllo attivo.',
  'channels.editor.validation.repoFilterRequired':
    'Elenca almeno un repository o imposta il filtro repository su Disattivato.',
  'channels.editor.validation.number': 'Inserisci un numero valido.',
  'channels.editor.validation.outOfRange': (v) => {
    const lower =
      v?.minInclusive !== void 0
        ? `almeno ${v.minInclusive}`
        : v?.min !== void 0
          ? `maggiore di ${v.min}`
          : void 0;
    if (lower !== void 0 && v?.max !== void 0) {
      return `Inserisci un numero ${lower} e al massimo ${v.max}.`;
    }
    if (v?.max !== void 0) return `Inserisci un numero al massimo ${v.max}.`;
    return `Inserisci un numero ${lower ?? 'maggiore di 0'}.`;
  },
  'channels.editor.validation.policy': 'Scegli una politica di accesso.',
  'channels.editor.saveError': 'Le modifiche non sono state salvate',
  'channels.editor.reloadLatest': 'Ricarica più recente',
  'channels.editor.cancel': 'Annulla',
  'channels.editor.save': 'Salva',
  'localControl.open': 'Accesso mobile',
  'localControl.expires': (v) =>
    `QR una tantum · Scade tra ${v?.seconds ?? ''}s · Si aggiorna automaticamente`,
  'localControl.expired': 'Il codice QR è scaduto. Ottenere un nuovo codice...',
  'localControl.retry': 'Riprova',
  'localControl.noNetwork':
    'Nessun indirizzo di rete locale disponibile. Apri Web Shell tramite un indirizzo raggiungibile dal tuo telefono.',
  'localControl.securePairing':
    "Esegui la scansione per concedere l'accesso fino al riavvio del daemon.",
  'localControl.insecurePairing':
    "Esegui la scansione per concedere l'accesso fino al riavvio del daemon. Il traffico non è crittografato; utilizzare una rete affidabile.",
  'localControl.securePairingDynamic':
    "Scansiona per concedere l'accesso a questo daemon. Il dispositivo che esegue la scansione rimane connesso fino al riavvio del daemon o alla chiusura della scheda del dispositivo.",
  'localControl.insecurePairingDynamic':
    "Scansiona per concedere l'accesso a questo daemon. Il dispositivo che esegue la scansione rimane connesso fino al riavvio del daemon o alla chiusura della scheda del dispositivo. Il traffico non è crittografato; utilizzare una rete affidabile.",
  'localControl.disabledHint':
    'Il controllo locale è disattivato. Attivalo in Impostazioni per associare un telefono sulla stessa rete.',
  'localControl.openSettings': 'Apri Impostazioni',
  'localControl.guide': 'HTTPS e configurazione della schermata iniziale',
  'welcome.changeModel': '(/model per cambiare)',
  'welcome.defaultModel': 'modello sconosciuto',
  'welcome.exitShellForSuggestion':
    'Esci dalla modalità shell per usare un suggerimento di attività.',
  'welcome.modeHint': 'Maiusc+Tab o /approval-mode',
  'welcome.placeholder':
    'Descrivi un’attività oppure usa @ per fare riferimento a un file',
  'welcome.prompt': 'Cosa vuoi fare?',
  'welcome.taskSuggestions': 'Suggerimenti per le attività',
  'welcome.explore': 'Esplora il progetto',
  'welcome.explorePrompt':
    'Spiega cosa fa questo progetto e indica i suoi file principali. Non modificare alcun file.',
  'welcome.run': 'Come avviare',
  'welcome.runPrompt':
    'Controlla la documentazione e la configurazione del progetto. Mostrami come avviarlo in locale senza eseguire comandi o modificare file.',
  'welcome.titlePrefix': 'Benvenuto in',
  'welcome.tipLabel': 'Suggerimenti:',
  'browserNotifications.label': 'Notifiche di attività',
  'browserNotifications.description':
    'Avvisa quando la chat corrente o una chat con visualizzazione divisa termina, fallisce, necessita di approvazione o attende la tua risposta mentre questa pagina è in background o sfocata. I turni completati mostrano estratti di prompt e risposte; i promemoria delle azioni mostrano il titolo della sessione e lo stato di attesa. Salvato solo per questo sito browser; la pagina deve rimanere aperta.',
  'browserNotifications.prompt': (v) => `Richiesta: ${v?.text ?? ''}`,
  'browserNotifications.reply': (v) => `Risposta: ${v?.text ?? ''}`,
  'browserNotifications.completed': 'Questo turno è stato completato.',
  'browserNotifications.failed':
    'Questa turno è fallita. Torna per visualizzare i dettagli.',
  'browserNotifications.ended':
    'Questo turno è terminato. Ritorna per controllare il risultato.',
  'browserNotifications.approval':
    'Questa sessione necessita della tua approvazione. Torna per rivedere la richiesta.',
  'browserNotifications.question':
    'Questa sessione attende la tua risposta. Torna per rispondere.',
  'browserNotifications.allow': 'Consenti notifiche',
  'browserNotifications.enable': 'Abilita notifiche',
  'browserNotifications.helpEnabled': 'Abilitato per questo sito.',
  'browserNotifications.helpWaiting':
    'Le notifiche non sono ancora autorizzate.',
  'browserNotifications.helpWhen':
    "Mentre questa pagina è in background o passi a un'altra scheda, ricevi promemoria quando la chat corrente necessita di approvazione, attende la tua risposta, termina o fallisce. Facendo clic su una notifica si ritorna alla chat senza approvare o rispondere.",
  'browserNotifications.helpSystem':
    'Se non vengono visualizzati promemoria, seguire i passaggi seguenti per controllare le notifiche di sistema.',
  'browserNotifications.helpMac':
    'Apri Impostazioni di sistema → Notifiche. Seleziona il tuo browser (per Chrome, controlla anche Google Chrome Helper (Avvisi) se elencato), abilita le notifiche e i banner/avvisi sul desktop. Controlla Focus e se le notifiche sono consentite durante la condivisione dello schermo.',
  'browserNotifications.helpWindows':
    'Apri Impostazioni → Sistema → Notifiche (Windows 10: Notifiche e azioni). Abilita le notifiche e il tuo browser, inclusi i banner di notifica. Disattiva Non disturbare/Assistente messa a fuoco o consenti al tuo browser di rispettare le sue regole.',
  'browserNotifications.enabled': 'Abilitato.',
  'browserNotifications.disabled': 'Disabilitato.',
  'browserNotifications.waiting': "In attesa dell'autorizzazione del browser.",
  'browserNotifications.denied':
    'Le notifiche sono bloccate. Consentiteli nelle impostazioni del sito del browser.',
  'browserNotifications.unavailable':
    'Le notifiche non sono disponibili in questo browser o contesto di pagina.',
  'browserNotifications.requesting': 'In attesa del tuo permesso...',
  'browserNotifications.error':
    'Impossibile abilitare o mostrare le notifiche. Controlla le impostazioni del browser e del sistema.',
  'browserNotifications.temporary':
    'Questa impostazione viene salvata solo per la pagina corrente.',
  'readAloud.play': 'Leggi ad alta voce',
  'readAloud.stop': 'Smetti di leggere',
  'readAloud.error.unsupported':
    'La lettura ad alta voce non è supportata in questo browser.',
  'readAloud.error.noLocalVoice':
    'Su questo dispositivo non è disponibile alcuna voce locale/offline. Installa una voce del sistema operativo o disattiva le voci solo locali nelle Impostazioni.',
  'readAloud.error.emptyText': 'Niente di leggibile in questo messaggio.',
  'readAloud.error.synthesisFailed':
    'Impossibile riprodurre la voce in questo momento.',
  'readAloud.settings.title': 'Leggi ad alta voce',
  'readAloud.settings.description':
    "Pronuncia ad alta voce le risposte dell'assistente utilizzando la sintesi vocale del browser o del sistema operativo.",
  'readAloud.settings.saved': 'Salvato solo per questo sito browser.',
  'readAloud.settings.localOnly': 'Solo voci locali/offline',
  'readAloud.settings.localOnlyHint':
    'Mantieni il testo su questo dispositivo utilizzando solo le voci del sistema locale.',
  'readAloud.settings.voice': 'Voce',
  'readAloud.settings.voiceAuto':
    'Auto (corrisponde alla lingua del messaggio)',
  'readAloud.settings.voiceRemoteTag': 'in linea',
  'readAloud.settings.rate': 'Velocità',
  'readAloud.settings.statusLocalCount': (v) =>
    `${v?.count ?? 0} voci locali disponibili.`,
  'readAloud.settings.statusLocalOne': '1 voce locale disponibile.',
  'readAloud.settings.statusNoLocal':
    'Nessuna voce locale rilevata su questo dispositivo.',
  'readAloud.settings.statusUnavailable':
    'La sintesi vocale non è disponibile in questo browser.',
  'readAloud.settings.temporary':
    'La preferenza si applica solo a questa sessione.',
  'mcpApp.generatedUi.reset': 'Riapri e ripristina',
  'mcpApp.generatedUi.reopen': 'Riapri la visualizzazione interattiva',
  'mcpApp.generatedUi.openElsewhere': 'Già aperto altrove.',
  'mcpApp.generatedUi.reopenNotice':
    "La riapertura inizia dal contenuto originale e dall'eventuale stato in cui la visualizzazione è stata salvata; le altre interazioni vengono scartate. Controlla prima la sessione originale: l'analisi già inviata non viene revocata né rinviata automaticamente.",
  'mcpApp.generatedUi.resetNotice':
    "Il ripristino cancella lo stato salvato da questa visualizzazione e inizia dal contenuto originale. Controlla prima la sessione originale: l'analisi già inviata non viene revocata né rinviata automaticamente.",
  'mcpApp.generatedUi.state.saving': 'Salvataggio…',
  'mcpApp.generatedUi.state.saved': 'Salvato in questa conversazione',
  'mcpApp.generatedUi.state.stale':
    'Non salvato: questa visualizzazione è cambiata altrove. Aggiorna la pagina per caricare lo stato più recente.',
  'mcpApp.generatedUi.state.too_large':
    'Non salvato: lo stato di visualizzazione è maggiore di 16 KiB.',
  'mcpApp.generatedUi.state.failed':
    'Non salvato: la sessione non ha potuto memorizzare lo stato di visualizzazione.',
  'mcpApp.generatedUi.state.unavailable':
    'Non è stato possibile caricare lo stato di visualizzazione salvato, quindi le modifiche non vengono salvate.',
  'mcpApp.generatedUi.effect.copied': 'Copiato negli appunti',
  'mcpApp.generatedUi.effect.copy-pending':
    'Il browser ha bloccato la copia. Utilizza Copia per riprovare.',
  'mcpApp.generatedUi.effect.downloaded': ({ name } = {}) =>
    `Download avviato: ${name}`,
  'mcpApp.generatedUi.effect.refused': 'Non copiato o scaricato.',
  'mcpApp.generatedUi.effect.copy': 'Copia',
  'mcpApp.generatedUi.unavailable':
    'Le visualizzazioni interattive sono disattivate per questa sessione, quindi viene mostrato solo il riepilogo.',
  'mcpApp.generatedUi.replaced':
    'Una versione più recente ha sostituito questa visualizzazione.',
  'mcpApp.generatedUi.goToNewer': 'Vai alla versione più recente',
  'mcpApp.generatedUi.title': 'Visualizzazione interattiva',
  'mcpApp.generatedUi.contextTag': ({ title } = {}) =>
    `Valori della vista interattiva: ${title}`,
  'mcpApp.generatedUi.loading': 'Caricamento della vista interattiva...',
  'mcpApp.loading': "Caricamento dell'app MCP…",
  'toolName.mcp__generated-ui__generated_ui_show':
    'Visualizzazione interattiva',
  'mcpApp.message.title': "Esamina il messaggio dell'app",
  'mcpApp.message.description':
    "Questo testo proviene da un'app MCP. L'invio avvia una richiesta ordinaria nella sessione sottostante; si applicano ancora le normali approvazioni degli strumenti.",
  'mcpApp.message.server': 'Server',
  'mcpApp.message.resource': 'Risorsa',
  'mcpApp.message.session': 'Sessione di destinazione',
  'mcpApp.message.receipt': 'Ricezione immediata',
  'mcpApp.message.send': 'Invia alla sessione',
  'mcpApp.message.stopWaiting': 'Smettila di aspettare la ricevuta',
  'mcpApp.message.busy':
    'La sessione è occupata. Attendi che termini, poi invia di nuovo il messaggio.',
  'mcpApp.message.reviewing':
    'Controlla il messaggio completo prima di inviarlo.',
  'mcpApp.message.preparing':
    'Preparazione del messaggio. Puoi ancora annullare.',
  'mcpApp.message.dispatched':
    "Invio. In attesa della seduta per confermare l'accettazione.",
  'mcpApp.message.accepted':
    "La sessione ha accolto questa richiesta. L'analisi potrebbe essere ancora in corso.",
  'mcpApp.message.cancelled': "Annullato prima dell'invio.",
  'mcpApp.message.expired':
    "Recensione scaduta prima dell'invio. Richiedi una nuova revisione dall'App.",
  'mcpApp.message.failed':
    'Il messaggio non è stato accettato. Il testo è conservato qui.',
  'mcpApp.message.unknown':
    "Non è stato possibile confermare l'accettazione. Controlla la sessione originale prima di inviarla nuovamente. Questa richiesta non verrà ritentata automaticamente.",
  'voice.error.noVoiceDetected':
    'Nessuna voce rilevata. Per favore, inizia a parlare',
  'voice.noSpeech': 'Nessun parlato rilevato.',
  'voice.stopDictation': 'Interrompi la dettatura',
  'voice.transcribing': 'Trascrizione…',
  'voice.starting': 'Avvio…',
  'voice.errorRetry': (v) =>
    `Errore vocale: fai clic per riprovare${v?.message ? `: ${v.message}` : ''}`,
  'voice.noSpeechRetry': 'Nessun parlato rilevato: fai clic per riprovare',
  'voice.startDictation': 'Avvia la dettatura vocale',
  'voice.error': 'Errore vocale',
  'voice.dismissFeedback': 'Ignora il messaggio vocale',
  'voice.error.noModel':
    'Nessun modello vocale configurato per questa area di lavoro.',
  'voice.error.transcription':
    'La trascrizione vocale non è riuscita. Per favore riprova.',
  'voice.error.tooManySessions':
    'Troppe sessioni vocali in corso; riprovare a breve.',
  'voice.error.microphoneBlocked':
    "Microfono bloccato. Fai clic sull'icona della fotocamera/lucchetto nella barra degli indirizzi per consentire il microfono per questo sito e abilita il browser in Impostazioni di sistema → Privacy → Microfono, quindi riprova.",
  'voice.error.noMicrophone':
    'Nessun microfono trovato. Collegane uno e riprova.',
  'voice.error.microphoneInUse':
    "Il microfono è utilizzato da un'altra app. Chiudilo e riprova.",
  'voice.error.unsupportedBrowser':
    "L'acquisizione dal microfono non è supportata in questo browser.",
  'voice.error.insecureContext':
    'Il microfono necessita di un contesto sicuro: apri Web Shell tramite localhost/127.0.0.1 o https.',
  'voice.error.sampleRate': (v) =>
    `La frequenza audio del browser ${v?.actual} Hz non è quella ${v?.required} Hz richiesta.`,
  'voice.error.startTimeout':
    "Timeout dell'acquisizione vocale durante l'avvio.",
  'voice.error.bufferLimit':
    "Limite del buffer di acquisizione vocale raggiunto durante l'avvio.",
  'voice.error.noResponse':
    'Nessuna risposta dal server. Verifica che il modello vocale sia in esecuzione.',
  'voice.error.capacityUnavailable':
    'La capacità vocale è temporaneamente non disponibile. Riprova a breve.',
  'voice.error.connectionClosed': (v) =>
    `Connessione vocale chiusa (codice=${v?.code}, motivo=${v?.reason}).`,
  'voice.error.transcriptionTimeout': 'Trascrizione scaduta.',
  'voice.error.finalize': 'Impossibile finalizzare la trascrizione vocale.',
  'voice.error.sessionTimeLimit':
    'La sessione vocale ha superato il limite di tempo.',
  'voice.error.recordingTooLong':
    'La registrazione è troppo lunga per la trascrizione (massimo ~5 minuti).',
  'voice.error.queueLimit':
    "L'audio vocale in coda ha superato il limite di memoria.",
  'voice.closeReason.none': 'nessun motivo fornito',
  'voice.closeReason.busy': 'servizio vocale occupato',
  'voice.closeReason.connectionLimit': 'limite di connessione raggiunto',
  'voice.closeReason.serverShutdown': 'spegnimento del server',
  'voice.closeReason.workspaceRemoved': 'area di lavoro rimossa',
  'voice.closeReason.trustChanged':
    "le impostazioni di attendibilità dell'area di lavoro sono state modificate",
  'voice.closeReason.runtimeChanged':
    "runtime dell'area di lavoro riconfigurato",
  'voice.closeReason.voiceError': 'la trascrizione vocale non è riuscita',
  'voice.closeReason.unknown': 'motivo sconosciuto',
  'live.feed.unsupported': 'Solo screenshot su richiesta',
  'live.feed.idle': 'Schermo pronto per la tua chiamata',
  'live.feed.starting': 'Collegamento dello schermo live…',
  'live.feed.streaming': 'Schermata live · chiedi cosa vedi',
  'live.feed.stopped': 'La schermata live è stata interrotta',
  'live.feed.error':
    "L'avanzamento dello schermo non è riuscito. Condividi di nuovo per riprovare.",
  'live.more': 'Di più',
  'live.captions': 'Didascalie',
  'live.feed.keepOpen':
    'Mantieni aperta questa pagina e chiama per la condivisione dello schermo in tempo reale.',
  'live.title': 'Voce dal vivo',
  'live.open': 'Apri Voce dal vivo',
  'live.manage': 'Gestisci la voce dal vivo attiva',
  'live.readyDescription':
    'Qwen Live Host e tutte le autorizzazioni richieste sono pronti.',
  'live.setupDescription':
    'Installa Qwen Live Host e completa tutte le autorizzazioni prima che Live Voice possa iniziare.',
  'live.noFallback':
    'Questo daemon supporta solo Live Voice tramite Qwen Live Host; non ritorna mai a una modalità ridotta senza Appshot.',
  'live.shortcutHint': (v) => `Scorciatoia globale: ${v?.shortcut ?? ''}`,
  'live.browser.connect': 'Parla in questo browser',
  'live.browser.connecting': 'Collegamento del microfono...',
  'live.browser.requirement.host': 'Questa scheda del browser',
  'live.browser.level': 'Livello del microfono',
  'live.browser.levelMuted': 'Microfono disattivato',
  'live.browser.levelDropping':
    "Il microfono è attivo, ma l'audio non raggiunge il daemon",
  'live.browser.requirement.runtime': 'Durata in tempo reale',
  'live.browser.takeOver': 'Prendi il controllo in questa scheda',
  'live.browser.disconnect': 'Rilascia il microfono',
  'live.browser.setupDescription':
    'Utilizza questa scheda del browser come microfono e altoparlante per Live Voice.',
  'live.browser.readyDescription':
    "Questa scheda è il microfono e l'altoparlante per Live Voice.",
  'live.browser.otherTabDescription':
    "Un'altra scheda Web Shell è il microfono e l'altoparlante per Live Voice.",
  'live.browser.headphonesHint':
    'Le cuffie danno il risultato migliore: tengono la risposta fuori dal microfono.',
  'live.browser.startScreenShare': 'Condividi schermo',
  'live.browser.stopScreenShare': 'Interrompi la condivisione dello schermo',
  'live.browser.sharing': 'Schermo condiviso',
  'live.browser.sharingNamed': (v) => `${v?.target ?? 'Schermo'}`,
  'live.browser.screenRequested':
    'Qwen ha chiesto di vedere il tuo schermo. Condividine uno per farlo apparire.',
  'live.browser.lookedAtScreen': 'Qwen ha guardato il tuo schermo.',
  'live.browser.closed.occupied':
    'Un altro endpoint Live Voice è già connesso.',
  'live.browser.closed.supersededNative':
    'Qwen Live Host ha rilevato Live Voice da questa scheda.',
  'live.browser.closed.supersededTab':
    "Un'altra scheda Web Shell ha preso il posto di Live Voice.",
  'live.browser.closed.refused':
    "Live Voice è disattivato oppure quest'area di lavoro non è attendibile.",
  'live.browser.closed.microphone':
    'Non è stato possibile aprire il microfono.',
  'live.browser.closed.lost': 'La connessione Live Voice è stata persa.',
  'settings.liveShortcut.capture': 'Premi la scorciatoia',
  'settings.liveShortcut.clear': 'Cancella',
  'settings.liveShortcut.off': 'Disattivato',
  'settings.liveSetup.title': 'Qwen Dal vivo',
  'settings.liveSetup.experimental': 'Sperimentale',
  'settings.liveSetup.description':
    'Parla con Qwen ovunque su questo Mac con voce in tempo reale, Appshot e trasferimento delle attività.',
  'settings.liveSetup.browserDescription':
    'Parla con Qwen con la voce in tempo reale e il trasferimento delle attività, utilizzando questo browser come microfono e altoparlante.',
  'settings.liveSetup.enable': 'Abilita Qwen Live',
  'settings.liveSetup.apiKey': 'Chiave API DashScope Realtime',
  'settings.liveSetup.apiKeyPlaceholder': 'Inserisci una chiave API DashScope',
  'settings.liveSetup.apiKeyReplace':
    'Immettere una nuova chiave per sostituirla',
  'settings.liveSetup.keyFromModel':
    'Il modello selezionato utilizza la chiave API dalla configurazione del provider del modello.',
  'settings.liveSetup.keyFromEnv': (v) =>
    `Leggi dalla variabile di ambiente ${v?.env ?? ''} del modello selezionato.`,
  'settings.liveSetup.keyFromEnvMissing': (v) =>
    `Il modello selezionato legge la propria chiave da ${v?.env ?? ''}, che non è impostato nell'ambiente del daemon.`,
  'settings.liveSetup.model': 'Modello in tempo reale',
  'settings.liveSetup.modelHint':
    'Scegli "Altro ID modello..." per utilizzare qualsiasi modello Realtime.',
  'settings.liveSetup.modelCustom': 'Altro modello ID...',
  'settings.liveSetup.endpoint': 'Endpoint in tempo reale',
  'settings.liveSetup.endpointUnchanged':
    "Invariato: mantieni l'endpoint salvato",
  'settings.liveSetup.endpointHint':
    "L'URL di base compatibile con OpenAI della regione della tua chiave o del dominio dedicato. Svuotare il campo per utilizzare l'impostazione predefinita (Pechino).",
  'settings.liveSetup.endpointFromRoute':
    "Segue l'URL di base della route modelProviders del modello selezionato.",
  'settings.liveSetup.voice': 'Voce',
  'settings.liveSetup.voiceHint':
    'Un nome vocale del modello selezionato. Viene verificato con il provider quando Live Voice è attivo.',
  'settings.liveSetup.appliesNextCall': 'Vale per la prossima chiamata.',
  'settings.liveSetup.configured': 'Configurato',
  'settings.liveSetup.notConfigured': 'Obbligatorio',
  'settings.liveSetup.save': 'Salva',
  'settings.liveSetup.removeKey': 'Rimuovere la chiave',
  'settings.liveSetup.shortcut': 'Scorciatoia globale',
  'settings.liveSetup.host': 'Qwen Ospite dal vivo',
  'settings.liveSetup.openHost': 'Apri Host',
  'settings.liveSetup.retry': 'Riprova',
  'settings.liveSetup.permission.microphone': 'Microfono',
  'settings.liveSetup.permission.accessibility': 'Accessibilità',
  'settings.liveSetup.permission.screenRecording':
    'Registrazione dello schermo',
  'settings.liveSetup.permissionHint':
    'Completa tutte le richieste di autorizzazione in sospeso in Qwen Live Host. Live rimane non disponibile finché tutte le autorizzazioni non sono pronte.',
  'settings.liveSetup.requirement.ready': 'Pronto',
  'settings.liveSetup.requirement.missing': 'Mancante',
  'settings.liveSetup.requirement.denied': 'Non consentito',
  'settings.liveSetup.requirement.unavailable': 'Non disponibile',
  'settings.liveSetup.requirement.checking': 'Controllo',
  'settings.liveSetup.install.missing': 'In attesa di installazione',
  'settings.liveSetup.install.checking': "Controllo dell'installazione…",
  'settings.liveSetup.install.downloading': "Download dell'host firmato…",
  'settings.liveSetup.install.verifying':
    'Verifica della firma e del checksum…',
  'settings.liveSetup.install.installing': 'Installazione…',
  'settings.liveSetup.install.launching': "Apertura dell'host…",
  'settings.liveSetup.install.installed': 'Installato',
  'settings.liveSetup.install.error': "L'installazione richiede attenzione",
  'settings.liveSetup.confirmTitle': 'Abilitare Qwen Live sperimentale?',
  'settings.liveSetup.confirmDescription':
    "Qwen Code scaricherà, verificherà, installerà e aprirà l'app Qwen Live Host firmata. macOS ti chiederà quindi di concedere l'accesso al microfono, all'accessibilità e alla registrazione dello schermo.",
  'settings.liveSetup.conflict':
    'Le impostazioni sono cambiate altrove mentre stavi modificando. La tua bozza non è stata salvata. Carica le impostazioni più recenti e rivedi le modifiche prima di salvare.',
  'settings.liveSetup.reloadSettings':
    'Elimina la bozza e carica le impostazioni più recenti',
  'settings.liveSetup.keyRemovalPending':
    'La chiave verrà rimossa al salvataggio',
  'settings.liveSetup.undoRemoveKey': 'Annulla la rimozione',
  'settings.liveSetup.cancel': 'Annulla',
  'settings.liveSetup.confirm': 'Abilita e installa',
  'live.refresh': 'Aggiorna stato',
  'live.startOrResume': 'Inizia o riprendi',
  'live.newConversation': 'Nuova conversazione',
  'live.stop': 'Interrompi la diretta',
  'live.muteInput': 'Microfono muto',
  'live.unmuteInput': 'Attiva il microfono',
  'live.muteOutput': 'Altoparlante muto',
  'live.unmuteOutput': "Riattiva l'altoparlante",
  'live.state.unavailable': 'Chat vocale non disponibile',
  'live.state.idle': 'Pronto per la chat vocale',
  'live.state.starting': 'Preparazione della chat vocale…',
  'live.state.listening': 'Ascolto',
  'live.state.thinking': 'Ragionamento',
  'live.state.speaking': 'A proposito di',
  'live.state.stopping': 'Arresto…',
  'live.state.error': 'La chat vocale è stata interrotta',
  'live.requirement.host': 'Qwen Ospite dal vivo',
  'live.requirement.microphone': 'Microfono',
  'live.requirement.accessibility': 'Accessibilità',
  'live.requirement.screenRecording': 'Registrazione dello schermo',
  'live.requirement.audioInput': 'Ingresso audio',
  'live.requirement.audioOutput': 'Uscita audio',
  'live.requirement.globalShortcut': 'Scorciatoia globale',
  'live.requirement.appshot': 'Appshot',
  'live.requirement.provider': 'Provider in tempo reale',
  'live.requirementState.ready': 'Pronto',
  'live.requirementState.missing': 'Mancante',
  'live.requirementState.denied': 'Non consentito',
  'live.requirementState.unavailable': 'Non disponibile',
  'live.requirementState.checking': 'Controllo',
  'agents.description':
    'Gestisci le definizioni degli agenti riutilizzabili per attività, team di agenti e collaborazione con @menzioni in chat.',
  'collab.elapsed.seconds': (v) => `${v?.count ?? 0}s`,
  'collab.elapsed.minutes': (v) => `${v?.minutes ?? 0}m ${v?.seconds ?? 0}s`,
  'collab.run.queued': (v) =>
    `${v?.agent} viene messo in coda e si avvia quando è libero`,
  'collab.run.queuedBehind': (v) => `${v?.agent} è in coda, ${v?.count} avanti`,
  'collab.run.stopping': (v) => `Arresto di ${v?.agent}…`,
  'collab.run.stalled': (v) =>
    `${v?.agent} non ha mostrato progressi per ${v?.elapsed}. Potrebbe essere bloccato.`,
  'collab.run.stop': 'Interrompi',
  'collab.remote.openSession': 'Sessione aperta',
  'collab.remote.recentMessages': "Messaggi recenti dall'host dell'agente",
  'collab.remote.unavailable':
    'La sessione remota non è disponibile su questa connessione.',
  'collab.remote.empty': 'Nessun messaggio ancora.',
  'collab.run.retry': 'Riprova',
  'collab.run.retrying': 'Nuovo tentativo…',
  'collab.run.dismiss': 'Chiudi',
  'collab.run.pendingRecord':
    'Questa risposta apparirà nella chat al termine della risposta corrente.',
  'collab.session.working': (v) => `${v?.agent} sta funzionando...`,
  'collab.session.thinking': (v) => `${v?.agent} sta pensando...`,
  'collab.session.awaitingApproval': (v) =>
    `${v?.agent} è in attesa della tua approvazione`,
  'collab.session.offline': (v) => `Il runtime di ${v?.agent} è offline`,
  'collab.session.cancelled': (v) => `${v?.agent} è stato arrestato`,
  'collab.session.stopAll': 'Arrestare tutti gli agenti',
  'collab.squad.new': 'Nuova squadra',
  'collab.squad.empty': 'Nessuna squadra ancora.',
  'collab.squad.name': 'Nome',
  'collab.squad.nameHint': 'Chiamato come @nome nelle chat',
  'collab.squad.calledAs': (v) => `Chiamato come @${v?.name} nelle chat`,
  'collab.squad.description': 'Descrizione (facoltativa)',
  'collab.squad.instructions': 'Istruzioni per il leader (facoltativo)',
  'collab.squad.leader': 'Leader',
  'collab.squad.leads': 'conduce',
  'collab.squad.leaderPick': 'Scegli un leader',
  'collab.squad.members': 'Membri',
  'collab.squad.role': 'Ruolo (facoltativo)',
  'collab.squad.save': 'Salva squadra',
  'collab.squad.edit': 'Modifica',
  'collab.squad.retire': 'Andare in pensione',
  'collab.squad.retireConfirm': (v) =>
    `Ritirare la squadra "${v?.name}"? Mantiene la sua storia e non richiede nuovi lavori.`,
  'collab.squad.retired': 'Pensionato',
  'collab.squad.needsLeader': 'Ha bisogno di un nuovo leader',
  'collab.squad.leaderPaused': 'Il leader è in pausa',
  'collab.squad.summary': (v) => `Leader ${v?.leader} · Membro/i ${v?.count}`,
  'collab.squad.engagement': (v) => `Squadra ${v?.squad}`,
  'collab.squad.memberWorking': 'lavorando',
  'collab.squad.memberReplied': 'rispose',
  'collab.squad.leaderDeciding': 'decidere',
  'collab.mention.squad': 'Squadra',
  'collab.mention.noSession':
    'Impossibile avviare una sessione per questo messaggio. Riprova.',
  'collab.runtime.addTitle': 'Aggiungi un tempo di esecuzione',
  'collab.runtime.addDescription':
    'Consenti a un altro computer di eseguire gli agenti Qwen Code per questa area di lavoro.',
  'collab.runtime.replaceTitle': (v) => `Sostituisci ${v?.name}`,
  'collab.runtime.replaceDescription': (v) =>
    `Sostituisci ${v?.name} con un nuovo host utilizzando un comando di unione una tantum.`,
  'collab.runtime.replaceEffects':
    "Dopo la registrazione del nuovo host, le vecchie credenziali vengono revocate e i collegamenti dell'agente vengono spostati sul nuovo host. L'esecuzione o l'annullamento delle attività sul vecchio host non riescono; i risultati già in fase di finalizzazione vengono conservati.",
  'collab.runtime.replaceRecovery': (v) =>
    `Ripresa della sostituzione di ${v?.name} (${v?.id}). La scadenza del collegamento non annulla la sostituzione in sospeso né annulla i collegamenti migrati. Se il comando scade, crea qui un nuovo comando ed eseguilo sulla macchina sostitutiva.`,
  'collab.runtime.refreshReplacement': 'Aggiorna comando di sostituzione',
  'collab.runtime.methodCommand': 'Esegui un comando lì',
  'collab.runtime.methodExisting': 'Ho il suo indirizzo e il suo token',
  'collab.runtime.address':
    "L'indirizzo di questo computer, come lo vede l'altro computer",
  'collab.runtime.addressHint':
    "L'altro computer si connette a questo indirizzo, quindi deve essere raggiungibile solo da lì.",
  'collab.runtime.loopbackHint':
    "localhost funziona solo su questo computer. Utilizza il suo indirizzo di rete (ad esempio http://192.168.1.8:4170) in modo che l'altro computer possa raggiungerlo.",
  'collab.runtime.generate': 'Crea comando di unione',
  'collab.runtime.runThis':
    "Sull'altro computer, eseguilo nella cartella del progetto:",
  'collab.runtime.noQwen':
    'Qwen Code non è installato lì? Funziona anche questo:',
  'collab.runtime.copy': 'Copia',
  'collab.runtime.copied': 'Copiato',
  'collab.runtime.expires': (v) =>
    `Il collegamento funziona una volta e scade tra ${v?.minutes ?? 0} min.`,
  'collab.runtime.httpHint':
    'Utilizza il semplice HTTP, quindi utilizzalo solo su una rete di cui ti fidi.',
  'collab.runtime.waiting': 'In attesa che si connetta...',
  'collab.runtime.waitingFor': (v) =>
    `${v?.seconds ?? 0} finora. Questo si aggiorna da solo quando si connette.`,
  'collab.runtime.closeKeepLink':
    'Chiudi (il collegamento continua a funzionare)',
  'collab.runtime.connected': (v) => `${v?.name} è connesso`,
  'collab.runtime.replaced': (v) =>
    `${v?.oldName} è stato sostituito da ${v?.name}`,
  'collab.runtime.replaceCompleted':
    "Le vecchie credenziali sono state revocate e i collegamenti dell'agente sono stati migrati. Le vecchie esecuzioni attive furono sistemate; i risultati già in fase di finalizzazione sono stati conservati.",
  'collab.runtime.offers': (v) => `Offerte ${v?.programs}`,
  'collab.runtime.done': 'Fatto',
  'collab.runtime.createAgentOn': (v) => `Crea un agente su ${v?.name}`,
  'collab.runtime.remoteUrl': 'Il suo indirizzo Qwen Code',
  'collab.runtime.remoteToken': 'Il suo token di accesso',
  'collab.runtime.remoteCwd': 'Cartella del progetto su quel computer',
  'collab.runtime.program': 'Programma',
  'collab.runtime.allowHttp':
    'Consenti HTTP semplice (solo reti attendibili; token e attività non sono crittografati)',
  'collab.runtime.connect': 'Connetti',
  'collab.share.title': (v) => `Condividi ${v?.name}`,
  'collab.share.description':
    "Chiunque abbia il token può inviare il lavoro a questo agente tramite A2A. Funziona ovunque sia attualmente assegnato, nell'area di lavoro di quel runtime, con le istruzioni e gli strumenti correnti. Le modifiche successive, incluso lo spostamento tra questo computer e un runtime unito, si applicano alle condivisioni già emesse.",
  'collab.share.copy': 'Copia',
  'collab.share.copied': 'Copiato',
  'collab.share.done': 'Fatto',
  'collab.share.create': 'Crea collegamento',
  'collab.share.endpoint': 'Punto finale A2A',
  'collab.share.token': 'Gettone',
  'collab.share.try': 'Provalo',
  'collab.share.once':
    'Il token viene mostrato solo ora; revocarlo qui in qualsiasi momento.',
  'collab.share.onceUntil': (v) =>
    `Il token viene mostrato solo ora. Scade il ${v?.date}; revocarlo qui in qualsiasi momento.`,
  'collab.share.loopback':
    'Questo indirizzo funziona solo su questo computer. Apri Web Shell tramite un indirizzo raggiungibile dal chiamante, quindi crea la condivisione.',
  'collab.share.active': (v) => `Azioni attive (${v?.count ?? 0})`,
  'collab.share.until': (v) => `fino a ${v?.date}`,
  'collab.share.revoke': 'Revocare',
  'collab.agent.share': 'Condividere',
  'collab.tabs.agents': 'Agenti',
  'collab.tabs.squads': 'Squadre',
  'collab.tabs.runtime': 'Tempi di esecuzione',
  'collab.tabs.agentsHint':
    'Gli agenti sono compagni di squadra che crei. Ciascuno viene eseguito in runtime con un programma. @ un agente in qualsiasi conversazione per portarlo dentro; può coinvolgerne altri.',
  'collab.tabs.runtimeHint':
    'I runtime sono i computer su cui vengono eseguiti gli agenti: questo e tutti quelli collegati tramite un collegamento.',
  'collab.tabs.squadsHint':
    'Una squadra è un leader e gli agenti a cui affida lavorano. @ la squadra in qualsiasi chat e il leader divide il lavoro e riferisce.',
  'collab.agent.new': 'Nuovo agente',
  'collab.agent.roles': 'Modelli di ruolo',
  'collab.agent.mentionIt': 'Menzione in chat',
  'collab.agent.more': (v) => `Più azioni per ${v?.name}`,
  'collab.agent.configure': 'Configura',
  'collab.agent.pause': 'Pausa',
  'collab.agent.resume': 'Riprendi',
  'collab.agent.retire': 'Andare in pensione',
  'collab.agent.retireConfirm': (v) =>
    `Ritirare ${v?.name}? Non ci vuole più lavoro. I suoi messaggi rimangono e il suo nome rimane riservato in modo che nessun altro possa postare con il suo nome.`,
  'collab.agent.joins': (v) => `Si unisce al team per ${v?.project}.`,
  'collab.agent.nameHelp':
    'Mostrato nelle conversazioni. Menzionalo con @nome per inserirlo.',
  'collab.agent.role': 'Partire da un ruolo',
  'collab.agent.roleNone': 'Nessun ruolo',
  'collab.agent.roleHint':
    'Un ruolo da .qwen/agents fornisce istruzioni e strumenti di base; ciò che scrivi qui sotto si aggiunge ad esso.',
  'collab.agent.instructions': 'Istruzioni di lavoro (facoltative)',
  'collab.agent.instructionsHint':
    'Di cosa è responsabile e come dovrebbe restituire i risultati.',
  'collab.agent.description':
    'Quando dovrebbero inserirlo gli altri agenti? (opzionale)',
  'collab.agent.concurrency': 'Conversazioni in una volta',
  'collab.agent.concurrencyInvalid':
    'Le conversazioni contemporaneamente devono essere comprese tra 1 e 8.',
  'collab.agent.runsOn': 'Continua a funzionare',
  'collab.agent.thisComputer': 'Questo computer',
  'collab.agent.cwdUnknown': 'Cartella non ancora segnalata',
  'collab.agent.hostPersona':
    'Gli agenti remoti utilizzano il modello di runtime e le istruzioni qui. Le sostituzioni di ruoli e modelli locali non sono disponibili.',
  'collab.agent.runsOnHint':
    'Un runtime unito funziona nella propria cartella, mostrata sotto il suo nome. I file qui non vengono copiati.',
  'collab.agent.programLocal': 'Viene eseguito solo su un runtime unito',
  'collab.agent.programMissing': 'Non trovato in questo runtime',
  'collab.error.dispatchAfterSave': (v) =>
    `La modifica è stata salvata, ma l'elaborazione in background non è riuscita: ${v?.error}`,
  'collab.agent.afterCreate':
    'Inizia a funzionare quando lo menzioni in una conversazione.',
  'collab.noWorkspace': "Aprire un'area di lavoro per lavorare con gli agenti.",
  'collab.agent.empty':
    'Nessun agente ancora. Creane uno, quindi @ in qualsiasi conversazione.',
  'collab.runtime.localNote':
    "Questo computer. I suoi agenti vengono eseguiti in quest'area di lavoro con Qwen Code.",
  'collab.runtime.remoteNote':
    "Un altro computer aggiunto a quest'area di lavoro. Gli agenti ad esso assegnati corrono lì.",
  'collab.runtime.programs': 'Programmi',
  'collab.runtime.empty': 'Nessuna autonomia ancora.',
  'collab.runtime.emptyHint':
    'Aggiungi un runtime per consentire a un altro computer di eseguire gli agenti, quindi crea un agente su di esso.',
  'collab.runtime.badAddress':
    'Inserisci un indirizzo come http://192.168.1.8:4170.',
  'collab.run.failed': (v) => `${v?.agent} si è interrotto con un errore`,
  'collab.run.steps': (v) => `Passaggi di ${v?.agent}`,
  'collab.mention.provider': 'Agenti',
  'collab.mention.newAgent': 'Nuovo agente…',
  'collab.mention.noAttachments':
    'Non è ancora possibile inviare allegati a un agente. Invia un messaggio per iniziare.',
  'collab.agentStatus.idle': 'Inattivo',
  'collab.agentStatus.working': 'In esecuzione',
  'collab.agentStatus.offline': 'Esercizio offline',
  'collab.agentStatus.error': 'Ha bisogno di attenzione',
  'collab.agentStatus.paused': 'In pausa',
  'collab.agentStatus.retired': 'Pensionato',
  'collab.sharedThreads': 'Collaborazione tra agenti',
  'collab.approval.title': (v) => `${v?.agent} desidera eseguire uno strumento`,
  'collab.agent.waiting': (v) => `${v?.count} in attesa`,
  'collab.form.cancel': 'Annulla',
  'collab.config.description': 'Ruolo',
  'collab.config.descriptionHint':
    'Ad esempio: rivedere il codice e segnalare i problemi al lead',
  'collab.config.instructions': 'Istruzioni',
  'collab.config.instructionsHint':
    "Come lavorare e cosa consegnare. Le istruzioni non possono ampliare l'accesso allo strumento.",
  'collab.config.agentType': 'Modello di ruolo',
  'collab.config.workspaceDefault':
    "Impostazione predefinita dell'area di lavoro",
  'collab.config.model': 'Modello',
  'collab.config.maxRuns': 'Conversazioni in una volta',
  'collab.config.note':
    'Lascia un campo vuoto per utilizzare il valore predefinito del modello di ruolo.',
  'collab.config.save': 'Salva',
  'collab.agentStatus.online': 'In linea',
  'collab.config.runtimes': 'Continua a funzionare',
  'collab.config.runtimesHint':
    'Senza alcuna macchina selezionata, questo computer lo esegue.',
  'collab.runtime.folder': 'Cartella di lavoro',
  'collab.runtime.agents': 'Agenti',
  'collab.runtime.running': 'In esecuzione',
  'collab.runtime.queued': 'In coda',
  'collab.runtime.technical': 'Dettagli tecnici',
  'collab.runtime.id': (v) => `ID di esecuzione: ${v?.id}`,
  'collab.runtime.sessions': (v) => `Sessioni: ${v?.count}`,
  'collab.runtime.lastSeen': (v) => `Ultimo battito cardiaco: ${v?.time}`,
  'collab.runtime.replace': 'Sostituisci host',
  'collab.runtime.remove': 'Rimuovi',
  'collab.runtime.removeConfirm': (v) =>
    `Rimuovere "${v?.name}"? Gli agenti assegnati solo a esso verranno spostati su questo computer e le sue esecuzioni attive verranno interrotte.`,
  'collab.runtime.methodJoin': 'Unisciti a un coordinatore',
  'collab.runtime.joinDescription':
    'Rendi questo computer un runtime di un altro Qwen Code: incolla il collegamento di partecipazione e il token mostrati lì in Runtime › Aggiungi runtime.',
  'collab.runtime.joinLink': 'Collegamento di partecipazione',
  'collab.runtime.joinToken': 'Iscriviti al token',
  'collab.runtime.joinBadLink':
    'Questo non è un collegamento di partecipazione. Sembra https://host:4170/join/<area di lavoro>.',
  'collab.runtime.joinConnected': (v) =>
    `Questo computer si è unito a ${v?.server} come runtime.`,
  'collab.runtime.notSavedHere': (v) =>
    `Questo computer si è connesso, ma non è riuscito a salvare la connessione, quindi non si ricollegherà dopo un riavvio o un ricaricamento dell'area di lavoro${v?.error ? `: ${v.error}` : ''}.${v?.recorded === 'true' ? ' Esegui nuovamente lo stesso comando di unione per salvarlo.' : ''}`,
  'collab.runtime.notSavedThere': (v) =>
    `Il computer si è connesso, ma non è riuscito a salvare la connessione, quindi non si ricollegherà dopo un riavvio o un ricaricamento dell'area di lavoro${v?.error ? `: ${v.error}` : '.'}`,
  'collab.runtime.joinTimedOut': (v) =>
    `Nessuna risposta dal daemon${v?.error ? ` (${v.error})` : ''} di questo computer. Potrebbe ancora aderire: controlla il coordinatore. Se non si è unito, riprova lo stesso join: se il daemon ha registrato il token di questo join, continua con esso; un token che rifiuta ne ha bisogno di uno nuovo.`,
  'collab.runtime.joinFailed': (v) =>
    `Join di questo computer: ${v?.error ?? ''}`,
  'collab.runtime.connectingHint':
    'Connessione di un runtime… Le azioni che lasciano questa pagina attendono il suo completamento.',
  'collab.runtime.joinNeedsHttp':
    'Questo collegamento di partecipazione utilizza il semplice HTTP. Seleziona "Consenti HTTP semplice" se questa rete è attendibile o utilizza un collegamento HTTPS.',
  'collab.runtime.joinCli': 'O da un terminale su questo computer:',
  'settings.label.general.outputLanguage': 'Lingua: risposte del modello',
  'settings.description.general.outputLanguage':
    "Lingua in cui risponde il modello. Lascia vuoto per seguire la lingua di input (automatica). Le modifiche riscrivono l'output-lingual.md della sessione e si applicano alla sessione in esecuzione.",
  'settings.placeholder.general.outputLanguage': "automatico (segui l'input)",
  'settings.option.general.outputLanguage.useCustom': (v) =>
    `Usa "${v?.value ?? ''}"`,
  'settings.label.experimental.generatedUi': 'Interfaccia utente generata',
  'settings.description.experimental.generatedUi':
    "Mostra visualizzazioni interattive dall'interfaccia utente generata in bundle nelle sessioni locali supportate, come Web Shell. Abilitato per impostazione predefinita. La disattivazione si applica alle sessioni in esecuzione contemporaneamente; per attivarlo è necessario ricreare una sessione iniziata con esso spento.",
  'settings.description.general.showSessionRecap':
    'Mostra automaticamente un riepilogo espandibile di due righe "da dove eri rimasto" sopra il compositore dopo essere tornato da un periodo lontano. Disattivato per impostazione predefinita. Utilizzare /recap per attivare manualmente indipendentemente da questa impostazione.',
  'settings.models.editWindow': 'Limite della finestra del provider',
  'settings.modelPreferences.contextWindow': 'Finestra di contesto',
  'settings.modelPreferences.tokens': 'token',
  'settings.modelPreferences.invalidWindow': (v) =>
    `Inserisci un numero intero da 1 a ${v?.tokens ?? ''}.`,
  'settings.modelPreferences.alwaysOn': 'Sempre attivo',
  'settings.modelPreferences.providerDefault': 'Predefinito del modello',
  'settings.modelPreferences.inherit': 'Reimposta su ereditato',
  'settings.modelPreferences.source.system': 'Politica',
  'settings.modelPreferences.source.user': 'Utente',
  'settings.modelPreferences.source.workspace': 'Area di lavoro',
  'settings.modelPreferences.appliesNextTurn':
    'Queste modifiche si applicano dal turno successivo in ogni attività che segue le impostazioni predefinite, comprese le attività esistenti.',
  'settings.modelPreferences.saveFailed':
    'Impossibile salvare le preferenze del modello',
  'settings.modelPreferences.retry': 'Riprova',
  'settings.modelPreferences.catalogChanged':
    'Il catalogo dei modelli è cambiato. Ricarica i modelli per rivedere le tue modifiche.',
  'settings.modelPreferences.reload': 'Ricarica i modelli',
  'settings.models.windowHint':
    "Lasciare vuoto per dedurre il limite dall'ID del modello. Le sessioni esistenti necessitano di un riavvio per utilizzare il nuovo limite.",
  'settings.models.windowSaved':
    'Salvato. Riavvia le sessioni esistenti per applicare.',
  'settings.models.saved': 'Salvato',
  'model.setCompaction': 'Imposta il modello di compattazione',
  'settings.label.advisorModel': 'Modello del consulente',
  'settings.label.compactionModel': 'Modello di compattazione',
  'settings.label.imageModel': 'Modello di immagine',
  'settings.label.voiceModel': 'Modello vocale',
  'settings.description.advisorModel':
    "Modello utilizzato per rivedere l'avanzamento della conversazione recente. Lascia vuoto per utilizzare il modello principale.",
  'settings.description.compactionModel':
    'Modello utilizzato per la compattazione delle conversazioni. Lascia vuoto per utilizzare il modello principale (consigliato per la condivisione rapida della cache).',
  'settings.description.imageModel':
    "Modello utilizzato per la generazione di immagini. Aggiungi un modello personalizzato con lo scopo di generazione dell'immagine, quindi selezionalo qui.",
  'settings.description.voiceModel':
    'Modello utilizzato per la trascrizione vocale. Aggiungi un modello personalizzato con scopo di trascrizione vocale, quindi selezionalo qui.',
  'settings.category.Review': 'Revisione',
  'settings.category.Archived': 'Conversazioni archiviate',
  'settings.category.Desktop': 'Desktop',
  'desktopConversations.title': 'Cartella conversazioni',
  'desktopConversations.description':
    "Dove le conversazioni autonome conservano i propri file di lavoro. Scegli una cartella locale esterna a iCloud per mantenere questi file fuori dall'archivio iCloud. Se non viene scelta alcuna cartella, si applica l'impostazione predefinita del daemon.",
  'desktopConversations.warning':
    'La modifica della cartella riavvia Qwen Code. Le conversazioni esistenti rimangono nella vecchia cartella (nulla viene spostato o eliminato) e solo le nuove conversazioni utilizzano la nuova cartella.',
  'desktopConversations.daemonDefault': 'Impostazione predefinita del daemon',
  'desktopConversations.default': 'Predefinito',
  'desktopConversations.choose': 'Scegli la cartella...',
  'desktopConversations.reset': 'Utilizza predefinito',
  'desktopConversations.loading': 'Caricamento…',
  'desktopConversations.loadFailed':
    "Impossibile leggere l'impostazione della cartella Conversazioni.",
  'desktopConversations.restarting':
    'Salvato. Qwen Code si riavvia con la nuova cartella.',
  'desktopConversations.changeFailed': 'Impossibile modificare la cartella',
  'settings.title': 'Impostazioni',
  'settings.loading': 'Caricamento impostazioni...',
  'settings.empty': 'Nessuna impostazione disponibile.',
  'settings.footer':
    '↑↓ Naviga Inserisci Cambia scheda Ambito r Ricarica ESC Chiudi',
  'settings.footer.edit': 'Inserisci Salva ESC Annulla',
  'settings.footer.theme': '↑↓ Naviga Invio Seleziona ESC Indietro',
  'settings.scope.user': 'Utente',
  'settings.scope.workspace': 'Area di lavoro',
  'settings.scope.browser': 'Questo navigatore',
  'settings.scope.daemon': 'Daemon',
  'settings.scope.desktop': 'Desktop',
  'settings.scope.workspaceFileHint':
    'Salvato in questo area di lavoro (.qwen/settings.json).',
  'settings.scope.userFileHint':
    'Salvato globalmente per tutte le aree di lavoro (~/.qwen/settings.json).',
  'settings.scope.noWorkspaceSettingsInCategory':
    "Le impostazioni di questa categoria sono configurabili solo nell'ambito Utente.",
  'settings.scope.noSettingsInCategory':
    'Nessuna impostazione configurabile in questa categoria.',
  'settings.scope.switchToUser': 'Passa alle Impostazioni utente',
  'settings.search.placeholder': 'Cerca nelle impostazioni',
  'settings.search.ariaLabel': 'Cerca nelle impostazioni',
  'settings.search.clear': 'Cancella ricerca',
  'settings.search.clearFilters': 'Cancella filtri',
  'settings.search.resultsCount': (v) =>
    itPlural(
      v?.count,
      'impostazione corrispondente',
      'impostazioni corrispondenti',
    ),
  'settings.search.noResults':
    'Nessuna impostazione corrisponde alla ricerca o al filtro corrente.',
  'settings.filter.modifiedOnly': 'Solo impostazioni modificate',
  'settings.filter.noModified': (v) =>
    `Nessuna impostazione ha priorità in ${v?.scope ?? ''}.`,
  'settings.value.on': 'Attivo',
  'settings.value.off': 'Disattivato',
  'settings.value.unset': 'Non impostato',
  'settings.action.edit': 'Modifica',
  'settings.action.select': 'Seleziona',
  'settings.action.save': 'Salva',
  'settings.action.reset': 'Ripristina',
  'settings.reset.ariaLabel': (v) => `Ripristina l'override ${v?.label ?? ''}`,
  'settings.reset.unsupported':
    'La reimpostazione delle sostituzioni richiede un daemon più recente.',
  'settings.source.default': 'Predefinito',
  'settings.source.inherited': (v) => `Ereditato da ${v?.scope ?? ''}`,
  'settings.source.overriddenIn': (v) => `Sostituito in ${v?.scope ?? ''}`,
  'settings.defaultValue': (v) => `Predefinito: ${v?.value ?? ''}`,
  'settings.modifiedIn': (v) => `(Modificato in ${v?.scope ?? ''})`,
  'settings.alsoModifiedIn': (v) => `(Modificato anche in ${v?.scope ?? ''})`,
  'settings.invalidNumber': 'Numero non valido',
  'settings.invalidInteger': 'Il valore deve essere un numero intero.',
  'settings.numberOutOfRange': (v) =>
    `Il valore deve essere compreso tra ${v?.min ?? ''} e ${v?.max ?? ''}.`,
  'settings.numberTooSmall': (v) =>
    `Il valore deve essere almeno ${v?.min ?? ''}.`,
  'settings.numberTooLarge': (v) =>
    `Il valore deve essere al massimo ${v?.max ?? ''}.`,
  'settings.tightenOnlyHint':
    'L’area di lavoro può solo rendere più restrittiva l’impostazione dell’utente.',
  'settings.requiresRestart':
    'Questa modifica richiede un riavvio per avere effetto.',
  'settings.requiresRestartHint': 'Riavvio necessario',
  'settings.requiresRestartItems': (v) => `In attesa: ${v?.items ?? ''}`,
  'settings.localControl.title': 'Controllo locale',
  'settings.localControl.description':
    'Continua questa sessione Qwen Code da un telefono sulla stessa rete attendibile.',
  'settings.localControl.on': 'Attivo',
  'settings.localControl.off': 'Disattivato',
  'settings.localControl.network': 'Rete locale',
  'settings.localControl.selectNetwork': 'Scegli una rete',
  'settings.localControl.qr': 'Codice QR di controllo locale',
  'settings.localControl.enable': 'Attiva il controllo locale',
  'settings.localControl.disable': 'Disconnetti l’accesso dal telefono',
  'settings.localControl.explicitPick': 'Specificato all’avvio del daemon',
  'settings.localControl.encrypted': 'Crittografato',
  'settings.localControl.unencrypted':
    'Non crittografato: solo reti attendibili; riattivare dopo modifiche alla rete',
  'settings.localControl.awake': 'Questo Mac rimarrà sveglio',
  'settings.localControl.maySleep': 'Questo Mac potrebbe dormire',
  'settings.localControl.urlRedacted':
    "L'URL di abbinamento non viene mostrato qui perché questo daemon non ha un token di connessione. È stato stampato sul terminale su cui è in esecuzione il daemon: accoppialo da lì.",
  'settings.localControl.openDaemonStatus': 'Stato del daemon',
  'settings.localControl.openConnections': 'Accesso e connessioni remote',
  'settings.localControl.openInSettings':
    'Apri Controllo locale in Impostazioni',
  'settings.models.title': 'Modelli',
  'settings.models.auxiliary': 'Modelli ausiliari',
  'settings.models.advanced': 'Impostazioni avanzate',
  'settings.models.count': (v) =>
    v?.count === 1 ? '1 modello' : `Modelli ${v?.count ?? 0}`,
  'settings.models.currentSummary': (v) => `Corrente: ${v?.model ?? ''}`,
  'settings.models.filter': 'Filtra modelli',
  'settings.models.noMatches': 'Nessun modello corrisponde al filtro.',
  'settings.models.actions': 'Azioni del modello',
  'settings.models.deleteTitle': (v) => `Eliminare ${v?.model ?? ''}?`,
  'settings.models.deleteDescription':
    'Il modello viene rimosso dalla configurazione e non può più essere selezionato.',
  'settings.models.on': 'Attivo',
  'settings.models.off': 'Disattivato',
  'settings.models.contextShort': (v) => `Contesto ${v?.tokens ?? ''}`,
  'settings.models.endpoint': 'Punto finale',
  'settings.models.edit': 'Modifica',
  'settings.models.save': 'Salva',
  'settings.modelPreferences.inheritedWindow': (v) =>
    `${v?.tokens ?? ''} (ereditato)`,
  'settings.modelPreferences.windowHint': (v) =>
    `Lasciare vuoto per utilizzare il valore ereditato. Limite ${v?.tokens ?? ''}.`,
  'settings.models.credentialEnv': "Variabile d'ambiente chiave",
  'settings.models.add': '+ Aggiungi modello',
  'settings.models.addDisabled':
    "L'aggiunta di modelli è disabilitata dall'host.",
  'settings.models.setCurrent': 'Imposta la corrente',
  'settings.models.current': 'Attuale',
  'settings.models.runtime': 'Durata',
  'settings.models.savedConfiguration': 'Configurazione salvata',
  'settings.models.ambiguousWindow':
    'Più configurazioni condividono questo percorso. La sua finestra di contesto non può essere modificata qui.',
  'settings.models.delete': 'Elimina',
  'settings.models.cancel': 'Annulla',
  'settings.models.empty': 'Nessun modello ancora configurato.',
  'settings.models.loading': 'Caricamento modelli…',
  'settings.models.deleteFailed': 'Impossibile eliminare il modello',
  'settings.models.runtimeSyncFailed':
    "La modifica è stata salvata, ma non è stato possibile aggiornare le sessioni in esecuzione. Riavvia qwen serve prima di utilizzare l'elenco dei modelli aggiornato.",
  'settings.models.fallbacks.title': 'Fallback del modello',
  'settings.models.fallbacks.hint': (v) =>
    `Seleziona fino a ${v?.max ?? 3}; provato in ordine quando il modello principale è al completo.`,
  'settings.models.fallbacks.confirm': 'Conferma',
  'settings.models.fallbacks.empty': 'Nessun modello selezionabile.',
  'settings.models.fallbacks.saveFailed':
    'Impossibile salvare i modelli di fallback',
  'settings.models.fallbacks.limitReached': (v) =>
    `Numero massimo di modelli fallback ${v?.max ?? 3} selezionati; deselezionarne uno per sceglierne un altro.`,
  'settings.corrupted': (v) =>
    `Il file delle impostazioni era danneggiato${v?.recovered === 'true' ? ' (recuperato dal backup)' : ''}`,
  'settings.label.ui.chatWidth': 'Larghezza della chat',
  'settings.description.ui.chatWidth':
    'Larghezza del contenuto della chat solo frontend. Memorizzato in questo browser.',
  'settings.arrowKeyHistory.label':
    'Richiama la cronologia con i tasti freccia',
  'settings.arrowKeyHistory.description':
    'Premere Su o Giù nella finestra del messaggio per richiamare le istruzioni precedenti. Salvato in questo browser.',
  'settings.arrowKeyHistory.disabledByHost':
    "L'app host ha disattivato il richiamo della cronologia tramite i tasti freccia.",
  'settings.label.ui.enableFollowupSuggestions':
    'Abilita suggerimenti di follow-up',
  'settings.description.ui.enableFollowupSuggestions':
    "Suggerisci i passaggi successivi dopo che Daemon risponde nell'ambito selezionato, indipendentemente dal riepilogo. L'invio normale invia solo la bozza.",
  'settings.label.ui.followupSuggestionCount':
    'Conteggio dei suggerimenti di follow-up',
  'settings.description.ui.followupSuggestionCount':
    '1 (predefinito): suggerimento in linea. 2–3: elenco sotto la risposta. Seleziona il testo per compilare la bozza o il pulsante di invio separato per inviare. Una turno può sovrascrivere queste impostazioni.',
  'settings.option.ui.chatWidth.1000': 'Regolare',
  'settings.option.ui.chatWidth.wide': 'Ultra ampio',
  'settings.label.visionModel': 'Modello di visione',
  'settings.description.visionModel':
    'Modello con capacità di immagine utilizzato come ponte visivo. Lascia vuoto per selezionare automaticamente.',
  'model.setVisionTimeout': 'Imposta il timeout di Vision Bridge',
  'model.invalidOption': (v) =>
    `Opzione /model "${v?.option ?? ''}" non valida.`,
  'model.invalidVisionTimeout': (v) =>
    `Valore --timeout "${v?.value ?? ''}" non valido. Utilizza un numero intero positivo di secondi, ad esempio 60, 60 o 90000 ms.`,
  'managed.tasks.title': 'Compiti della sessione',
  'managed.tasks.activeChildren': (v) => `Agenti secondari attivi: ${v?.count}`,
  'managed.tasks.awaitingApproval': 'In attesa di approvazione',
  'managed.tasks.approvalMode': 'Modalità di approvazione',
  'managed.tasks.childApproval': "Approvazione dell'agente figlio",
  'managed.tasks.viewChild': 'Visualizza la sessione secondaria',
  'managed.tasks.childSession': 'Sessione bambino',
  'managed.tasks.backToParent': 'Torna alla sessione principale',
  'managed.tasks.recovery': "Riprendi l'annullamento dell'attività",
  'managed.tasks.description':
    "Stato dell'attività e annullamento per questa sessione.",
  'managed.tasks.kind.child_agent': 'Agente bambino',
  'managed.tasks.kind.workflow': 'Flusso di lavoro',
  'managed.tasks.kind.background_shell': 'Guscio in background',
  'managed.tasks.kind.monitor': 'Monitorare',
  'managed.tasks.kind.automation_run': "Esecuzione dell'automazione",
  'managed.tasks.kind.channel_delivery': 'Consegna del canale',
  'managed.tasks.kind.other': 'Attività',
  'managed.tasks.close': 'Chiudi le attività',
  'managed.tasks.back': 'Torniamo ai compiti',
  'managed.tasks.previous': 'Pagina precedente',
  'managed.tasks.next': 'Pagina successiva',
  'managed.tasks.empty': 'Nessuna attività trovata.',
  'managed.tasks.emptyPage':
    'Nessuna attività in questa pagina. Continua a sfogliare le pagine delle attività.',
  'managed.tasks.created': 'Creato',
  'managed.tasks.started': 'Iniziato',
  'managed.tasks.settled': 'Finito',
  'managed.tasks.elapsed': 'Trascorso',
  'managed.tasks.seconds': (v) => `${v?.seconds} secondi`,
  'managed.tasks.notStarted': 'Non iniziato',
  'managed.tasks.unsettled': 'Non finito',
  'managed.tasks.events': 'Storia dello stato',
  'managed.tasks.noEvents': 'Nessun evento ancora conservato.',
  'managed.tasks.historyGap':
    'Alcuni eventi precedenti sono scaduti. Mostra la cronologia disponibile.',
  'managed.tasks.noArtifacts':
    'Questa attività non ha ancora fornito artefatti visualizzabili.',
  'managed.tasks.requestCancel': 'Richiedi la cancellazione',
  'managed.tasks.confirmDescription':
    'Annullare questa attività? Fermarsi richiede tempo; i risultati esistenti vengono mantenuti.',
  'managed.tasks.confirmCancel': 'Conferma la cancellazione',
  'managed.tasks.keepRunning': 'Continua l’esecuzione',
  'managed.tasks.continue': 'Continua a confermare',
  'managed.tasks.cancel.submitting': 'Invio richiesta di cancellazione…',
  'managed.tasks.cancel.stopping':
    'Sosta richiesta. In attesa che il compito finisca.',
  'managed.tasks.cancel.unconfirmed':
    'Il risultato della cancellazione non è confermato.',
  'managed.tasks.cancel.failed': 'Richiesta di annullamento non riuscita.',
  'managed.tasks.forbidden':
    "Non hai l'autorizzazione per questa operazione di attività.",
  'managed.tasks.operationBusy':
    "È in corso un'altra operazione di sessione. Riprovare dopo che la situazione si è stabilizzata.",
  'managed.tasks.sessionInactive':
    "Questa sessione non accetta più l'annullamento delle attività.",
  'managed.tasks.actionUnavailable':
    "Questa attività non accetta più l'annullamento. Il suo ultimo stato verrà aggiornato.",
  'managed.tasks.workspaceUnavailable': "L'area di lavoro non è disponibile.",
  'managed.tasks.notFound': "L'attività o la sessione non è più leggibile.",
  'managed.tasks.storage':
    'Lo spazio di archiviazione per il ripristino del browser non è disponibile. Una nuova cancellazione non può iniziare in sicurezza.',
  'managed.tasks.readFailed':
    "Impossibile confermare le informazioni più recenti sull'attività.",
  'managed.tasks.state.pending': 'In attesa',
  'managed.tasks.state.running': 'In esecuzione',
  'managed.tasks.state.waiting': 'In attesa',
  'managed.tasks.state.completed': 'Completato',
  'managed.tasks.state.failed': 'Non riuscito',
  'managed.tasks.state.cancelled': 'Annullato',
  'managed.tasks.state.degraded': 'Correre con garanzie ridotte',
  'managed.tasks.state.recovery_blocked':
    'Il risultato richiede la conferma del recupero',
  'managed.tasks.state.paused': 'In pausa',
  'managed.tasks.state.pausing': 'Pausa',
  'managed.tasks.state.unknown': 'Stato sconosciuto',
  'managed.tasks.runtime.unbound': 'Non vincolato',
  'managed.tasks.runtime.provisioning': 'Preparazione',
  'managed.tasks.runtime.ready': 'Pronto',
  'managed.tasks.runtime.draining': 'Drenante',
  'managed.tasks.runtime.lost': 'Connessione persa',
  'managed.sessionActions': 'Azioni della sessione',
  'managed.historyFilter': 'Filtro cronologia sessioni',
  'managed.history.unarchived': 'Sessioni',
  'managed.history.archived': 'Archiviate',
  'managed.exportHtml': 'Esporta HTML',
  'managed.exportMarkdown': "Riduzione dell'esportazione",
  'managed.exportHtmlDescription':
    'Lettura offline; gli script e le immagini remote vengono bloccati.',
  'managed.exportMarkdownDescription':
    'La fonte originale può contenere collegamenti HTML e immagini remote. Utilizza un visualizzatore che blocchi script e richieste remote.',
  'managed.exportFailed':
    "Impossibile esportare questa conversazione. Controlla l'accesso e la connessione, quindi riprova.",
  'managed.exporting': "Preparazione dell'esportazione…",
  'managed.exportNotReady':
    'La cronologia delle conversazioni è ancora in fase di sincronizzazione. Per favore riprova a breve.',
  'managed.exportTooLarge':
    'Questa conversazione supera il limite di esportazione di 32 MiB.',
  'managed.result.downloadTooLarge': (v) =>
    `Gli output più grandi di ${v?.limit ?? ''} richiedono un browser o un host che supporti i download in streaming.`,
  'managed.exportChanged':
    "L'istantanea di esportazione non è più disponibile. Avvia una nuova esportazione.",
  'managed.sessionState.active': 'Attivo',
  'managed.sessionState.closing': 'Chiusura',
  'managed.sessionState.closed': 'Chiuso · sola lettura',
  'managed.sessionState.archived': 'Archiviato · sola lettura',
  'managed.sessionState.deleting': 'Eliminazione',
  'managed.sessionState.deleted': 'Eliminato',
  'managed.lifecycle.close': 'Chiudi sessione',
  'managed.lifecycle.close_archive': 'Chiudi e archivia',
  'managed.lifecycle.archive': 'Archivia',
  'managed.lifecycle.unarchive': "Ripristina dall'archivio",
  'managed.lifecycle.delete': 'Elimina sessione',
  'managed.lifecycle.submitting': 'Invio operazione',
  'managed.lifecycle.pending': 'Operazione accettata',
  'managed.lifecycle.running': 'Elaborazione',
  'managed.lifecycle.recovery_blocked': 'In attesa del recupero',
  'managed.lifecycle.failed': 'Operazione fallita',
  'managed.lifecycle.unconfirmed': 'Risultato non confermato',
  'managed.lifecycle.retry': "Riprovare l'operazione",
  'managed.lifecycle.confirm': 'Controllare il funzionamento',
  'managed.lifecycle.deleteDescription':
    "Eliminare questa sessione in modo permanente? I file dell'area di lavoro condivisa e le altre sessioni vengono conservati.",
  'managed.lifecycle.closeDescription':
    "Questa sessione diventerà di sola lettura. Puoi visualizzare ed esportare la cronologia, ma non puoi continuare la conversazione. I file dell'area di lavoro condivisa vengono conservati.",
  'managed.lifecycle.archiveIncomplete':
    "La sessione è chiusa; l'archiviazione non è stata completata.",
  'managed.lifecycle.openTask': 'Apri attività',
  'managed.lifecycle.stopFirst':
    "Interrompere prima l'attività in esecuzione, quindi riprovare.",
  'managed.lifecycle.storageUnavailable':
    "Lo spazio di archiviazione del browser non è disponibile. Non è stato possibile salvare l'operazione in modo sicuro.",
  'managed.remoteWorkspaceAdd': 'Aggiungi area di lavoro',
  'managed.remoteWorkspaceDescription':
    "Scegli una macchina e una directory esistente da aggiungere all'elenco delle aree di lavoro.",
  'managed.remoteWorkspaceMachine': 'Macchina',
  'managed.remoteWorkspaceChooseMachine': 'Scegli una macchina',
  'managed.remoteWorkspaceDirectory': 'Directory su questa macchina',
  'managed.remoteWorkspaceName': "Nome dell'area di lavoro",
  'managed.remoteWorkspaceCheck': 'Controlla la directory',
  'managed.remoteWorkspaceRegister': "Registra l'area di lavoro",
  'managed.remoteWorkspaceConfirm': 'Prosegui confermando la registrazione',
  'managed.remoteWorkspaceStartAnother': "Inizia un'altra registrazione",
  'managed.remoteWorkspaceClose': 'Chiudi',
  'managed.remoteWorkspaceWorking': "Conferma dell'area di lavoro…",
  'managed.remoteWorkspacePermission':
    "Il tuo account non dispone dell'autorizzazione per utilizzare questa macchina o Workspace.",
  'managed.remoteWorkspaceInvalidDirectory':
    'La directory non è disponibile. Controllare la macchina e la directory, quindi riprovare.',
  'managed.remoteWorkspaceFailed':
    'La registrazione non è riuscita. Controllare la macchina e la directory prima di riprovare.',
  'managed.remoteWorkspaceBlocked':
    "La macchina non ha ancora confermato questa registrazione. Completa o rilascia la directory da solo una volta che la macchina risponde; se rimane bloccato, necessita della revisione dell'amministratore. Puoi cancellare questa bozza del browser per registrare un'altra directory.",
  'managed.remoteWorkspaceUnconfirmed':
    'La registrazione non è confermata. Prosegui confermando la richiesta salvata.',
  'managed.artifactLibrary.title': 'Biblioteca di artefatti',
  'managed.artifactLibrary.description':
    "Artefatti prodotti nelle sessioni di quest'area di lavoro, a partire dai più recenti.",
  'managed.artifactLibrary.empty':
    "Nessun artefatto è stato ancora prodotto in quest'area di lavoro.",
  'managed.artifactLibrary.unavailable':
    'La libreria di artefatti non è disponibile su questo server.',
  'managed.artifactLibrary.workspaceGone':
    'Questa area di lavoro non è più disponibile per il tuo account.',
  'managed.artifactLibrary.loadFailed':
    'Impossibile caricare la libreria degli artefatti:',
  'managed.artifactLibrary.unavailableBadge': 'Non disponibile',
  'managed.artifactLibrary.sessionFallback': 'Sessione',
  'managed.artifactLibrary.refresh': 'Aggiorna',
  'managed.artifactLibrary.close': 'Chiudi',
  'workspaceArtifactLibrary.title': 'Artefatti',
  'workspaceArtifactLibrary.description':
    "Artefatti prodotti nelle sessioni di quest'area di lavoro, a partire dai più recenti.",
  'workspaceArtifactLibrary.filterPlaceholder':
    'Filtra artefatti o sessioni...',
  'workspaceArtifactLibrary.scanning': 'Sessioni di scansione...',
  'workspaceArtifactLibrary.enumerationComplete': 'Enumerazione terminata',
  'workspaceArtifactLibrary.finishedWithErrors':
    'Scansione terminata con errori per sessione',
  'workspaceArtifactLibrary.partialBanner':
    'La scansione è terminata prima del completamento; mostrando risultati parziali.',
  'workspaceArtifactLibrary.empty':
    "Nessun artefatto è stato ancora prodotto in quest'area di lavoro.",
  'workspaceArtifactLibrary.filterEmpty':
    'Nessun artefatto corrisponde al filtro corrente.',
  'workspaceArtifactLibrary.persistenceUnavailable':
    'La persistenza degli artefatti è disabilitata su questo daemon.',
  'workspaceArtifactLibrary.runtimeUnavailable':
    "Il runtime dell'area di lavoro non è disponibile.",
  'workspaceArtifactLibrary.loadFailed':
    'Impossibile caricare la libreria degli artefatti:',
  'workspaceArtifactLibrary.sessionErrorsTitle':
    'Errori di scansione per sessione',
  'workspaceArtifactLibrary.sessionFallback': 'Sessione',
  'workspaceArtifactLibrary.archivedBadge': 'Archiviate',
  'workspaceArtifactLibrary.activeBadge': 'Attivo',
  'workspaceArtifactLibrary.openSession': 'Sessione aperta',
  'workspaceArtifactLibrary.jumpToPreview':
    "Apri la sessione per visualizzare l'anteprima",
  'workspaceArtifactLibrary.selectPrompt':
    "Seleziona un artefatto per visualizzarne l'anteprima qui.",
  'workspaceArtifactLibrary.loadMore': 'Mostra altro',
  'workspaceArtifactLibrary.refresh': 'Aggiorna',
  'workspaceArtifactLibrary.retry': 'Riprova',
  'managed.mcp.manage': 'Gestisci MCP',
  'managed.mcp.selectSession':
    'Seleziona una sessione gestita per gestire i suoi server MCP.',
  'managed.mcp.workspaceUnavailable':
    "L'area di lavoro della sessione selezionata non è disponibile.",
  'managed.mcp.unsupported':
    'La gestione MCP non è disponibile per questa sessione.',
  'managed.mcp.sessionRevision': (v) =>
    `Sessione ${v?.sessionId} · revisione delle impostazioni ${v?.revision}`,
  'managed.mcp.sessionSettings':
    'Le modifiche si applicano a questa sessione. La sua definizione originale di agente rimane fissa.',
  'managed.mcp.publishedOnly':
    'Scegli una definizione esatta pubblicata per questo runtime e questo area di lavoro.',
  'managed.mcp.definition': 'Definizione pubblicata',
  'managed.mcp.noPublished':
    'Per questa selezione non sono disponibili definizioni pubblicate.',
  'managed.mcp.apply': 'Applica',
  'managed.mcp.action.add': 'Aggiungi server',
  'managed.mcp.action.edit': 'Cambia definizione',
  'managed.mcp.action.remove': 'Rimuovi',
  'managed.mcp.action.enable': 'Abilitare',
  'managed.mcp.action.disable': 'Disabilita',
  'managed.mcp.action.reload': 'Ricarica',
  'managed.mcp.action.restart': 'Ricomincia',
  'managed.mcp.state.enabled': 'Configurato',
  'managed.mcp.state.disabled': 'Disattivato',
  'managed.mcp.state.removed': 'RIMOSSO',
  'managed.mcp.drained': 'Drenato',
  'managed.mcp.operation.pending': 'In attesa',
  'managed.mcp.operation.settled': 'Completato',
  'managed.mcp.operation.failed': 'Non riuscito',
  'managed.mcp.operation.recovery_required': 'Necessario il recupero',
  'managed.mcp.unconfirmed':
    "Il comando originale necessita ancora di conferma. Controllalo prima di iniziare un'altra modifica.",
  'managed.mcp.checkOperation': 'Controlla il comando originale',
  'managed.mcp.retryCommand': 'Riprovare il comando originale',
  'managed.mcp.metadataOnly':
    "I metadati del catalogo sono uno snapshot salvato. Gli enti delle risorse e l'espansione rapida non sono disponibili qui.",
  'managed.mcp.noCatalog':
    'Nessun catalogo è stato pubblicato per questo server.',
  'managed.mcp.empty': 'Nessun server MCP configurato per questa sessione.',
  'managed.install.skillsTitle': 'Competenze gestite',
  'managed.extensions.title': 'Estensioni gestite',
  'managed.extensions.description':
    'Pubblica un pacchetto corretto, seleziona le versioni, quindi applica a una sessione inattiva.',
  'managed.extensions.selectSession':
    "Seleziona un'area di lavoro e una sessione per gestire le estensioni.",
  'managed.extensions.unsupported':
    'Le estensioni del pacchetto non sono disponibili per questa destinazione.',
  'managed.extensions.source':
    'Git originale, npm, directory o origine archivio',
  'managed.extensions.ref': 'Revisione del codice sorgente (facoltativo)',
  'managed.extensions.target': 'Piattaforma di destinazione',
  'managed.extensions.publish': 'Pubblica pacchetto',
  'managed.extensions.new': 'Nuova estensione',
  'managed.extensions.update': "Aggiorna l'estensione selezionata",
  'managed.extensions.apply': 'Applica la selezione',
  'managed.extensions.retry': 'Riprovare la richiesta originale',
  'managed.extensions.continue': "Continua l'operazione originale",
  'managed.extensions.recover': 'Ripristina la versione precedente',
  'managed.extensions.settings': 'Impostazioni',
  'managed.extensions.settingsDescription':
    "Immettere il set completo di impostazioni dell'ambiente. I valori salvati non vengono mai visualizzati.",
  'managed.extensions.addSetting': 'Aggiungi impostazione',
  'managed.extensions.key': "Variabile d'ambiente",
  'managed.extensions.value': 'Valore',
  'managed.extensions.saveSettings': 'Salva revisione delle impostazioni',
  'managed.extensions.useSettings':
    'Utilizza la revisione delle impostazioni salvate',
  'managed.extensions.settingsRevision':
    'Revisione delle impostazioni (opzionale)',
  'managed.extensions.installed': 'Installato',
  'managed.extensions.pending': 'Applicazione in sospeso',
  'managed.extensions.active': 'Attivo',
  'managed.extensions.preparing': 'Preparazione',
  'managed.extensions.prepared': 'Pronto per candidarsi',
  'managed.extensions.committed': 'Applicazione',
  'managed.extensions.recovery_required': 'Recupero bloccato',
  'managed.extensions.failed': 'Non riuscito',
  'managed.extensions.empty':
    "Nessun pacchetto pubblicato in quest'area di lavoro.",
  'managed.extensions.failedRequest':
    'Non è stato possibile confermare la richiesta. Aggiorna lo stato o riprova la richiesta originale.',
  'managed.extensions.localPublisher':
    'È necessario un daemon connesso per preparare un sorgente originale.',
  'managed.install.title': 'Installa una connessione Skill o MCP',
  'managed.install.description':
    "Salva una versione in quest'area di lavoro e applicala solo alla sessione inattiva selezionata.",
  'managed.install.kind': "Origine dell'installazione",
  'managed.install.kind.skill': 'Archivio delle competenze',
  'managed.install.kind.extension': 'Archivio estensioni',
  'managed.install.kind.mcp': 'Configurazione MCP',
  'managed.install.name': 'Nome (facoltativo per gli archivi)',
  'managed.install.serverName': 'Nome del server MCP',
  'managed.install.archive': 'Archivio ZIP o tar.gz',
  'managed.install.transport': 'Trasporto',
  'managed.install.command': 'Comando eseguibile',
  'managed.install.arguments': 'Argomenti (array di stringhe JSON)',
  'managed.install.environment': 'Ambiente (oggetto JSON)',
  'managed.install.url': 'URL del server MCP',
  'managed.install.headers': 'Intestazioni (oggetto JSON)',
  'managed.install.secretHelp':
    "Dichiara di seguito i nomi delle impostazioni segrete. Utilizza ${NAME} negli argomenti, nell'ambiente, nell'URL o nelle intestazioni; inserire il valore solo nel campo della password.",
  'managed.install.secretKeys':
    'Nomi delle impostazioni segrete, separati da virgole',
  'managed.install.workspaceCredentials':
    "Le credenziali del servizio dell'area di lavoro possono essere utilizzate dalle esecuzioni autorizzate in questa area di lavoro. I valori salvati non vengono mai visualizzati.",
  'managed.install.keepSettings':
    'Mantieni la revisione delle impostazioni salvate attualmente selezionate',
  'managed.install.updateTarget':
    "Nuovo pacchetto o destinazione dell'aggiornamento",
  'managed.install.install': 'Installa nella sessione corrente',
  'managed.install.complete': 'Installato nella sessione selezionata.',
  'managed.install.savedNotApplied':
    "L'installazione non è confermata. Potrebbe essere disponibile un pacchetto salvato; verificare o riprovare la richiesta originale prima di avviare un'altra installazione.",
  'managed.install.recoverBeforeEdit':
    "Un'installazione precedente richiede il ripristino. Annulla la modifica per tornare all'installazione originale prima di modificare questa connessione.",
  'managed.install.required.source':
    "Seleziona o ricrea l'input originale per continuare. Il suo digest deve corrispondere alla richiesta salvata.",
  'managed.install.required.settings':
    'Inserisci il set completo di valori delle credenziali per continuare. I valori non vengono conservati dopo un ricaricamento.',
  'managed.install.stage.publish': 'Salvataggio della versione del pacchetto…',
  'managed.install.stage.settings':
    'Pacchetto salvato; preparazione delle impostazioni...',
  'managed.install.stage.apply':
    'Pacchetto salvato; applicando alla sessione selezionata...',
  'managed.install.reviewAgain': 'Rivedi la selezione corrente',
  'managed.install.inspect': 'Ispezionare il pacchetto',
  'managed.install.packageSource': 'Pacchetto con versione',
  'managed.install.staticSource': 'Istantanea della sessione statica',
  'managed.install.staticHelp':
    'Le istantanee delle abilità statiche rimangono fisse. Installa una competenza del pacchetto qualificato separatamente o crea una nuova sessione per modificare lo snapshot di base.',
  'managed.install.ownedMcp':
    'Questa connessione appartiene a un pacchetto. Modifica la configurazione del pacchetto anziché la definizione del server indipendente.',
  'managed.install.editMcp': 'Modifica la configurazione della connessione',
  'managed.install.files': 'File del pacchetto',
  'managed.install.truncated': "L'elenco dei file viene troncato.",
  'managed.install.review': 'Pacchetto di revisione',
  'managed.install.reviewed':
    "Selezione corrente caricata. Conferma nuovamente l'installazione originale per applicare il pacchetto salvato.",
  'managed.install.invalidInput':
    "Non è stato possibile preparare la fonte. Controlla l'archivio, i campi di configurazione e le impostazioni dichiarate.",
  'managed.install.redacted':
    "I valori letterali dell'ambiente/intestazione salvati vengono oscurati. Inseriscili di nuovo o sostituiscili con segnaposto segreti dichiarati prima di rivederli.",
  'managed.install.createMcp': 'Crea connessione MCP',
  'managed.install.packageEditUnavailable':
    'Impossibile aprire questo pacchetto come connessione singola. Gestisci le estensioni composite dalla pagina Estensioni.',
  'managed.install.replacePackage':
    "Ciò aggiorna l'intero pacchetto selezionato in questa sessione. Le altre sessioni mantengono le versioni selezionate.",
  'managed.runtimeSkills.title': "Importa dall'area di lavoro corrente",
  'managed.runtimeSkills.description':
    'Esegui la scansione delle competenze del progetto nel runtime selezionato, esamina uno snapshot immutabile, quindi installalo esplicitamente in questa sessione.',
  'managed.runtimeSkills.scan': 'Scansiona il runtime corrente',
  'managed.runtimeSkills.empty':
    'Nessuna competenza del progetto trovata nel runtime corrente.',
  'managed.runtimeSkills.shadowed': 'Sorgente con priorità più bassa',
  'managed.runtimeSkills.incompatible':
    'Questa competenza utilizza metadati non supportati.',
  'managed.runtimeSkills.failed':
    "Impossibile confermare l'origine runtime. Controllare il funzionamento originale; le origini modificate o i proprietari del runtime richiedono una nuova scansione e uno snapshot espliciti.",
  'managed.install.discardDraft':
    'Elimina bozza; mantenere le versioni salvate',
  'managed.install.discarded':
    "La bozza è stata scartata. Eventuali revisioni di pacchetti o impostazioni salvate rimangono disponibili in quest'area di lavoro.",
  'trajectory.executions.title': 'Esecuzioni recenti',
  'trajectory.executions.outside': (v) =>
    `Esecuzioni ${v?.count ?? 0} fuori dalle righe storiche`,
  'trajectory.executions.omitted': (v) =>
    `Record di input ${v?.count ?? 0} omessi dal limite di visualizzazione`,
  'trajectory.executions.clock': "Ora dell'orologio",
  'trajectory.executions.elapsed': (v) =>
    `Sono trascorsi circa ${v?.duration ?? ''}`,
  'trajectory.executions.uncertain': 'Trascorso non disponibile',
  'trajectory.executions.metadata':
    'Solo metadati del ciclo di vita; argomenti e output non vengono forniti.',
  'trajectory.executions.locate': 'Individuare la documentazione storica',
  'trajectory.executions.unlinked':
    'Il contenuto storico non è collegato in questa finestra; aggiornare la cronologia se necessario.',
  'trajectory.executions.outcome': 'Risultato finale',
  'trajectory.executions.executionStatus': 'Stato di esecuzione',
  'trajectory.executions.status.running': 'In esecuzione',
  'trajectory.executions.status.unknown': 'Sconosciuto',
  'trajectory.executions.status.conflict': 'Registrare il conflitto',
  'trajectory.executions.status.success': 'Riuscito',
  'trajectory.executions.status.error': 'Non riuscito',
  'trajectory.executions.status.cancelled': 'Annullato',
  'trajectory.executions.status.interrupted': 'Interrotto',
  'trajectory.executions.status.not_started': 'Non eseguito',
  'trajectory.filter.search': 'Cerca record caricati…',
  'trajectory.filter.type': 'Tipo di registrazione',
  'trajectory.filter.type.all': 'Tutti i tipi',
  'trajectory.filter.type.request': 'Richieste',
  'trajectory.filter.type.tool': 'Strumenti',
  'trajectory.filter.type.user': "Ingresso dell'utente",
  'trajectory.filter.type.message': 'Messaggi',
  'trajectory.filter.type.other': 'Altro',
  'trajectory.filter.status': 'Stato di esecuzione',
  'trajectory.filter.status.all': 'Tutti gli stati',
  'trajectory.filter.status.success': 'Operazione riuscita',
  'trajectory.filter.status.error': 'Non riuscito',
  'trajectory.filter.status.cancelled': 'Annullato',
  'trajectory.filter.status.running': 'In corso',
  'trajectory.filter.status.unknown': 'Sconosciuto',
  'trajectory.filter.count': (v) =>
    `${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'incontro' : 'partite'}`,
  'trajectory.filter.position': (v) =>
    `${v?.position ?? 0} di ${v?.count ?? 0}`,
  'trajectory.filter.button': 'Filtra',
  'trajectory.filter.active': (v) => `${v?.count ?? 0} attivo`,
  'trajectory.filter.clearSearch': 'Cancella ricerca',
  'trajectory.filter.previous': 'Precedente',
  'trajectory.filter.next': 'Avanti',
  'trajectory.filter.clear': 'Cancella filtri',
  'trajectory.filter.empty':
    "Nessuna corrispondenza nell'ambito della ricerca corrente.",
  'trajectory.filter.truncated': (v) =>
    `Parte del testo registrato è escluso dalla ricerca (${v?.count ?? 0} ${Number(v?.count ?? 0) === 1 ? 'evento' : 'eventi'}).`,
  'trajectory.filter.hidden':
    'Questo record non corrisponde ai filtri attuali.',
  'trajectory.empty': 'Nessun record ancora in questa sessione.',
  'trajectory.noTiming':
    'Per questi record non vengono registrate le durate delle richieste o degli strumenti.',
  'trajectory.loadingPages': (v) =>
    `Caricamento record… (${v?.pages ?? 0} ${Number(v?.pages) === 1 ? 'pagina' : 'pagine'} finora)`,
  'trajectory.olderFailed': (v) =>
    `Impossibile leggere i record precedenti: ${v?.message ?? ''}`,
  'trajectory.olderPartial':
    'I documenti precedenti potevano essere letti solo in parte, quindi vengono tralasciati.',
  'trajectory.loadFailed': (v) =>
    `Impossibile leggere la trascrizione: ${v?.message ?? ''}`,
  'trajectory.partial':
    'Non è stato possibile leggere parte di questa trascrizione, quindi mancano alcuni record.',
  'trajectory.trend.time': 'Durata',
  'trajectory.trend.tokens': 'Token',
  'trajectory.trend.context': 'Contesto',
  'trajectory.trend.tokensSource':
    'Richieste principali caricate · utilizzo: token di input + output',
  'trajectory.trend.contextSource':
    'Richieste principali caricate · token di input, non occupazione · ↓ compressione (~ stima)',
  'trajectory.trend.missing': 'Non registrato',
  'trajectory.trend.compression': 'Compressione',
  'trajectory.trend.insights': 'Approfondimenti',
  'trajectory.trend.scope':
    'Sessione principale caricata · solo corrispondenze delle regole',
  'trajectory.trend.first': 'Primo token ≥ 5 s',
  'trajectory.trend.growth': 'Token di input ≥ 2× (+1000 o più)',
  'trajectory.trend.read': 'Stesso percorso di lettura',
  'trajectory.trend.failure': 'Lo stesso comando non è riuscito',
  'trajectory.summary.scope': 'Finestra caricata',
  'trajectory.summary.coverage':
    'Solo intervalli temporizzati. Le sovrapposizioni contano una volta per categoria; non aggiungere categorie.',
  'trajectory.summary.usage': (v) =>
    `Principali richieste di reporting token: ${v?.count}`,
  'trajectory.summary.partialUsage': (v) =>
    `Ingresso riportato: ${v?.input} · uscita: ${v?.output} · entrambi: ${v?.complete}. Ogni totale somma solo le sue richieste di reporting; la classifica dei token utilizza ${v?.complete} che riporta entrambi.`,
  'trajectory.summary.io': 'Ingresso/uscita/ingresso memorizzato nella cache',
  'trajectory.summary.longest': 'Chiamate più lunghe',
  'trajectory.summary.mostTokens':
    'La maggior parte dei token · input + output',
  'trajectory.filter.slow': 'Chiamate lente',
  'trajectory.filter.noLimit': 'Nessuna soglia',
  'trajectory.filter.firstToken': 'Primo token > 2 s',
  'trajectory.summary.elapsed': 'trascorso',
  'trajectory.summary.active': 'attivo',
  'trajectory.summary.model': 'modello',
  'trajectory.summary.requests': (v) =>
    itPlural(v?.count, 'richiesta', 'richieste'),
  'trajectory.summary.tools': (v) =>
    itPlural(v?.count, 'strumento', 'strumenti'),
  'trajectory.turnSummaryCompact': (v) =>
    `${v?.requests ?? 0} richiesto · ${itPlural(v?.tools, 'strumento', 'strumenti')} · ${v?.duration ?? ''}`,
  'trajectory.turnSummaryNoRequestsCompact': (v) =>
    `— · ${itPlural(v?.tools, 'strumento', 'strumenti')} · ${v?.duration ?? ''}`,
  'trajectory.summary.tokens': 'token',
  'trajectory.summary.failed': (v) => `${v?.count ?? 0} non è riuscito`,
  'trajectory.summary.failedFilter': 'Mostra solo i record non riusciti',
  'trajectory.pill.live': 'Vivere',
  'trajectory.pill.connecting': 'Connessione…',
  'trajectory.pill.reconnecting': 'Riconnessione…',
  'trajectory.pill.paused': 'In pausa',
  'trajectory.pill.returning': 'Aggiornamento…',
  'trajectory.pill.history': 'Finestra precedente',
  'trajectory.pill.pause': 'Pausa seguente',
  'trajectory.pill.resume': "Torna all'ultimo",
  'trajectory.jumpLatest': "Vai all'ultimo",
  'trajectory.jumpLatest.updated': 'Sono arrivate nuove esecuzioni',
  'trajectory.warnings': 'Avvertenze',
  'trajectory.about': 'A proposito di questo punto di vista',
  'trajectory.about.scope': (v) =>
    `I totali coprono i record caricati: ${itPlural(v?.pages, 'pagina', 'pagine')}, ${itPlural(v?.turns, 'turno', 'turni')}. La selezione e lo zoom non li modificano.`,
  'trajectory.about.tokens':
    "Token: input della sessione principale → output. L'input memorizzato nella cache fa parte dell'input.",
  'trajectory.about.numbering':
    "I numeri delle richieste contano dall'inizio dei record caricati.",
  'trajectory.boundary.earlier': 'I record precedenti non vengono caricati',
  'trajectory.boundary.loadEarlier': 'Carica prima',
  'trajectory.boundary.start': 'Inizio della sessione',
  'trajectory.boundary.newer': 'Record più recenti',
  'trajectory.window.outside':
    'I record precedenti fuori da questa finestra non vengono caricati.',
  'trajectory.window.return': "Torna all'ultimo",
  'trajectory.window.released':
    "Sono stati rilasciati segnalibri di navigazione più recenti. Torna all'ultimo per leggere i record più recenti.",
  'trajectory.window.changed':
    'La finestra è cambiata. Seleziona un record per esaminarlo.',
  'trajectory.window.failed':
    'La navigazione non è riuscita; la finestra visualizzata viene mantenuta.',
  'trajectory.window.expired':
    "Questa istantanea della cronologia non è disponibile. Torna all'ultimo.",
  'trajectory.window.protocol':
    "La cronologia non poteva continuare: il cursore della pagina non avanzava. Torna all'ultimo.",
  'trajectory.window.budget':
    "Il cursore della cronologia supera il budget di navigazione. Torna all'ultimo.",
  'trajectory.detail.back': 'Torniamo ai record',
  'trajectory.detail.previous': 'Registrazione precedente',
  'trajectory.detail.next': 'Prossimo disco',
  'trajectory.link.open': 'Mostra in traiettoria',
  'trajectory.link.chat': 'Mostra in chat',
  'trajectory.link.missing':
    'Nessuna corrispondenza univoca nella cronologia caricata della sessione corrente.',
  'trajectory.detail.raw': 'JSON grezzo',
  'trajectory.detail.path': 'Percorso',
  'trajectory.detail.pattern': 'Modello di ricerca',
  'trajectory.detail.parallel': 'Strumenti paralleli',
  'trajectory.detail.wall': 'Tempo al muro di gruppo',
  'trajectory.detail.notRecorded': 'Non registrato',
  'trajectory.detail.generating': (v) => `${v?.duration ?? ''} in generazione`,
  'trajectory.detail.tokens': 'Token',
  'trajectory.detail.steps': 'Passi',
  'trajectory.detail.tools': 'Strumenti',
  'trajectory.detail.modelTime': 'Tempo del modello',
  'trajectory.detail.resize': 'Ridimensiona i dettagli',
  'trajectory.detail.tokenCounts': (v) =>
    `${v?.input ?? 0} in ingresso · ${v?.cached ?? 0} memorizzato nella cache · ${v?.output ?? 0} in uscita`,
  'trajectory.detail.input': 'Input',
  'trajectory.detail.output': 'Output',
  'trajectory.detail.text': 'Testo',
  'trajectory.detail.other': 'Altri argomenti e metadati',
  'trajectory.detail.identifiers': 'Identificatori',
  'trajectory.detail.lifecycle': 'Ciclo vitale',
  'trajectory.detail.copySection': (v) => `Copia ${v?.section ?? ''}`,
  'sidebar.archiveFilterAndSort': 'Filtra e ordina le conversazioni archiviate',
  'sidebar.archiveType': 'Tipo',
  'sidebar.archiveTypeAll': 'Tutte le conversazioni',
  'sidebar.archiveTypeLocal': 'Locale',
  'sidebar.archiveTypeCloud': 'Nuvola',
  'sidebar.archivedSearchPlaceholder': 'Cerca conversazioni archiviate',
  'sidebar.clearSearch': 'Cancella ricerca',
  'sidebar.sortArchived': 'Archiviate',
  'sidebar.sortUpdated': 'Aggiornato',
  'sidebar.sortCreated': 'Creato',
  'sidebar.sortAlphabetical': 'Alfabetico',
  'sidebar.archivedAtLabel': (v) => `${v?.['time'] ?? ''} archiviato`.trim(),
  'sidebar.updatedAtLabel': (v) => `${v?.['time'] ?? ''} aggiornato`.trim(),
  'sidebar.createdAtLabel': (v) => `Creato ${v?.['time'] ?? ''}`.trim(),
  'sidebar.lastQuestionAtLabel': (v) =>
    `Ultima domanda ${v?.['time'] ?? ''}`.trim(),
  'sidebar.allWorkspaces': 'Tutti gli aree di lavoro',
  'sidebar.archivedCount': (v) =>
    itPlural(v?.['count'], 'conversazione', 'conversazioni'),
  'sidebar.archivedCountMore': (v) => `Conversazioni ${v?.['count'] ?? 0}+`,
  'sidebar.archivedLoadMore': 'Carica altro',
  'sidebar.archivedFilteredEmpty':
    'Nessuna conversazione archiviata corrispondente.',
  'sidebar.archivedWorkspaceEmpty':
    "Nessuna conversazione archiviata in quest'area di lavoro.",
  'sidebar.clearFilters': 'Cancella filtri',
  'sidebar.showAllWorkspaces': 'Mostra tutte le aree di lavoro',
  'sidebar.archivedPaginationHint':
    "L'ordinamento si applica alle conversazioni caricate in ogni area di lavoro. Caricane altri per includere gli elementi più vecchi.",
  'autofixPr.action.start': 'Guarda e aggiusta',
  'autofixPr.action.startHint': (v) =>
    `Guarda PR #${v?.['number'] ?? ''} in una nuova sessione per correggere automaticamente gli errori CI, rispondere al feedback sulle revisioni e risolvere i conflitti di unione`,
  'autofixPr.action.startInSessionHint': (v) =>
    `Guarda PR #${v?.['number'] ?? ''} in questa sessione per correggere automaticamente gli errori CI, rispondere al feedback sulle revisioni e risolvere i conflitti di unione`,
  'autofixPr.menu.start': (v) =>
    `Guarda e correggi PR #${v?.['number'] ?? ''} in questa sessione`,
  'sessionWatch.short.watching': 'Orologio',
  'sessionWatch.short.fixing': 'Aggiustare',
  'sessionWatch.short.retrying': 'Riprova',
  'sessionWatch.short.overdue': 'Tardi',
  'sessionWatch.short.pending': 'Aspettare',
  'sessionWatch.short.unknown': 'N/A',
  'sessionWatch.watching': 'Guardando',
  'sessionWatch.fixing': 'Fissaggio',
  'sessionWatch.retrying': 'Riprova in scadenza',
  'sessionWatch.needsHuman': (v) => `Umano ${v?.['count'] ?? 0}`,
  'sessionWatch.overdue': 'In ritardo',
  'sessionWatch.pending': 'Primo controllo',
  'sessionWatch.unknown': 'Orologio ?',
  'sessionWatch.unavailable':
    "Aggiornamento dell'orologio non riuscito; lo stato potrebbe essere obsoleto",
  'sidebar.sessionPrStateDraft': 'Bozza',
  'sidebar.sessionPrConflict': 'Unisci conflitto',
  'sidebar.sessionPrCiFailed': 'CI guasto',
  'sidebar.sessionPrCiFailedCount': (v) => `Guasto CI (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrCiFailedMore': (v) => `+${v?.['count'] ?? 0} altro`,
  'sidebar.sessionPrCiPending': 'Controlli in sospeso',
  'sidebar.sessionPrRefresh': 'Aggiorna',
  'sidebar.sessionPrRefreshing': 'Rinfrescante…',
  'sidebar.sessionPrRefreshFor': (v) => `Aggiorna PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrRefreshingFor': (v) =>
    `Aggiornamento PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrRefreshFailed':
    "Aggiornamento non riuscito. Mostra l'istantanea precedente.",
  'sidebar.sessionPrActionsMenu': 'Azioni di pubbliche relazioni',
  'sidebar.sessionPrActionsMenuFor': (v) =>
    `Azioni per PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrUpdateBranch': 'Aggiorna ramo',
  'sidebar.sessionPrUpdatingBranch': 'Aggiornamento…',
  'sidebar.sessionPrUpdateBranchFor': (v) =>
    `Aggiorna ramo per PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrUpdateBranchConflictHint':
    'Risolvi prima i conflitti di unione localmente',
  'sidebar.sessionPrUpdateBranchSucceeded': 'Filiale aggiornata.',
  'sidebar.sessionPrUpdateBranchFailed': 'Aggiornamento ramo non riuscito.',
  'sidebar.sessionPrUpdateBranchConfirmTitle': (v) =>
    `Aggiornare il ramo per PR #${v?.['number'] ?? ''}?`,
  'sidebar.sessionPrUpdateBranchConfirmDesc':
    "L'unione del ramo di base su GitHub attiva una nuova esecuzione dell'elemento della configurazione e può ignorare le approvazioni esistenti in base alle regole del repository.",
  'sidebar.sessionPrUpdateBranchConfirmAction': 'Aggiorna ramo',
  'sidebar.sessionPrDismissReview': 'Ignora recensione...',
  'sidebar.sessionPrDismissReviewMenu': 'Ignora le modifiche richieste...',
  'sidebar.sessionPrDismissReviewTitle': (v) =>
    `Ignora le modifiche richieste su PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrDismissReviewDesc':
    'Seleziona le recensioni di blocco da ignorare e inserisci un motivo registrato su GitHub.',
  'sidebar.sessionPrDismissReviewLoading':
    'Caricamento delle recensioni di blocco…',
  'sidebar.sessionPrDismissReviewLoadFailed':
    'Impossibile caricare le recensioni di blocco.',
  'sidebar.sessionPrDismissReviewRetry': 'Riprova',
  'sidebar.sessionPrDismissReviewEmpty':
    'Non rimangono recensioni attive di "modifiche richieste" su questo PR.',
  'sidebar.sessionPrDismissReviewTerminal': 'Questo PR non è più aperto.',
  'sidebar.sessionPrDismissReviewTruncated':
    'Vengono mostrate le 50 recensioni supponenti più recenti.',
  'sidebar.sessionPrDismissReviewStaleCommit': (v) =>
    `Commit ${v?.['sha'] ?? ''} obsoleto`,
  'sidebar.sessionPrDismissReviewCurrentCommit': (v) =>
    `Commit corrente ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrDismissReviewActor': (v) =>
    `Agire come @${v?.['login'] ?? ''} su GitHub`,
  'sidebar.sessionPrDismissReviewReasonLabel': 'Motivo del licenziamento',
  'sidebar.sessionPrDismissReviewReasonPlaceholder':
    'Spiegare perché le modifiche richieste vengono respinte...',
  'sidebar.sessionPrDismissReviewPresetAddressed': "Risolto nell'ultimo commit",
  'sidebar.sessionPrDismissReviewPresetOutdated': 'La recensione è obsoleta',
  'sidebar.sessionPrDismissReviewPresetNonBlocking': "Non blocca più l'unione",
  'sidebar.sessionPrDismissReviewSubmit': (v) =>
    v?.['count'] === 1
      ? 'Ignora 1 recensione'
      : `Ignora le recensioni di ${v?.['count'] ?? 0}`,
  'sidebar.sessionPrDismissReviewSubmitting': 'Ignorando...',
  'sidebar.sessionPrDismissReviewSucceeded': (v) =>
    v?.['count'] === 1
      ? 'Respinta 1 recensione.'
      : `Recensioni ${v?.['count'] ?? 0} respinte.`,
  'sidebar.sessionPrDismissReviewPartialFailed': (v) =>
    `${v?.['dismissed'] ?? 0} respinto; ${v?.['failed'] ?? 0} non è riuscito.`,
  'sidebar.sessionPrDismissReviewFailed': 'Ignorazione non riuscita.',
  'sidebar.sessionPrActionCancel': 'Annulla',
  'sidebar.sessionPrMerge': 'Unisci…',
  'sidebar.sessionPrMergeMenu': 'Unisci/Unisci automaticamente…',
  'sidebar.sessionPrMergeFor': (v) => `Unisci PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrMergeTitle': (v) => `Unisci PR #${v?.['number'] ?? ''}`,
  'sidebar.sessionPrMergeDesc':
    "Scegli una strategia di unione consentita dal repository per ottenere questa richiesta pull o gestire l'unione automatica GitHub.",
  'sidebar.sessionPrMergeLoading':
    'Caricamento dello stato di unione della richiesta pull…',
  'sidebar.sessionPrMergeLoadFailed':
    'Impossibile caricare lo stato di unione.',
  'sidebar.sessionPrMergeRetry': 'Riprova',
  'sidebar.sessionPrMergeTerminal':
    'Questa richiesta pull è già unita o chiusa.',
  'sidebar.sessionPrMergeMethodLabel': 'Strategia di fusione',
  'sidebar.sessionPrMergeMethodSquash': 'Schiacciare e unire',
  'sidebar.sessionPrMergeMethodMerge': 'Crea un commit di unione',
  'sidebar.sessionPrMergeMethodRebase': 'Ribasare e unire',
  'sidebar.sessionPrMergeNoMethodsAllowed':
    'Nessun metodo di unione è abilitato per questo repository.',
  'sidebar.sessionPrMergeDraftHint':
    "Le bozze delle richieste pull non possono essere unite o utilizzare l'unione automatica finché non vengono contrassegnate come pronte per la revisione.",
  'sidebar.sessionPrMergeConflictHint':
    "Questa richiesta pull presenta conflitti di unione che devono essere risolti prima dell'unione.",
  'sidebar.sessionPrMergeBlockedHint':
    "Le regole o i controlli di unione non sono ancora soddisfatti. L'unione diretta può essere rifiutata da GitHub; considera invece l'abilitazione dell'unione automatica.",
  'sidebar.sessionPrMergeHeadLabel': (v) => `Testa ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrMergeCommitTitleLabel': 'Titolo del commit (facoltativo)',
  'sidebar.sessionPrMergeCommitTitlePlaceholder':
    "Lasciare vuoto per utilizzare l'impostazione predefinita GitHub",
  'sidebar.sessionPrMergeCommitMessageLabel':
    'Descrizione del commit (facoltativo)',
  'sidebar.sessionPrMergeCommitMessagePlaceholder':
    'Messaggio di commit esteso opzionale…',
  'sidebar.sessionPrMergeNow': 'Unisci adesso',
  'sidebar.sessionPrMerging': 'Fusione…',
  'sidebar.sessionPrMergeSucceeded': 'Richiesta pull unita.',
  'sidebar.sessionPrMergeFailed': 'Impossibile unire la richiesta pull.',
  'sidebar.sessionPrAutoMergeEnabledBadge': (v) =>
    v?.['method']
      ? `Unione automatica abilitata (${v?.['method']})`
      : 'Unione automatica abilitata',
  'sidebar.sessionPrAutoMergeEnable': "Abilita l'unione automatica",
  'sidebar.sessionPrAutoMergeEnabling': "Abilitazione dell'unione automatica…",
  'sidebar.sessionPrAutoMergeEnabledSucceeded': 'Unione automatica abilitata.',
  'sidebar.sessionPrAutoMergeEnableFailed':
    "Impossibile abilitare l'unione automatica.",
  'sidebar.sessionPrAutoMergeDisable': "Disattiva l'unione automatica",
  'sidebar.sessionPrAutoMergeDisabling': 'Disabilitazione…',
  'sidebar.sessionPrAutoMergeDisabledSucceeded':
    'Unione automatica disattivata.',
  'sidebar.sessionPrAutoMergeDisableFailed':
    "Impossibile disattivare l'unione automatica.",
  'sidebar.sessionPrAutoMergeUnavailableHint':
    "L'unione automatica non è abilitata nelle impostazioni di questo repository.",
  'sidebar.sessionPrCiPendingCount': (v) =>
    `Assegni pendenti (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrUnresolvedThreads': (v) =>
    v?.['count'] === 1
      ? '1 thread di revisione non risolto'
      : `${v?.['count'] ?? 0} Discussioni di revisione non risolte`,
  'sidebar.sessionPrUnresolvedThreadsOverflow': (v) =>
    `${v?.['count'] ?? 0}+ thread di revisione non risolti`,
  'sidebar.sessionPrReadyToMerge': "Pronti per l'unione",
  'sidebar.sessionPrBehindBase': 'Ramo dietro la base',
  'sidebar.sessionPrMergeBlocked': 'Bloccato dalle regole di unione',
  'sidebar.sessionPrApproved': 'Approvato',
  'sidebar.sessionPrApprovedCount': (v) => `Approvato (${v?.['count'] ?? 0})`,
  'sidebar.sessionPrApprovedMore': (v) => `+${v?.['count'] ?? 0} altro`,
  'sidebar.sessionPrChangesRequested': 'Modifiche richieste',
  'sidebar.sessionPrReviewRequired': 'Revisione richiesta',
  'sidebar.sessionPrNewComment': 'Nuovo commento',
  'sidebar.sessionPrNewCommentAt': (v) =>
    `Nuovo commento · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrNewCommentBy': (v) =>
    `Nuovo commento di @${v?.['author'] ?? ''}`,
  'sidebar.sessionPrNewCommentByAt': (v) =>
    `Nuovo commento di @${v?.['author'] ?? ''} · ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrCommentsUnavailable': 'Commenti non disponibili',
  'sidebar.sessionPrCommentsSyncedAt': (v) =>
    `Commenti sincronizzati ${v?.['time'] ?? ''}`,
  'sidebar.sessionPrRemoteUpdate': 'Commit remoti aggiornati',
  'sidebar.sessionPrRemoteUpdateSha': (v) => `Testa remota ${v?.['sha'] ?? ''}`,
  'sidebar.sessionPrUpdatedAt': (v) => `${v?.['time'] ?? ''} sincronizzato`,
  'sidebar.sessionPrOtherHeading': 'Altri PR',
  'sidebar.sessionPrCompletedCount': (v) =>
    `PR uniti/chiusi (${v?.['count'] ?? 0})`,
  'sidebar.sessionStackPosition': (v) =>
    `Impilare ${v?.['position'] ?? 0}/${v?.['count'] ?? 0}`,
  'sidebar.sessionStackCurrent': 'attuale',
  'sidebar.sessionStackMember': (v) =>
    `Sessione in pila aperta: ${v?.['name'] ?? ''}`,
  'chatHeader.openStackUpstream': (v) =>
    `Sessione upstream aperta: ${v?.['name'] ?? ''}`,
  'sidebar.stackSync.retarget': 'A monte fusi',
  'sidebar.stackSync.stale': 'Base dietro',
  'sidebar.stackSync.blocked': 'Bloccato a monte',
  'sidebar.stackSync.action': 'Sincronizzazione con upstream',
  'sidebar.stackSync.target': (v) =>
    `Sessione downstream: ${v?.['name'] ?? ''}`,
  'sidebar.stackSync.summaryMerged': (v) =>
    `PR #${v?.['number'] ?? ''} unito. Il ramo a valle ha bisogno di una nuova base e di un PR riorientato.`,
  'sidebar.stackSync.summaryStale': (v) =>
    `La testa a monte ${v?.['sha'] ?? ''} è davanti alla base a valle.`,
  'sidebar.stackSync.summaryBlocked':
    'Il monte è bloccato. Risolvilo prima di sincronizzare il downstream.',
  'sidebar.stackSync.confirm': 'Invia richiesta di sincronizzazione',
  'sidebar.stackSync.cancel': 'Annulla',
  'sidebar.stackSync.sending': 'Invio…',
  'sidebar.stackSync.sent': 'Richiesta di sincronizzazione inviata',
  'sidebar.stackSync.failed': (v) =>
    `Invio non riuscito: ${v?.['error'] ?? ''}`,
  'sidebar.stackSync.refused': 'non accettato; riprovare tra un attimo',
  'sidebar.stackSync.close': 'Chiudi',
  'sidebar.loadMoreSessions': 'Carica altro',
  'sidebar.loadingMoreSessions': 'Caricamento altro…',
  'sidebar.loadMoreFailed':
    'Impossibile caricare più sessioni. Fare clic per riprovare.',
  'daemon.pauseRefresh': "Metti in pausa l'aggiornamento",
  'daemon.resumeRefresh': "Riprendi l'aggiornamento",
  'daemon.autoRefreshPaused': 'Aggiornamento automatico in pausa',
  'daemon.copyDiagnostics': 'Copia la diagnostica',
  'daemon.diagnosticsCopied': 'Copiato',
  'sidebar.daemonStatusSummary': (v) =>
    `Stato del daemon: ${v?.['status'] ?? ''} (${itPlural(v?.['count'], 'problema', 'problemi')})`,
  'sidebar.daemonStatusLevelOnly': (v) =>
    `Stato del daemon: ${v?.['status'] ?? ''}`,
  'oauthSession.title': 'Sessioni di accesso OAuth',
  'oauthSession.description':
    'Sessioni del browser con accesso emesse tramite OAuth di terze parti.',
  'oauthSession.signedInAs': 'Registrato come',
  'oauthSession.viaBearer':
    'Questa scheda è autenticata con un token al portatore. Le sessioni attive del browser OAuth sono elencate di seguito.',
  'oauthSession.currentDevice': 'Sessione corrente',
  'oauthSession.signOut': 'Esci',
  'oauthSession.signOutOthers': 'Esci dalle altre sessioni',
  'oauthSession.revoke': 'Revocare',
  'oauthSession.noSessions': 'Nessuna sessione del browser OAuth attiva.',
  'oauthSession.actionFailed': 'Impossibile aggiornare le sessioni OAuth.',
  'oauthSession.provider': 'Provider',
  'oauthSession.expiresAt': 'Scade',
  'daemon.connection.change': 'Cambia connessione',
  'daemon.connection.hide': 'Nascondere',
  'daemon.config.title': 'Configurazione e funzionalità',
  'daemon.config.authRequired': 'Autenticazione richiesta',
  'daemon.config.tokenConfigured': 'Gettone configurato',
  'daemon.config.oauthEnabled': 'Accesso OAuth',
  'daemon.config.authNone': 'Autenticazione facoltativa',
  'daemon.config.featuresCount': (v) =>
    v?.['count'] === 1
      ? '1 caratteristica'
      : `Caratteristiche di ${v?.['count'] ?? 0}`,
  'daemon.memory.title': 'Memoria e pressione',
  'daemon.memory.pressure': 'Pressione delle radici',
  'daemon.memory.pressure.normal': 'Normale',
  'daemon.memory.pressure.soft': 'Morbido',
  'daemon.memory.pressure.hard': 'Difficile',
  'daemon.memory.pressure.critical': 'Critico',
  'daemon.memory.source.rss': 'RSS',
  'daemon.memory.source.heap': 'Mucchio V8',
  'daemon.memory.source.unknown': 'base sconosciuta',
  'daemon.memory.mode.observe': 'osservare',
  'daemon.memory.mode.off': 'spento',
  'daemon.memory.mainProcess': 'Processo principale (RSS/heap)',
  'daemon.memory.hostMemory': 'Memoria di sistema',
  'daemon.memory.hostScope.cgroup': 'contenitore cgroup',
  'daemon.memory.hostScope.host': 'ospite',
  'daemon.memory.hostScope.daemon_tree': 'albero del daemon',
  'daemon.memory.acpChildren': 'ACP bambini RSS',
  'daemon.memory.childrenNone': 'Nessuno (0 attivi)',
  'daemon.memory.childrenNotSampled': (v) =>
    `Non campionato (0/${v?.['active'] ?? 0} attivo)`,
  'daemon.memory.sampledCoverage': (v) =>
    `${v?.['sampled'] ?? 0}/${v?.['active'] ?? 0} campionato`,
  'daemon.memory.childHeapPeak':
    "Picco dell'heap secondario (vecchia generazione/live set)",
  'daemon.memory.heapReportedCoverage': (v) =>
    `${v?.['reported'] ?? 0}/${v?.['sampled'] ?? 0} segnalato`,
  'daemon.memory.noMajorGc': 'nessun GC importante ancora',
  'daemon.memory.childMajorGc':
    'GC principale figlio (conteggio massimo/tempo massimo)',
  'daemon.memory.budgetSource.flag': 'configurato',
  'daemon.memory.budgetSource.derived': 'derivato',
  'daemon.memory.availableSource.constrained': 'limite cgroup',
  'daemon.memory.availableSource.host': 'ospite',
  'daemon.memory.childHeapMode.off': 'spento',
  'daemon.memory.childHeapMode.observe': 'osservare',
  'daemon.memory.childHeapMode.admit': 'ammettere',
  'daemon.memory.childHeapMode.enforce': 'applicare',
  'daemon.memory.unclassifiedSpaces': (v) =>
    `Spazi heap non classificati: ${v?.['spaces'] ?? ''}`,
  'daemon.memory.budget': 'Budget (effettivo/disponibile)',
  'daemon.memory.childHeapPolicy': "Politica sull'heap figlio",
  'daemon.memory.maxConcurrentChildren': 'Numero massimo di figli simultanei',
  'daemon.memory.perChildCeiling': 'Massimale di heap per figlio',
  'daemon.memory.childRefusals': 'Rifiuto di spawn di bambini',
  'daemon.memory.notModeled': 'non modellato',
  'daemon.memory.insufficientMemory':
    'Memoria insufficiente per modellare la partizione heap figlio; la nuova generazione di bambini ACP potrebbe essere rifiutata.',
  'daemon.transport.streamBreakdown': 'Suddivisione del flusso',
  'daemon.transport.bySurface': 'Per superficie',
  'daemon.transport.byListener': 'Per ascoltatore',
  'daemon.runtime.nativeScanner': 'Scanner nativo',
  'daemon.runtime.nativeScannerAvailable': 'nativo attivo',
  'daemon.runtime.nativeScannerDisabled': 'disabilitato',
  'daemon.runtime.nativeScannerFallback': 'Ripiego JS',
  'daemon.runtime.nativeScannerRetired': 'Fallback JS (ritirato)',
  'daemon.runtime.nativeScannerNotShipped':
    'Scanner JS (non fornito per la piattaforma)',
  'daemon.runtime.channelWorkerChannels': 'Canali collegati',
  'daemon.workspaces.titleCount': (v) =>
    `Aree di lavoro (${v?.['count'] ?? 0})`,
  'daemon.workspaces.primary': 'Primario',
  'daemon.workspaces.trusted': 'Fidato',
  'daemon.workspaces.untrusted': 'Non attendibile',
  'daemon.channelWorkers.titleCount': (v) =>
    `Operatori del canale (${v?.['count'] ?? 0})`,
  'daemon.full.logsAndStartup.title': 'Registrazione e avvio',
  'daemon.full.logs.title': 'Registrazione del daemon',
  'daemon.full.startup.title': 'Avvio',
  'daemon.full.logs.health': 'Registra la salute',
  'daemon.full.logs.degraded': 'Degradato',
  'daemon.full.logs.mode': 'Modalità di registro',
  'daemon.full.logs.path': 'Percorso del registro',
  'daemon.full.logs.dropped': 'Eliminati (record/byte)',
  'daemon.full.logs.issues': 'Problemi di registro',
  'daemon.full.startup.processToListen': 'Processo per ascoltare',
  'daemon.full.startup.serveToListen': 'Servire init per ascoltare',
  'daemon.full.startup.preheat': 'ACP preriscaldamento',
  'daemon.full.session.model': 'Modello',
  'daemon.full.session.approval': 'Approvazione',
  'daemon.full.session.eventRing': "Anello dell'evento",
  'daemon.full.session.evicted': (v) => `${v?.['count'] ?? 0} sfrattato`,
  'daemon.full.session.journalCap': 'Tappo del diario',
  'daemon.full.session.lastSeen': "Visto l'ultima volta",
  'daemon.relative.justNow': 'proprio adesso',
  'daemon.relative.secondsAgo': (v) => `${v?.['value'] ?? 0}s fa`,
  'daemon.relative.minutesAgo': (v) => `${v?.['value'] ?? 0}m fa`,
  'daemon.relative.hoursAgo': (v) => `${v?.['value'] ?? 0}h fa`,
  'daemon.relative.daysAgo': (v) => `${v?.['value'] ?? 0}d fa`,
  'settings.label.ui.fontSize': 'Dimensione del carattere',
  'settings.description.ui.fontSize':
    "Regola la dimensione del testo tra messaggi, compositore, barra laterale e terminale senza ingrandire l'intera pagina.",
  'fontScale.groupLabel': 'Opzioni per la dimensione del carattere',
  'fontScale.option.system': 'Sistema',
  'fontScale.option.system.detail': 'Segui il navigatore',
  'fontScale.option.standard': 'Standard',
  'fontScale.option.large': 'Grande',
  'fontScale.option.xlarge': 'Molto grande',
  'fontScale.option.xxlarge': 'Il più grande',
  'fontScale.embeddedSystemHint':
    'La vista incorporata non legge la dimensione del carattere della pagina host; Il sistema rimane al 100%.',
  'fontScale.preview.label': 'Anteprima dal vivo',
  'fontScale.preview.heading': 'Titoli di conversazione leggibili',
  'fontScale.preview.body':
    "Il testo del corpo e l'interlinea si adattano insieme in modo che le risposte lunghe rimangano chiare e comode da leggere.",
  'fontScale.preview.meta': 'Aggiornato proprio ora · Didascalia secondaria',
  'fontScale.quick.label': 'Dimensione del testo',
  'fontScale.quick.decrease': 'Diminuisci la dimensione del carattere',
  'fontScale.quick.increase': 'Aumenta la dimensione del carattere',
  'fontScale.quick.current': (v) =>
    `Dimensione carattere corrente: ${v?.['label'] ?? ''} (${v?.['percent'] ?? '100%'})`,
  'fontScale.quick.cycle': (v) =>
    `Dimensione carattere: ${v?.['label'] ?? ''} (${v?.['percent'] ?? '100%'}). Fare clic per passare a ${v?.['next'] ?? ''}`,
  'hooks.manage': 'Gestisci gli hook',
  'hooks.disableThis': 'Disabilita questo hook',
  'workspaceHooks.title': 'Hook',
  'workspaceHooks.loading': 'Caricamento hook…',
  'workspaceHooks.empty': 'Nessun hook configurato per questo area di lavoro.',
  'workspaceHooks.enabled': 'Attivo',
  'workspaceHooks.disabled': 'Disattivato',
  'workspaceHooks.allDisabled': 'Disabilita tutti gli hook',
  'workspaceHooks.restartNote':
    'Riavviare il daemon affinché le modifiche a questa impostazione abbiano effetto nelle sessioni esistenti.',
  'workspaceHooks.systemLocked':
    'Gestito dalle impostazioni di sistema. Sola lettura.',
  'workspaceHooks.ambiguous':
    'Più voci condividono questa chiave. Modifica invece il file delle impostazioni.',
  'workspaceHooks.reason.bareMode': 'Modalità nuda',
  'workspaceHooks.reason.safeMode': 'Modalità provvisoria',
  'workspaceHooks.reason.allHooksDisabled': 'Tutti gli hook disabilitati',
  'workspaceHooks.reason.untrusted': 'Area di lavoro non attendibile',
  'workspaceHooks.reason.pendingApproval': 'In attesa di approvazione',
  'workspaceHooks.reason.rejected': 'Approvazione negata',
  'workspaceHooks.reason.registryDisabled': 'Disabilitato nel registro',
  'workspaceHooks.reason.settingsDisabled': 'Disabilitato nelle impostazioni',
  'workspaceHooks.reason.autoMuted':
    'Disattivato automaticamente dopo i guasti',
  'workspaceHooks.reloadIncomplete':
    'Le modifiche sono state salvate, ma non tutte le sessioni attive le hanno ricaricate.',
  'workspaceHooks.writesUnavailable':
    'Le modifiche agli hook non sono disponibili su questo daemon (sola lettura).',
  'workspaceHooks.untrustedWriteNote':
    "L'area di lavoro non è attendibile; le modifiche agli hook dell'ambito del progetto sono disabilitate.",
  'workspaceHooks.masterScope': (v) =>
    `Campo di applicazione: ${v?.scope ?? ''}`,
  'workspaceHooks.brokenBanner': (v) =>
    `${v?.count ?? 0} hook con errori rilevabili staticamente (eseguibile o script mancante, oppure percorso di un’altra piattaforma).`,
  'workspaceHooks.partialSave':
    "Alcune modifiche al hook sono state salvate, ma un altro ambito non è riuscito. Controlla l'elenco aggiornato prima di riprovare.",
  'workspaceHooks.disableAllBroken': 'Disabilita tutti i hook rotti',
  'workspaceHooks.bulkScopeNote':
    "Gli hook di sessione non sono voci di impostazioni; l'azione collettiva li lascia intatti.",
  'workspaceHooks.actionFailed': 'Impossibile salvare la modifica dei hook.',
  'workspaceHooks.filter.all': 'Tutti',
  'workspaceHooks.filter.broken': 'Rotto',
  'workspaceHooks.filter.disabled': 'Disattivato',
  'workspaceHooks.healthOk': 'OK',
  'workspaceHooks.healthWarning': 'Avviso',
  'workspaceHooks.healthBroken': 'Rotto',
  'workspaceHooks.health.missing_executable': 'Eseguibile non trovato',
  'workspaceHooks.health.missing_script': 'Script non trovato',
  'workspaceHooks.health.platform_path_mismatch':
    "Il percorso ha come target un'altra piattaforma",
  'workspaceHooks.health.legacy_ms_timeout':
    'Il timeout assomiglia ai millisecondi legacy',
  'workspaceHooks.disabledByKey': 'Disabilitato nelle impostazioni',
  'workspaceHooks.enable': 'Abilita hook',
  'workspaceHooks.disable': 'Disabilita hook',
  'workspaceHooks.reinjectNote':
    "Memorizzato in hooks.disabled in modo che rimanga disabilitato anche se strumenti esterni reiniettano l'hook.",
  'workspaceHooks.delete': 'Elimina',
  'workspaceHooks.deleteTitle': 'Eliminare questo hook?',
  'workspaceHooks.deleteDescription': (v) =>
    `Ciò rimuove permanentemente il hook dalle impostazioni. Campo di applicazione: ${v?.scope ?? ''}.`,
  'workspaceHooks.deleteCancel': 'Annulla',
  'workspaceHooks.deleteConfirm': 'Elimina dalle impostazioni',
  'workspaceHooks.emptyFiltered': 'Nessun hook corrisponde a questo filtro.',
  'careMode.title': 'Modalità di cura',
  'careMode.description':
    'Preimpostazione adatta agli anziani con un clic: testo più grande, contrasto più elevato, pulsanti più grandi, input vocale prominente e azioni dei messaggi sempre visibili.',
  'careMode.statusOn': 'Attivo',
  'careMode.statusOff': 'Disattivato',
  'careMode.toggleAria': 'Attiva/disattiva la modalità Assistenza',
  'careMode.quickLabelOn': 'Modalità cura: attiva',
  'careMode.quickLabelOff': 'Modalità di cura',
  'careMode.quickActionTurnOff': 'Disattiva la modalità Assistenza',
  'careMode.quickActionTurnOn': 'Attiva la modalità Assistenza',
  'careMode.feature.largeText': 'Testo e spaziatura grandi',
  'careMode.feature.highContrast': 'Contrasto elevato',
  'careMode.feature.largeTargets': 'Pulsanti grandi',
  'careMode.feature.visibleActions': 'Azioni sempre visibili',
  'spreadsheet.inspectorLabel': 'Dettagli della cella',
  'spreadsheet.formulaBarPlaceholder':
    'Seleziona una cella per controllarne il valore o la formula',
  'spreadsheet.cellAddress': (v) => `Cella ${v?.['address'] ?? ''}`,
  'spreadsheet.formulaLabel': 'Formula',
  'spreadsheet.valueLabel': 'Valore',
  'spreadsheet.emptyCell': 'Cella vuota',
  'spreadsheet.copyValue': 'Copia valore',
  'spreadsheet.copyFormula': 'Copia formula',
  'spreadsheet.copied': 'Copiato',
  'spreadsheet.expandCell': 'Espandi cella',
  'spreadsheet.cellDetailTitle': (v) => `Cella ${v?.['address'] ?? ''}`,
  'spreadsheet.resizeColumn': (v) =>
    `Ridimensiona la colonna ${v?.['column'] ?? ''}`,
  'spreadsheet.clearSelection': 'Cancella selezione',
  'csv.viewMode': 'Modalità di visualizzazione',
  'csv.viewTable': 'Tavolo',
  'csv.viewSource': 'Fonte',
  'csv.firstRowHeader': 'Riga di intestazione',
  'csv.searchPlaceholder': 'Filtra righe…',
  'csv.clearSearch': 'Cancella filtro',
  'csv.copyTable': 'Copia tabella',
  'csv.rowCount': (v) => itPlural(v?.['count'], 'riga', 'righe'),
  'csv.filteredRowCount': (v) =>
    `${v?.['matched'] ?? 0} / ${itPlural(v?.['total'], 'riga', 'righe')}`,
  'csv.noMatches': 'Nessuna riga corrisponde al filtro corrente.',
  'csv.empty': 'Questo file è vuoto.',
  'csv.tooLarge':
    "L'anteprima della tabella supporta file CSV/TSV fino a 10 MiB. Scarica l'originale per aprirlo.",
  'csv.sourceTooLarge':
    "La vista Sorgente supporta file fino a 4 MiB. Rimani in visualizzazione tabella o scarica l'originale.",
  'csv.truncatedCells': (v) =>
    `Anteprima limitata alle celle ${v?.['cells'] ?? 0}. Scarica l'originale per tutti i contenuti.`,
  'csv.truncatedColumns': (v) =>
    `Anteprima limitata alle colonne ${v?.['columns'] ?? 0}. Scarica l'originale per tutti i contenuti.`,
  'csv.truncatedRows': (v) =>
    `Anteprima limitata alle righe ${v?.['rows'] ?? 0}. Scarica l'originale per tutti i contenuti.`,
  'csv.sortColumn': (v) => `Ordina per ${v?.['column'] ?? ''}`,
  'csv.tableRegion': (v) => `Anteprima della tabella di ${v?.['name'] ?? ''}`,
  'markdownTable.controls.clearAllFilters': 'Cancella tutti i filtri',
  'markdownTable.controls.clearAllFiltersAria': (v) =>
    `Cancella ${itPlural(v?.['count'], 'filtro attivo', 'filtri attivi')}`,
  'markdownTable.controls.searchPlaceholder': 'Cerca nella tabella...',
  'markdownTable.controls.searchLabel': 'Tabella di ricerca',
  'markdownTable.controls.clearSearch': 'Cancella ricerca tabella',
  'markdownTable.controls.emptySearch':
    'Nessuna riga corrisponde alla ricerca.',
  'sessionsOverview.modelColumn': 'Modello',
  'sessionsOverview.selectGroup': 'Seleziona gruppo',
  'sessionsOverview.model.all': 'Tutti i modelli',
  'sessionsOverview.model.channels': 'Tutti i canali',
  'sessionsOverview.model.refresh': 'Aggiorna modelli',
  'sessionsOverview.model.loading': 'Caricamento modelli…',
  'sessionsOverview.model.switch': 'Cambia modello',
  'sessionsOverview.model.hint':
    'Verranno scambiate solo le sessioni pronte. Il tuo modello predefinito rimane lo stesso. Non verrà inviata alcuna richiesta.',
  'sessionsOverview.model.target': 'Modello e canale target',
  'sessionsOverview.model.choose': 'Scegli un obiettivo',
  'sessionsOverview.model.unknown': 'Sconosciuto',
  'sessionsOverview.model.apply': 'Applica',
  'sessionsOverview.model.retry': 'Nuovo tentativo fallito',
  'sessionsOverview.model.running': 'Cambio…',
  'sessionsOverview.model.ready': 'Pronto',
  'sessionsOverview.model.busy': 'Saltato: occupato',
  'sessionsOverview.model.offline': 'Saltato: offline',
  'sessionsOverview.model.unsupported': 'Saltato: non supportato',
  'sessionsOverview.model.unavailable': 'Saltato: non disponibile',
  'sessionsOverview.model.unchanged': 'Già selezionato',
  'sessionsOverview.model.failed': 'Non riuscito',
  'sessionsOverview.model.pending': 'Non ancora confermato',
  'sessionsOverview.model.applied': 'Applicato',
  'sessionsOverview.model.changed': 'Saltato: sessione occupata o modificata',
  'sessionsOverview.status.error': 'Errore',
  'sessionsOverview.filter.error': 'Errori',
  'sessionsOverview.filter.background': 'Sfondo',
  'sessionsOverview.filter.prAttention': 'Le PR hanno bisogno di azione',
  'sessionsOverview.filter.prMerged': 'PR fusa',
  'sessionsOverview.groupByParent': 'Sottosessioni di gruppo',
  'sessionsOverview.groupByParentHint':
    "Ripiega le sottosessioni sotto la sessione principale all'interno di ogni area di lavoro",
  'sessionsOverview.expandGroup': (v) =>
    `Espandi le sottosessioni per ${v?.['name'] ?? ''}`,
  'sessionsOverview.collapseGroup': (v) =>
    `Comprimi le sottosessioni per ${v?.['name'] ?? ''}`,
  'sessionsOverview.childCount': (v) =>
    itPlural(v?.['count'], 'sottosessione', 'sottosessioni'),
  'sessionsOverview.childAttentionCount': (v) =>
    `${v?.['count'] ?? 0} in attesa`,
  'sessionsOverview.childErrorCount': (v) =>
    itPlural(v?.['count'], 'errore', 'errori'),
  'sessionsOverview.childRunningCount': (v) =>
    `${v?.['count'] ?? 0} in esecuzione`,
  'sessionsOverview.childBackgroundCount': (v) => `Sfondo ${v?.['count'] ?? 0}`,
  'sessionsOverview.childPrAttentionCount': (v) =>
    `${v?.['count'] ?? 0} Avviso PR`,
  'sessionsOverview.subsessionBadge': 'Sottosessione',
  'sessionsOverview.progress.queued': (v) => `+${v?.['count'] ?? 0} in coda`,
  'sessionsOverview.progress.background': 'Sfondo',
  'sessionsOverview.progress.prConflict': 'Conflitto di pubbliche relazioni',
  'sessionsOverview.progress.prFailingCi': (v) =>
    Number(v?.['count'] ?? 0) > 1 ? `Guasto CI (${v?.['count']})` : 'CI guasto',
  'sessionsOverview.progress.prChangesRequested': 'Modifiche richieste',
  'sessionsOverview.progress.prUnresolvedThreads': (v) =>
    `${v?.['count'] ?? 0} irrisolto`,
  'sessionsOverview.progress.prBehind': 'Ramo dietro',
  'sessionsOverview.progress.prBlocked': 'Unione bloccata',
  'sessionsOverview.progress.prReady': "Pronti per l'unione",
  'sessionsOverview.progress.prPendingCi': 'CI in esecuzione',
  'sessionsOverview.progress.prMerged': 'PR fusa',
  'sessionsOverview.stopTurn': 'Smettere di girare',
  'sessionsOverview.stopTurnHint':
    'Annulla il turno attivo per questa sessione',
  'sessionsOverview.bulkStop': 'Smettere di girare',
  'sessionsOverview.bulkStopCount': (v) => `Arresto (${v?.['count'] ?? 0})`,
  'sessionsOverview.bulkStopHint': (v) =>
    `Annulla le turni attive per ${itPlural(v?.['count'], 'sessione selezionata', 'sessioni selezionate')}`,
  'sessionsOverview.confirmStopTitle': 'Interrompere il turno attivo?',
  'sessionsOverview.confirmStop': (v) =>
    `Annullare il turno attivo in "${v?.['name'] ?? ''}"? La sessione e la sua cronologia verranno conservate.`,
  'sessionsOverview.confirmStopBulkTitle': (v) =>
    `Arrestare ${itPlural(v?.['count'], 'sessione attiva', 'sessioni attive')}?`,
  'sessionsOverview.confirmStopBulk': (v) =>
    `Annullare le turni attive in ${itPlural(v?.['count'], 'sessione selezionata', 'sessioni selezionate')}? Le loro sessioni e la cronologia verranno conservate.`,
  'sessionsOverview.stopFailed': 'Impossibile interrompere la turno',
  'sessionsOverview.stopPartialFailure': (v) =>
    `Arrestate ${v?.['succeeded'] ?? 0} delle sessioni ${v?.['total'] ?? 0}; ${v?.['failed'] ?? 0} fallito (${v?.['details'] ?? ''})`,
  'sessionsOverview.stopBatchFailed': (v) =>
    `Impossibile arrestare ${itPlural(v?.['failed'], 'sessione', 'sessioni')} (${v?.['details'] ?? ''})`,
  'sessionsOverview.releaseSession': 'Sessione di rilascio',
  'sessionsOverview.releaseSessionHint':
    'Scarica questa sessione inattiva dalla memoria del daemon e libera il suo slot ACP (la cronologia rimane sul disco)',
  'sessionsOverview.bulkRelease': 'Pubblicazione',
  'sessionsOverview.bulkReleaseCount': (v) => `Rilascio (${v?.['count'] ?? 0})`,
  'sessionsOverview.bulkReleaseHint': (v) =>
    `Scarica ${itPlural(v?.['count'], 'sessione caricata inattiva', 'sessioni caricate inattive')} dalla memoria del daemon negli slot ACP liberi`,
  'sessionsOverview.confirmReleaseTitle': 'Rilasciare la sessione inattiva?',
  'sessionsOverview.confirmRelease': (v) =>
    `Scaricare "${v?.['name'] ?? ''}" dalla memoria del daemon e liberare il suo slot ACP? La cronologia persistente rimane sul disco e può essere riaperta in seguito.`,
  'sessionsOverview.confirmReleaseBulkTitle': (v) =>
    `Rilascia ${itPlural(v?.['count'], 'sessione inattiva', 'sessioni inattive')}?`,
  'sessionsOverview.confirmReleaseBulk': (v) =>
    `Scaricare ${itPlural(v?.['count'], 'sessione inattiva selezionata', 'sessioni inattive selezionate')} dalla memoria del daemon e liberare gli slot ACP? La cronologia persistente rimane sul disco.`,
  'sessionsOverview.releaseFailed': 'Impossibile rilasciare la sessione',
  'sessionsOverview.releasePartialFailure': (v) =>
    `Rilasciato ${v?.['succeeded'] ?? 0} delle sessioni ${v?.['total'] ?? 0}; ${v?.['failed'] ?? 0} fallito (${v?.['details'] ?? ''})`,
  'sessionsOverview.releaseBatchFailed': (v) =>
    `Impossibile rilasciare ${itPlural(v?.['failed'], 'sessione', 'sessioni')} (${v?.['details'] ?? ''})`,
  'sessionsOverview.ambiguousSessionUnavailable':
    "Non disponibile mentre un'altra area di lavoro ha una sessione live con lo stesso ID.",
  'sessionsOverview.sidePanelToggle': 'Pannello laterale',
  'sessionsOverview.sidePanelToggleHint':
    'Apri le sessioni cliccate in un pannello laterale senza uscire dalla panoramica',
  'sessionsOverview.sidePaneRegion': 'Pannello laterale della sessione',
  'sessionsOverview.sidePaneBack': 'Torna alla panoramica',
  'sessionsOverview.sidePaneClose': 'Chiudere il pannello laterale',
  'sessionsOverview.sidePaneOpenFull': 'Apri lo schermo intero',
  'sessionsOverview.sidePaneOpenNewTab': 'Apri in una nuova scheda',
  'sessionsOverview.sidePanePrevious': 'Sessione precedente (Alt+↑)',
  'sessionsOverview.sidePaneNext': 'Sessione successiva (Alt+↓)',
  'sessionsOverview.sidePaneResize':
    'Ridimensiona la panoramica della sessione e il pannello laterale',
  'sessionsOverview.sidePaneError':
    'Impossibile eseguire il rendering della sessione',
  'sessionsOverview.sidePaneArchivedNotice':
    'Questa sessione è stata archiviata.',
  'sessionsOverview.fleet.providerFilterLabel': 'Filtra per origine sessione',
  'sessionsOverview.fleet.provider.all': 'Tutti',
  'sessionsOverview.fleet.provider.local': 'Locale',
  'sessionsOverview.fleet.provider.managed': 'Gestito',
  'sessionsOverview.fleet.attentionCountLabel': (v) =>
    `${v?.['count'] ?? 0} necessita di attenzione`,
  'sessionsOverview.fleet.localSectionTitle': 'Sessioni del daemon locale',
  'sessionsOverview.fleet.managedSectionTitle': "Sessioni dell'agente gestito",
  'sessionsOverview.fleet.providerBadge.local': 'Locale',
  'sessionsOverview.fleet.providerBadge.managed': 'Gestito',
  'sessionsOverview.fleet.pendingQueueTitle': (v) =>
    `Approvazioni e domande gestite (${v?.['count'] ?? 0})`,
  'sessionsOverview.fleet.pendingApprovalBadge': "Necessaria l'approvazione",
  'sessionsOverview.fleet.pendingQuestionBadge': 'Domanda',
  'sessionsOverview.fleet.childSessionBadge': 'Sottoattività',
  'sessionsOverview.fleet.respondAction': 'Rispondere',
  'sessionsOverview.fleet.openAction': 'Apri',
  'sessionsOverview.fleet.noWorkspace': 'Nessuno area di lavoro gestito',
  'sessionsOverview.fleet.worktreeLabel': 'Albero di lavoro',
  'sessionsOverview.fleet.worktreeState.preparing': 'Preparazione',
  'sessionsOverview.fleet.worktreeState.failed': 'Non riuscito',
  'sessionsOverview.fleet.worktreeState.blocked': 'Bloccato',
  'sessionsOverview.fleet.worktreeState.removing': 'Rimozione',
  'sessionsOverview.fleet.worktreeState.removed': 'RIMOSSO',
  'sessionsOverview.fleet.sharedGitBadge':
    'Git locale condiviso (sola lettura)',
  'sessionsOverview.fleet.sharedGitDirty': (v) =>
    `${v?.count ?? 0} modifiche senza commit`,
  'sessionsOverview.fleet.sharedGitAhead': (v) =>
    `+${v?.['count'] ?? 0} avanti`,
  'sessionsOverview.fleet.sharedGitBehind': (v) =>
    `-${v?.['count'] ?? 0} dietro`,
  'sessionsOverview.fleet.readOnlyPrHint':
    'PR di sola lettura abbinato dal ramo locale condiviso',
  'sessionsOverview.fleet.tasks.childAgents': (v) =>
    itPlural(v?.['count'], 'agente figlio', 'agenti figli'),
  'sessionsOverview.fleet.tasks.backgroundShells': (v) =>
    itPlural(v?.['count'], 'shell in background', 'shell in background'),
  'sessionsOverview.fleet.tasks.monitors': (v) =>
    itPlural(v?.['count'], 'monitoraggio', 'monitoraggi'),
  'sessionsOverview.fleet.tasks.workflows': (v) =>
    itPlural(v?.['count'], 'workflow', 'workflow'),
  'sessionsOverview.fleet.tasks.automationRuns': (v) =>
    itPlural(v?.['count'], 'esecuzione automatica', 'esecuzioni automatiche'),
  'sessionsOverview.fleet.tasks.channelDeliveries': (v) =>
    itPlural(v?.['count'], 'invio al canale', 'invii ai canali'),
  'sessionsOverview.fleet.tasks.other': (v) =>
    itPlural(v?.['count'], 'attività', 'attività'),
  'sessionsOverview.fleet.tasks.failed': (v) =>
    `${v?.['count'] ?? 0} non è riuscito`,
  'sessionsOverview.fleet.tasks.expand': (v) =>
    `Mostra attività (${v?.['count'] ?? 0})`,
  'sessionsOverview.fleet.tasks.collapse': 'Nascondi attività',
  'sessionsOverview.fleet.tasks.stopRequested': 'Fermarsi',
  'sessionsOverview.fleet.tasks.openChild': 'Visualizza bambino',
  'sessionsOverview.fleet.tasks.more': (v) =>
    `+${itPlural(v?.['count'], 'altra attività', 'altre attività')}`,
  'sessionsOverview.fleet.tasksUnknown': 'Attività non selezionate',
  'sessionsOverview.fleet.tasksTruncated': 'Altre attività non caricate',
  'sessionsOverview.fleet.enrichmentNotice': (v) =>
    `${v?.['count'] ?? 0} Le sessioni gestite non rientravano nel budget del controllo attività; lo stato delle loro attività è sconosciuto.`,
  'sessionsOverview.fleet.activity.runningTool': (v) =>
    `In esecuzione: ${v?.['name'] ?? ''}`,
  'sessionsOverview.fleet.loading': 'Caricamento sessioni gestite…',
  'sessionsOverview.fleet.empty': 'Nessuna sessione gestita attiva.',
  'sessionsOverview.fleet.noMatches':
    'Nessuna sessione gestita corrisponde al filtro corrente.',
  'sessionsOverview.fleet.loadFailed':
    'Impossibile caricare le sessioni gestite',
  'sessionsOverview.fleet.retry': 'Riprova',
  'sessionsOverview.fleet.partialWarning': (v) =>
    `Alcuni segnali della flotta gestita non sono disponibili (${v?.['details'] ?? ''}).`,
  'sessionsOverview.fleet.partialSignal.workspaces':
    'elenco delle aree di lavoro',
  'sessionsOverview.fleet.partialSignal.worktrees': "stato dell'worktree",
  'sessionsOverview.fleet.partialSignal.actions': 'azioni in sospeso',
  'sessionsOverview.fleet.partialSignal.tasks': 'elenco attività',
  'sessionsOverview.fleet.partialSignal.activity': 'attività dello strumento',
  'sessionsOverview.fleet.partialSignal.localGit': 'git locale condiviso',
  'sessionsOverview.fleet.truncatedNotice': (v) =>
    `Visualizzazione delle prime sessioni gestite attive ${v?.['count'] ?? 0}.`,
  'transcriptTooLarge.title':
    'La cronologia delle sessioni è troppo grande per essere aperta',
  'transcriptTooLarge.description':
    "La cronologia di questa sessione supera il limite di indicizzazione del daemon, quindi non può essere aperta così com'è.",
  'transcriptTooLarge.sizeCaption':
    'Limite di dimensione/indicizzazione della cronologia',
  'transcriptTooLarge.measuredSizeCaption': 'Dimensione/limite misurato',
  'transcriptTooLarge.compact': 'Compatta senza perdite e riapri',
  'transcriptTooLarge.compacting': 'Compattazione…',
  'transcriptTooLarge.compacted': (v) =>
    `Compattato: ${v?.['before'] ?? ''} → ${v?.['after'] ?? ''}. Riapertura…`,
  'transcriptTooLarge.alreadyCompact':
    'Questa sessione non dispone di snapshot ridondanti recuperabili automaticamente e supera comunque il limite di indicizzazione.',
  'transcriptTooLarge.busy':
    'Questa sessione è attualmente scritta da un altro client. Riprova a breve.',
  'transcriptTooLarge.notFound': 'La sessione non esiste più sul daemon.',
  'transcriptTooLarge.failed': (v) =>
    `Compattazione non riuscita: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.reopenFailed': (v) =>
    `Riapertura non riuscita: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.retry': 'Riprova',
  'transcriptTooLarge.reopen': 'Prova a riaprire',
  'transcriptTooLarge.upgradeHint':
    'Questo daemon non supporta la compattazione in linea. Aggiorna il daemon o scarica la trascrizione di seguito e continua offline.',
  'transcriptTooLarge.download': 'Scarica la trascrizione',
  'transcriptTooLarge.downloading': 'Download in corso...',
  'transcriptTooLarge.downloadFailed': (v) =>
    `Download non riuscito: ${v?.['reason'] ?? ''}`,
  'transcriptTooLarge.transientHint':
    "L'indicizzazione è temporaneamente non disponibile; la riapertura potrebbe avere successo.",
  'worktreeOps.filter.label': 'Filtra worktree',
  'worktreeOps.filter.all': 'Tutti',
  'worktreeOps.filter.safe': 'Sicuro da rimuovere',
  'worktreeOps.filter.terminalPr': 'PR unito/chiuso',
  'worktreeOps.filter.noSession': 'Nessuna sessione',
  'worktreeOps.filter.clean': 'Pulito',
  'worktreeOps.filter.dirty': 'Sporco',
  'worktreeOps.filter.stale7d': 'Inattivo >7 giorni',
  'worktreeOps.filter.stale7dHint':
    "In base al timestamp dell'attività della sessione collegata più recente",
  'worktreeOps.filter.empty': 'Nessun worktree corrisponde a questo filtro.',
  'worktreeOps.badge.mergedPr': 'PR fusa',
  'worktreeOps.badge.closedPr': 'PR chiuso',
  'worktreeOps.badge.runningSession': 'Sessione di esecuzione',
  'worktreeOps.badge.stale7d': 'Inattivo >7 giorni',
  'worktreeOps.badge.safe': 'Sicuro',
  'worktreeOps.select.rowLabel': (v) =>
    `Selezionare l'worktree ${v?.['name'] ?? ''}`,
  'worktreeOps.select.selectAllSafe': 'Seleziona tutto sicuro',
  'worktreeOps.select.clear': 'Cancella selezione',
  'worktreeOps.select.summary': (v) =>
    `${v?.['selected'] ?? 0} selezionato · ${v?.['safe'] ?? 0} sicuro`,
  'worktreeOps.action.safeRemove': (v) =>
    `Rimozione sicura (${v?.['count'] ?? 0})`,
  'worktreeOps.action.removeSelected': (v) =>
    `Rimuovi selezionati (${v?.['count'] ?? 0})`,
  'worktreeOps.block.main': 'Protetto: worktree principale',
  'worktreeOps.block.current_workspace':
    "Protetto: checkout dell'area di lavoro attivo",
  'worktreeOps.block.bare': 'Protetto: repository nudo',
  'worktreeOps.block.locked': 'Protetto: worktree bloccato',
  'worktreeOps.block.running_session':
    'Protetto: sessione in esecuzione allegata',
  'worktreeOps.block.dirty': 'Protetto: modifiche non confermate',
  'worktreeOps.block.status_pending': 'Verifica dello stato di Git…',
  'worktreeOps.block.status_unavailable': 'Protetto: stato Git non disponibile',
  'worktreeOps.wizard.previewTitle': (v) =>
    `Anteprima della rimozione sicura (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.previewNotice':
    'Rimuove solo gli worktree sicuri verificati senza forzare; il lavoro senza commit, i checkout principali e le sessioni in esecuzione vengono sempre saltati.',
  'worktreeOps.wizard.protectedSummary': (v) => {
    const count = Number(v?.['count'] ?? 0);
    return count === 1
      ? '1 worktree protetto escluso automaticamente'
      : `${count} worktree protetti esclusi automaticamente`;
  },
  'worktreeOps.wizard.confirmRemove': (v) =>
    `Conferma rimozione (${v?.['count'] ?? 0})`,
  'worktreeOps.wizard.runningTitle': (v) =>
    `Rimozione degli worktree (${v?.['completed'] ?? 0}/${v?.['total'] ?? 0})`,
  'worktreeOps.wizard.stopRemaining': 'Smettila di restare',
  'worktreeOps.wizard.stopping': 'Arresto…',
  'worktreeOps.wizard.summaryTitle': 'Riepilogo della rimozione batch',
  'worktreeOps.wizard.statRemoved': (v) => `Rimosso: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.statSkipped': (v) => `Saltato: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.statRefused': (v) =>
    `Rifiutato/fallito: ${v?.['count'] ?? 0}`,
  'worktreeOps.wizard.directoryRemains': (v) =>
    `${v?.['count'] ?? 0} rimosso da Git con la directory ancora sul disco`,
  'worktreeOps.wizard.refusedListTitle': 'Articoli rifiutati o non riusciti',
  'worktreeOps.wizard.skippedListTitle': 'Elementi saltati',
  'worktreeOps.wizard.abortedReason': "Arrestato prima dell'esecuzione",
  'worktreeOps.wizard.done': 'Fatto',
  'daemonOps.sessions.filterLabel': 'Filtra le sessioni attive',
  'daemonOps.sessions.filter.all': 'Tutti',
  'daemonOps.sessions.filter.running': 'In esecuzione',
  'daemonOps.sessions.filter.evicted': 'Sfrattato',
  'daemonOps.sessions.filter.releasable': 'Inattivo/rilasciabile',
  'daemonOps.sessions.filterEmpty':
    'Nessuna sessione attiva corrisponde a questo filtro.',
  'daemonOps.sessions.badge.evicted': (v) => `Sfrattato ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.queued': (v) => `In coda ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.longHeld': 'Di lunga durata',
  'daemonOps.sessions.badge.pendingPermissions': (v) =>
    `In attesa di approvazioni ${v?.['count'] ?? 0}`,
  'daemonOps.sessions.badge.current': 'Scheda corrente',
  'daemonOps.sessions.action.open': 'Apri',
  'daemonOps.sessions.action.openAria': (v) =>
    `Sessione aperta ${v?.['name'] ?? ''}`,
  'daemonOps.sessions.action.cancel': 'Smettere di girare',
  'daemonOps.sessions.action.canceling': 'Arresto…',
  'daemonOps.sessions.action.confirmCancel': 'Conferma la fermata',
  'daemonOps.sessions.action.cancelPrompt':
    'Annullare il turno attivo in questa sessione?',
  'daemonOps.sessions.action.canceled': 'Richiesta annullamento turno.',
  'daemonOps.sessions.action.release': 'Pubblicazione',
  'daemonOps.sessions.action.releasing': 'Rilascio…',
  'daemonOps.sessions.action.confirmRelease': 'Conferma il rilascio',
  'daemonOps.sessions.action.releasePrompt':
    'Scaricare questa sessione inattiva dalla memoria del daemon? La cronologia salvata viene preservata.',
  'daemonOps.sessions.action.released': 'Sessione scaricata dalla memoria.',
  'daemonOps.sessions.action.releaseCurrentDisabled':
    'Attivo in questa scheda; cambiare sessione prima del rilascio.',
  'daemonOps.sessions.action.releaseRunningRefused':
    'Interrompere il turno in corso prima di rilasciare questa sessione.',
  'daemonOps.sessions.action.back': 'Indietro',
  'daemonOps.sessions.action.failed': (v) =>
    `Azione non riuscita: ${v?.['error'] ?? ''}`,
  'daemonOps.channel.restart': 'Riavvia il canale',
  'daemonOps.channel.restarting': 'Riavvio…',
  'daemonOps.channel.retry': 'Riprova il canale',
  'daemonOps.channel.restarted': (v) => `Riavviato: ${v?.['channels'] ?? ''}`,
  'daemonOps.channel.partialFailure': (v) =>
    `${v?.['ok'] ?? 0} riavviato; fallito: ${v?.['failed'] ?? ''}`,
  'daemonOps.channel.noneConfigured':
    "Nessun canale configurato trovato in quest'area di lavoro.",
  'daemonOps.channel.failed': (v) =>
    `Riavvio del canale non riuscito: ${v?.['error'] ?? ''}`,
  'sidebar.forkToManaged': 'Fork a gestito',
  'forkToManaged.title': 'Fork alla sessione gestita',
  'forkToManaged.description':
    'Crea una nuova sessione gestita con un trasferimento di contesto conciso e redatto da questa sessione locale.',
  'forkToManaged.readOnlyNoticeTitle':
    'La sessione locale originale rimane invariata',
  'forkToManaged.readOnlyNoticeBody':
    'La trascrizione JSONL locale viene letta esclusivamente in sola lettura e non verrà modificata, archiviata o eliminata.',
  'forkToManaged.loadingPreview':
    'Estrazione del riepilogo del contesto delimitato…',
  'forkToManaged.retryPreview': 'Riprova',
  'forkToManaged.sourceSessionLabel': 'Sessione locale di origine',
  'forkToManaged.targetWorkspaceLabel':
    'Area di lavoro gestita di destinazione',
  'forkToManaged.targetWorkspacePlaceholder':
    "Seleziona un'area di lavoro gestita",
  'forkToManaged.matchExactPath': 'Corrispondente al percorso della directory',
  'forkToManaged.matchDisplayName': "Suggerito dal nome dell'area di lavoro",
  'forkToManaged.matchDefault':
    'Nessuna corrispondenza esatta della directory: selezionata per impostazione predefinita',
  'forkToManaged.matchNone':
    "Nessuna directory corrispondente: scegli un'area di lavoro di destinazione",
  'forkToManaged.noWorkspaces':
    "Nessuna area di lavoro gestita è pronta per creare sessioni. Importa o crea prima un'area di lavoro gestita.",
  'forkToManaged.sessionTitleLabel': 'Nuovo titolo della sessione gestita',
  'forkToManaged.sessionTitlePlaceholder':
    'Immettere un titolo per la sessione gestita',
  'forkToManaged.handoffContextLabel': 'Anteprima del contesto di handoff',
  'forkToManaged.handoffContextHint':
    'Rivedere o modificare il riepilogo prima di creare la sessione gestita.',
  'forkToManaged.byteCounter': (vars) =>
    `${vars?.used ?? '0 B'} / ${vars?.limit ?? '32 KiB'}`,
  'forkToManaged.byteLimitExceeded': (vars) =>
    `Il contesto supera il limite serializzato ${vars?.limit ?? '32 KiB'}. Accorcia il testo prima di continuare.`,
  'forkToManaged.badgeTruncated': 'Troncato al budget',
  'forkToManaged.badgeWindowed': 'Finestrino posteriore recente',
  'forkToManaged.badgeMessages': (vars) =>
    `${vars?.included ?? 0} dei messaggi ${vars?.total ?? 0}`,
  'forkToManaged.badgeRedacted': (vars) =>
    `Credenziali ${vars?.count ?? 0} oscurate`,
  'forkToManaged.badgeToolOutputsStripped': (vars) =>
    `Uscite dello strumento ${vars?.count ?? 0} spogliate`,
  'forkToManaged.deliveryModeLabel': 'Come avviare la sessione gestita',
  'forkToManaged.deliveryModeDraftTitle':
    'Apri come bozza del compositore (consigliato)',
  'forkToManaged.deliveryModeDraftDesc':
    "Crea una sessione gestita pulita e inserisce il riepilogo del trasferimento nella relativa casella di input in modo da poter rivedere o aggiungere istruzioni prima dell'invio.",
  'forkToManaged.deliveryModeSubmitTitle': 'Crea e invia immediatamente',
  'forkToManaged.deliveryModeSubmitDesc':
    'Crea la sessione gestita e invia subito il riepilogo del trasferimento come primo turno.',
  'forkToManaged.cancel': 'Annulla',
  'forkToManaged.confirmDraft': 'Forchetta e bozza aperta',
  'forkToManaged.confirmSubmit': 'Biforca e invia',
  'forkToManaged.forking': 'Creazione della sessione gestita…',
  'forkToManaged.errorPreviewFailed':
    "Impossibile caricare l'anteprima del fork per questa sessione locale.",
  'forkToManaged.errorSubmitFailed': 'Impossibile creare la sessione gestita.',
  'forkToManaged.errorUntrustedWorkspace':
    'Questa area di lavoro locale non è attendibile e non può essere duplicata in gestita.',
  'forkToManaged.errorSessionNotFound':
    "Impossibile trovare la trascrizione della sessione locale in quest'area di lavoro.",
  'forkToManaged.errorInvalidSource':
    'La trascrizione della sessione locale non è un normale file leggibile.',
  'forkToManaged.errorTargetUnavailable':
    "L'area di lavoro gestita selezionata non può accettare nuove sessioni in questo momento.",
  'forkToManaged.errorIdempotencyConflict':
    'Una richiesta fork con parametri diversi utilizzava già questa chiave di invio. Controlla le modifiche e riprova.',
  'forkToManaged.errorManagedUnavailable':
    'Il servizio gestito locale non è attualmente disponibile.',
  'managedImport.menu.import': 'Importa in gestito',
  'managedImport.menu.open': 'Apri in Gestito',
  'managedImport.menu.importing': 'Importazione in gestito…',
  'managedImport.sidebar.openDialog': 'Importa aree di lavoro e risorse locali',
  'managedImport.dialog.title':
    'Importa aree di lavoro e risorse locali in Gestito',
  'managedImport.dialog.description':
    'Condividi aree di lavoro daemon locali affidabili con la modalità gestita o sincronizza esplicitamente competenze host, server MCP e hook in storage gestito isolato.',
  'managedImport.tab.workspaces': 'Aree di lavoro',
  'managedImport.tab.assets': 'Beni locali',
  'managedImport.workspaces.empty':
    'Non è possibile importare alcuna area di lavoro locale attendibile.',
  'managedImport.workspaces.selectAll': 'Seleziona tutto non importato',
  'managedImport.workspaces.clearSelection': 'Cancella selezione',
  'managedImport.workspaces.importSelected': (v) =>
    `Importa selezionata (${v?.['count'] ?? 0})`,
  'managedImport.workspaces.importingSelected': 'Importazione…',
  'managedImport.workspaces.status.imported': 'Importato',
  'managedImport.workspaces.status.notImported': 'Non importato',
  'managedImport.workspaces.status.importing': 'Importazione…',
  'managedImport.workspaces.status.failed': 'Non riuscito',
  'managedImport.workspaces.action.open': 'Apri',
  'managedImport.workspaces.action.import': 'Importare',
  'managedImport.toast.imported': (v) =>
    `Importato "${v?.['name'] ?? ''}" in Gestito.`,
  'managedImport.toast.opened': (v) =>
    `Aperto "${v?.['name'] ?? ''}" in Gestito.`,
  'managedImport.toast.failed': (v) =>
    `Impossibile importare "${v?.['name'] ?? ''}": ${v?.['error'] ?? ''}`,
  'managedImport.toast.batchComplete': (v) =>
    `Importazione gestita completata: ${v?.['imported'] ?? 0} importato, ${v?.['reused'] ?? 0} già importato, ${v?.['failed'] ?? 0} non riuscito.`,
  'managedImport.assets.targetWorkspace':
    'Area di lavoro gestita di destinazione',
  'managedImport.assets.skillDestination': 'Destinazione delle competenze',
  'managedImport.assets.skillTarget.workerHome':
    'Casa isolata del lavoratore (tutte le sessioni gestite)',
  'managedImport.assets.skillTarget.workspace':
    'Area di lavoro locale selezionata (.qwen/skills)',
  'managedImport.assets.refresh': 'Aggiorna',
  'managedImport.assets.loading': "Scansione delle risorse dell'utente locale…",
  'managedImport.assets.unavailable':
    'Il bridge asset locale non è disponibile per questo gateway gestito.',
  'managedImport.assets.isolationNote':
    "L'host ~/.qwen/ è di sola lettura qui. Le competenze vengono copiate senza collegamenti simbolici; MCP e gli hook scrivono su manifest gestiti isolati senza modificare le impostazioni dell'host.",
  'managedImport.assets.section.skills': "Competenze dell'utente",
  'managedImport.assets.section.mcp': 'Server MCP (eseguibile)',
  'managedImport.assets.section.hooks': 'Hook (eseguibili)',
  'managedImport.assets.emptySection': "Nessuno trovato nell'host ~/.qwen/.",
  'managedImport.assets.status.synced': 'Sincronizzato',
  'managedImport.assets.status.outdated': 'Aggiornamento disponibile',
  'managedImport.assets.status.conflict': 'Conflitto',
  'managedImport.assets.status.notSynced': 'Non sincronizzato',
  'managedImport.assets.status.incompatible': 'Incompatibile',
  'managedImport.assets.confirmExecutableLabel':
    'Ho esaminato i server e gli hook MCP eseguibili selezionati e ho confermato la loro sincronizzazione con manifest gestiti isolati.',
  'managedImport.assets.syncButton': (v) =>
    `Sincronizzazione selezionata (${v?.['count'] ?? 0})`,
  'managedImport.assets.syncing': 'Sincronizzazione…',
  'managedImport.assets.syncSuccess': (v) =>
    `Elementi ${v?.['synced'] ?? 0} sincronizzati (${v?.['unchanged'] ?? 0} invariato, ${v?.['conflicts'] ?? 0} in conflitto).`,
  'managedImport.assets.restartNotice':
    'MCP e le modifiche al manifest di hook si applicano ai lavoratori Managed Runtime appena avviati.',
  'managedImport.assets.close': 'Chiudi',
  'githubPrs.refresh': 'Aggiorna',
  'githubPrs.refreshing': 'Rinfrescante…',
  'githubPrs.retry': 'Riprova',
  'githubPrs.updatedAt': (v) => `${v?.['time'] ?? ''} aggiornato`,
  'githubPrs.refreshFailed': 'Impossibile aggiornare le richieste pull',
  'workspacePrsS2.searchPlaceholder': 'Cerca #numero, titolo, ramo o autore…',
  'workspacePrsS2.searchAriaLabel': 'Filtra le richieste pull',
  'workspacePrsS2.clearSearch': 'Cancella ricerca',
  'workspacePrsS2.searchLocalOnlyHint':
    'Il "-" iniziale filtra localmente l\'elenco caricato',
  'workspacePrsS2.stateGroupLabel': 'Stato della richiesta pull',
  'workspacePrsS2.state.open': 'Apri',
  'workspacePrsS2.state.merged': 'Uniti',
  'workspacePrsS2.state.closed': 'Chiuso',
  'workspacePrsS2.filterGroupLabel': 'Filtri rapidi',
  'workspacePrsS2.filter.all': 'Tutti',
  'workspacePrsS2.filter.mine': 'I miei PR',
  'workspacePrsS2.filter.attention': 'Ha bisogno di attenzione',
  'workspacePrsS2.filter.draft': 'Bozza',
  'workspacePrsS2.filter.watching': 'Guardando',
  'workspacePrsS2.sortLabel': 'Ordinamento',
  'workspacePrsS2.sort.attentionFirst': 'Attenzione innanzitutto',
  'workspacePrsS2.sort.updated': 'Aggiornato di recente',
  'workspacePrsS2.truncatedNotice': (v) =>
    `Visualizzazione dei PR ${v?.count ?? 0} più recenti: l'elenco potrebbe essere troncato`,
  'workspacePrsS2.truncatedAtCap': (v) =>
    `Mostra i PR ${v?.count ?? 0} più recenti (limite massimo). Restringi con la ricerca o "I miei PR".`,
  'workspacePrsS2.loadMore': (v) => `Carica altro (fino a ${v?.limit ?? 60})`,
  'workspacePrsS2.loadingMore': 'Caricamento altro…',
  'workspacePrsS2.subtitleFiltered': (v) =>
    `${v?.visible ?? 0} di ${v?.total ?? 0}`,
  'workspacePrsS2.subtitleStateCount': (v) =>
    `${v?.count ?? 0} ${v?.state ?? ''}`,
  'workspacePrsS2.emptyFiltered':
    'Nessuna richiesta pull corrisponde ai filtri correnti',
  'workspacePrsS2.emptyState': (v) =>
    `Nessuna richiesta pull ${v?.state ?? ''}`,
  'workspacePrsS2.resetFilters': 'Reimposta i filtri',
  'workspacePrsS2.badge.merged': 'Uniti',
  'workspacePrsS2.badge.closed': 'Chiuso',
  'workspacePrsS2.stackedTargetTooltip': (v) => `Impilato su ${v?.base ?? ''}`,
  'workspacePrsS2.linkedSessionBadge': (v) => `Sessione: ${v?.label ?? ''}`,
  'workspacePrsS2.linkedSessionExtra': (v) => `+${v?.count ?? 0}`,
  'workspacePrsS2.linkedSessionTitle': (v) =>
    `Passa alla sessione collegata ${v?.label ?? ''}`,
  'workspacePrsS2.moreActions': (v) => `Più azioni per PR #${v?.number ?? ''}`,
  'workspacePrsS2.action.jumpToSession': (v) =>
    `Vai alla sessione: ${v?.label ?? ''}`,
  'workspacePrsS2.action.newWorktreeSession':
    "Nuova sessione dell'worktree per questo PR",
  'workspacePrsS2.action.bindToCurrentSession':
    'Associazione alla sessione corrente',
  'workspacePrsS2.action.boundToCurrentSession':
    'Legato alla sessione corrente',
  'workspacePrsS2.action.binding': 'Legame…',
  'workspacePrsS2.action.copyUrl': "Copia l'URL PR",
  'workspacePrsS2.action.copyBranch': 'Copia il nome del ramo',
  'workspacePrsS2.action.openOnGitHub': 'Aperto su GitHub',
  'workspacePrsS2.feedback.copiedUrl': 'URL PR copiato',
  'workspacePrsS2.feedback.copiedBranch': 'Nome della filiale copiato',
  'workspacePrsS2.feedback.copyFailed': 'Impossibile copiare negli appunti',
  'workspacePrsS2.feedback.boundSuccess': (v) =>
    `Associato #${v?.number ?? ''} alla sessione corrente`,
  'workspacePrsS2.feedback.bindFailed':
    'Impossibile associare PR alla sessione corrente',
  'workspacePrsS2.bindResolveTimeout': (v) =>
    `Timeout per la risoluzione del PR #${v?.number ?? ''} con la CLI GitHub (gh). Controlla la tua connessione o esegui \`gh auth status\` oppure incolla l'URL PR completo.`,
  'workspacePrsS2.bindResolveFailed': (v) =>
    `Impossibile risolvere PR #${v?.number ?? ''} tramite la CLI GitHub (gh). Controlla \`gh auth status\` o incolla l'URL PR completo.`,
  'githubPrDetail.back': "Torna all'elenco",
  'githubPrDetail.openOnGitHub': 'Aperto su GitHub',
  'githubPrDetail.state.open': 'Apri',
  'githubPrDetail.state.draft': 'Bozza',
  'githubPrDetail.state.merged': 'Uniti',
  'githubPrDetail.state.closed': 'Chiuso',
  'githubPrDetail.checks.none': 'Nessun controllo',
  'githubPrDetail.files.heading': 'File modificati',
  'githubPrDetail.files.count': (v) => itPlural(v?.['count'], 'file', 'file'),
  'githubPrDetail.files.loading': 'Caricamento file modificati…',
  'githubPrDetail.files.empty':
    'Nessun file modificato segnalato per questa richiesta pull.',
  'githubPrDetail.files.unavailable':
    'I file modificati non sono disponibili per questa area di lavoro.',
  'githubPrDetail.files.error': 'Impossibile caricare i file modificati.',
  'githubPrDetail.files.retry': 'Riprova',
  'githubPrDetail.files.filterPlaceholder': 'Filtra i file per percorso…',
  'githubPrDetail.files.filterAria': 'Filtra i file modificati per percorso',
  'githubPrDetail.files.filterClear': 'Cancella filtro file',
  'githubPrDetail.files.filterMatches': (v) =>
    `È mostrato ${v?.['shown'] ?? 0} di ${v?.['total'] ?? 0}`,
  'githubPrDetail.files.filterMatchesLoaded': (v) =>
    `${v?.['shown'] ?? 0} di ${v?.['total'] ?? 0} caricato mostrato`,
  'githubPrDetail.files.filterNoMatches':
    'Nessun file modificato corrisponde al filtro del percorso.',
  'githubPrDetail.files.filterNoMatchesLoaded':
    'Nessun file modificato caricato corrisponde al filtro del percorso.',
  'githubPrDetail.files.truncated': (v) => {
    const n = Number(v?.['count'] ?? 0);
    return `+${n} altro ${n === 1 ? 'file' : 'file'} non mostrato: apri su GitHub per visualizzare tutto`;
  },
  'githubPrDetail.files.statusAdded': 'Solo aggiunte',
  'githubPrDetail.files.statusDeleted': 'Solo eliminazioni',
  'githubPrDetail.files.statusModified': 'Modificato',
  'githubPrDetail.files.statusNeutral': 'Nessuna differenza di linea',
  'githubPrDetail.headSha': (v) => `Impegna ${v?.['sha'] ?? ''}`,
  'gitPrCreate.newPrButton': 'Nuovo PR',
  'gitPrCreate.draftCheckbox': 'Crea come bozza',
  'gitPrCreate.submitDraft': 'Crea bozza',
  'gitPrCreate.draftCreated': (v) =>
    `Bozza della richiesta pull n. ${v?.['number'] ?? ''} creata`,
  'gitPrCreate.templateLoaded': 'Modello PR del repository caricato',
  'watchFleet.regionLabel': 'Controlla e correggi i controlli della flotta',
  'watchFleet.filterLabel': 'Filtra i PR per stato decisionale',
  'watchFleet.filter.all': 'Tutto aperto',
  'watchFleet.filter.readyToMerge': "Pronto per l'unione",
  'watchFleet.filter.needsHuman': 'Ha bisogno di essere umano',
  'watchFleet.filter.active': 'Attivo',
  'watchFleet.filter.unwatched': 'Non guardato',
  'watchFleet.queue.status': (v) =>
    `${v?.['running'] ?? 0}/${v?.['max'] ?? 0} in esecuzione · ${v?.['queued'] ?? 0} in coda`,
  'watchFleet.queue.paused': 'In pausa',
  'watchFleet.action.watchAll': (v) =>
    `Guarda tutti i PR aperti (${v?.['count'] ?? 0})`,
  'watchFleet.action.watchAllEmpty': 'Tutti i PR aperti hanno guardato',
  'watchFleet.action.watchAllUnavailable': 'Nessun PR aperto avviabile',
  'watchFleet.action.watchAllRunning': (v) =>
    `Avvio di ${v?.['completed'] ?? 0}/${v?.['total'] ?? 0}…`,
  'watchFleet.action.pauseAll': 'Metti tutto in pausa',
  'watchFleet.action.pausing': 'Pausa…',
  'watchFleet.action.resumeAll': 'Riprendi tutto',
  'watchFleet.action.resuming': 'Riprendendo...',
  'watchFleet.mode.label': 'Guarda la modalità di automazione',
  'watchFleet.mode.auto': 'Automatico',
  'watchFleet.mode.autoHint':
    'Esegui i round di correzione in modo autonomo senza attendere la conferma',
  'watchFleet.mode.ask': 'Chiedere',
  'watchFleet.mode.askHint':
    'Chiedi conferma prima di applicare le modifiche a ogni round',
  'watchFleet.mode.directStartUnavailableHint':
    "L'avvio diretto in background non è disponibile su questo daemon; Auto/Chiedi e Controllo all'avvio si applicano solo quando è supportato l'avvio diretto",
  'watchFleet.option.auditOnStart': "Controllo all'inizio",
  'watchFleet.option.auditOnStartHint':
    'Esegui un autocontrollo iniziale quando avvii un orologio',
  'watchFleet.badge.readyToMerge': "Pronto per l'unione",
  'watchFleet.badge.needsHuman': 'Ha bisogno di essere umano',
  'watchFleet.badge.needsHumanCount': (v) =>
    `Ha bisogno di essere umano (${v?.['count'] ?? 0})`,
  'watchFleet.badge.queued': 'In coda',
  'watchFleet.badge.queuedPosition': (v) => `In coda #${v?.['position'] ?? 1}`,
  'watchFleet.badge.auto': 'Automatico',
  'watchFleet.badge.ask': 'Chiedere',
  'watchFleet.badge.fixing': 'Fissaggio',
  'watchFleet.badge.watching': 'Guardando',
  'watchFleet.badge.unwatched': 'Non guardato',
  'watchFleet.badge.starting': 'Avvio…',
  'watchFleet.badge.conflict': 'Unisci conflitto',
  'watchFleet.badge.blocked': 'Bloccato',
  'watchFleet.badge.failed': 'Non riuscito',
  'watchFleet.notice.batchStarted': (v) => {
    const count = Number(v?.['started'] ?? 0);
    return count === 1
      ? 'Ho iniziato a guardare 1 PR aperto.'
      : `Ho iniziato a guardare i PR aperti di ${count}.`;
  },
  'watchFleet.notice.batchStartedWithQueue': (v) => {
    const started = Number(v?.['started'] ?? 0);
    const queued = Number(v?.['queued'] ?? 0);
    return `Ho iniziato a guardare ${started} aperto ${started === 1 ? 'PR' : 'PR'} (${queued} in coda).`;
  },
  'watchFleet.notice.batchDegraded': (v) =>
    `L'avvio diretto in background non è disponibile su questo daemon; PR ${v?.['started'] ?? 0}/${v?.['total'] ?? 0} inviati in sequenza tramite fallback della sessione.`,
  'watchFleet.notice.batchPartialFailure': (v) =>
    `PR ${v?.['started'] ?? 0}/${v?.['total'] ?? 0} avviati; ${v?.['failed'] ?? 0} non è riuscito.`,
  'watchFleet.notice.batchFailureLine': (v) =>
    `#${v?.['pr'] ?? ''}: ${v?.['error'] ?? ''}`,
  'watchFleet.notice.singleDegraded': (v) =>
    `L'avvio diretto in background non è disponibile su questo daemon; avviato PR #${v?.['pr'] ?? ''} tramite fallback della sessione.`,
  'watchFleet.notice.paused': 'Tutti i controlli PR sono in pausa.',
  'watchFleet.notice.resumed': 'Gli orologi PR sono ripresi.',
  'watchFleet.notice.controlUnsupported':
    'La pausa/ripresa della flotta non è supportata da questo daemon.',
  'watchFleet.notice.fleetActionFailed': (v) =>
    `Azione della flotta fallita: ${v?.['error'] ?? ''}`,
  'watchFleet.notice.dismiss': "Ignorare l'avviso",
  'watchFleet.empty.filtered':
    'Nessun PR aperto corrisponde a questa visione decisionale.',
  'watchFleet.action.startDirectHint': (v) =>
    `Inizia a guardare PR #${v?.['number'] ?? ''} in background senza uscire da questa visualizzazione`,
  'managedLocalOps.title': 'Runtime gestito locale',
  'managedLocalOps.subtitle':
    'Piano di controllo Java, Hosted Harness, storage H2 e riavvio del subentro del lease',
  'managedLocalOps.refresh': 'Aggiorna',
  'managedLocalOps.refreshing': 'Rinfrescante…',
  'managedLocalOps.loading': 'Caricamento della diagnostica gestita locale…',
  'managedLocalOps.loadFailed':
    'Impossibile caricare la diagnostica gestita locale',
  'managedLocalOps.status.ok': 'Salutare',
  'managedLocalOps.status.degraded': 'Degradato',
  'managedLocalOps.status.error': 'Malsano',
  'managedLocalOps.java.title': 'Piano di controllo Java',
  'managedLocalOps.java.readiness': 'Prontezza',
  'managedLocalOps.java.status.up': 'Pronto (SU)',
  'managedLocalOps.java.status.down': 'Non pronto (GIÙ)',
  'managedLocalOps.java.status.degraded': 'Degradato',
  'managedLocalOps.java.status.unreachable': 'Irraggiungibile',
  'managedLocalOps.java.components': 'Verifiche degli attuatori',
  'managedLocalOps.java.latency': 'Latenza della sonda',
  'managedLocalOps.java.latencyValue': (v) => `${v?.['ms'] ?? 0} ms`,
  'managedLocalOps.java.process': 'Processo',
  'managedLocalOps.harness.title': 'Cablaggio ospitato',
  'managedLocalOps.harness.status.ok': 'Accettare il lavoro',
  'managedLocalOps.harness.status.draining': 'Drenante',
  'managedLocalOps.harness.status.degraded': 'Degradato',
  'managedLocalOps.harness.status.unavailable': 'Non disponibile',
  'managedLocalOps.harness.state': 'Stato',
  'managedLocalOps.harness.pollStatus': 'Stato del sondaggio',
  'managedLocalOps.harness.lastPoll': 'Ultimo sondaggio',
  'managedLocalOps.harness.stale': 'Il file sanitario è obsoleto',
  'managedLocalOps.processAlive': (v) => `PID ${v?.['pid'] ?? ''} (vivo)`,
  'managedLocalOps.processExited': (v) => `PID ${v?.['pid'] ?? ''} (uscito)`,
  'managedLocalOps.processUnknown': (v) => `PID${v?.['pid'] ?? ''}`,
  'managedLocalOps.storage.title': 'Archiviazione gestita',
  'managedLocalOps.storage.dataDir': 'Directory dei dati',
  'managedLocalOps.storage.totalSize': 'Dimensione totale dei dati',
  'managedLocalOps.storage.databaseSize': 'Banca dati H2',
  'managedLocalOps.storage.logsSize': 'File di registro',
  'managedLocalOps.storage.diskFree': 'Disco disponibile',
  'managedLocalOps.storage.diskUsage': (v) =>
    `${v?.['free'] ?? ''} privo di ${v?.['total'] ?? ''} (${v?.['percent'] ?? 0}% utilizzato)`,
  'managedLocalOps.storage.partial': 'Parziale (scansione limitata)',
  'managedLocalOps.workers.title':
    'Lavoratori durevoli e subentro nel contratto di locazione',
  'managedLocalOps.workers.summary': 'Lavoratori persistenti',
  'managedLocalOps.workers.summaryCounts': (v) =>
    `${v?.['alive'] ?? 0} vivo / ${v?.['total'] ?? 0} totale (${v?.['ready'] ?? 0} pronto, ${v?.['stale'] ?? 0} stantio, ${v?.['retired'] ?? 0} ritirato)`,
  'managedLocalOps.workers.none':
    'Non sono stati ancora registrati lavoratori durevoli persistenti.',
  'managedLocalOps.workers.truncated':
    'Scansione limitata ai 256 record dei lavoratori più recenti',
  'managedLocalOps.workers.itemsTruncated':
    'Visualizzazione dei primi 50 lavoratori riepilogati',
  'managedLocalOps.workers.aliveTag': 'vivo',
  'managedLocalOps.workers.staleTag': 'stantio',
  'managedLocalOps.takeover.phase': 'Leasing dello scrittore SQL',
  'managedLocalOps.takeover.steady': (v) =>
    `Stabile (finestra di locazione di ${v?.['seconds'] ?? 60})`,
  'managedLocalOps.takeover.settling': (v) =>
    `Regolamento per l'acquisizione: ${v?.['remaining'] ?? 0} rimanenti`,
  'managedLocalOps.takeover.banner': (v) =>
    `Subentro del lease del writer SQL post-riavvio in corso: ~${v?.['remaining'] ?? 0} rimanenti (${v?.['workers'] ?? 0} lavoratori durevoli sopravvissuti adottabili).`,
  'managedLocalOps.logs.title': 'Tronchi di coda igienizzati',
  'managedLocalOps.logs.source.server': 'Registro del server Java',
  'managedLocalOps.logs.source.harness': 'Registro del cablaggio ospitato',
  'managedLocalOps.logs.load': 'Carica i log',
  'managedLocalOps.logs.reload': 'Aggiorna i registri',
  'managedLocalOps.logs.hide': 'Nascondi i log',
  'managedLocalOps.logs.copy': 'Copia i log',
  'managedLocalOps.logs.copied': 'Copiato',
  'managedLocalOps.logs.loading':
    'Caricamento dei registri di coda disinfettati…',
  'managedLocalOps.logs.empty': 'Il file di registro è attualmente vuoto.',
  'managedLocalOps.logs.unavailable': 'Non disponibile',
  'managedLocalOps.logs.loadFailed': 'Impossibile caricare i log',
  'managedLocalOps.logs.meta': (v) =>
    `Linee ${v?.['lines'] ?? 0} · ${v?.['size'] ?? ''}`,
  'managedLocalOps.logs.truncated': 'Coda troncata e delimitata',
  'managedLocalOps.logs.redacted': (v) => `Linee ${v?.['count'] ?? 0} oscurate`,
  'managedLocalOps.none': 'Nessuno',
  'sidebar.liveMonitor': 'Monitor dal vivo',
  'monitor.title': 'Monitor dal vivo',
  'monitor.subtitle':
    'Guarda sessioni simultanee tramite lo stato live condiviso',
  'monitor.summary.active': (v) => `${Number(v?.['count'] ?? 0)} attivo`,
  'monitor.summary.attention': (v) => `${Number(v?.['count'] ?? 0)} attenzione`,
  'monitor.summary.error': (v) =>
    Number(v?.['count'] ?? 0) === 1
      ? '1 errore'
      : `Errori ${Number(v?.['count'] ?? 0)}`,
  'monitor.summary.running': (v) =>
    `${Number(v?.['count'] ?? 0)} in esecuzione`,
  'monitor.summary.background': (v) => `Sfondo ${Number(v?.['count'] ?? 0)}`,
  'monitor.view.active': 'Tutti attivi',
  'monitor.view.attention': 'Attenzione ed errori',
  'monitor.view.workspace': 'Per area di lavoro',
  'monitor.view.lineage': 'Genitore/figlio',
  'monitor.searchPlaceholder':
    'Filtra per titolo, area di lavoro, filiale, PR...',
  'monitor.searchClear': 'Cancella filtro',
  'monitor.showIdle': 'Mostra inattivo',
  'monitor.hideIdle': 'Solo attivo',
  'monitor.refresh': 'Aggiorna',
  'monitor.status.needsApproval': 'Necessita di approvazione',
  'monitor.status.askUserQuestion': 'Ha bisogno di una risposta',
  'monitor.status.error': 'Errore nel turno',
  'monitor.status.running': 'In esecuzione',
  'monitor.status.background': 'In background',
  'monitor.status.idle': 'Inattiva',
  'monitor.card.current': 'Attuale',
  'monitor.card.standalone': 'Autonomo',
  'monitor.card.queued': (v) => `${Number(v?.['count'] ?? 0)} in coda`,
  'monitor.card.parent': (v) => `Sessione principale: ${String(v?.name ?? '')}`,
  'monitor.card.children': (v) =>
    itPlural(v?.count, 'sottosessione', 'sottosessioni'),
  'monitor.card.open': 'Apri',
  'monitor.card.stop': 'Interrompi',
  'monitor.card.stopAction': (v) => `Interrompere ${String(v?.['name'] ?? '')}`,
  'monitor.card.stopping': 'Arresto…',
  'monitor.card.stopFailed': 'Impossibile interrompere il turno.',
  'monitor.card.lineage': 'Gerarchia',
  'monitor.card.selectForSplit': (v) =>
    `Seleziona ${String(v?.['name'] ?? '')} per la visualizzazione divisa`,
  'monitor.card.prCiFailing': (v) =>
    Number(v?.['count'] ?? 0) > 0
      ? `CI non riuscito (${Number(v?.['count'] ?? 0)})`
      : 'CI non è riuscito',
  'monitor.card.prCiPending': (v) =>
    Number(v?.['count'] ?? 0) > 0
      ? `CI in sospeso (${Number(v?.['count'] ?? 0)})`
      : 'CI in attesa',
  'monitor.card.prConflict': 'Conflitto',
  'monitor.card.prChangesRequested': 'Modifiche richieste',
  'monitor.card.prApproved': 'Approvato',
  'monitor.card.prThreads': (v) =>
    itPlural(v?.count, 'discussione', 'discussioni'),
  'monitor.split.selectedCount': (v) =>
    `${Number(v?.['count'] ?? 0)}/${Number(v?.['max'] ?? 0)} selezionato`,
  'monitor.split.openSelected': (v) =>
    `Apri affiancate (${Number(v?.count ?? 0)})`,
  'monitor.split.openTop': (v) =>
    `Apri le prime ${Number(v?.count ?? 0)} sessioni affiancate`,
  'monitor.split.clearSelection': 'Cancella selezione',
  'monitor.split.limitHint': (v) => `Fino a ${Number(v?.max ?? 0)} riquadri`,
  'monitor.lineage.focusNotice': (v) =>
    `Gerarchia selezionata: ${String(v?.name ?? '')}`,
  'monitor.lineage.clearFocus': 'Mostra tutte le gerarchie',
  'monitor.lineage.independent': 'Sessioni indipendenti',
  'monitor.lineage.parentMissing': (v) =>
    `Sessione principale ${String(v?.id ?? '')}`,
  'monitor.lineage.clusterSummary': (v) =>
    `${Number(v?.['active'] ?? 0)} attivo · ${Number(v?.['attention'] ?? 0)} attenzione · ${Number(v?.['total'] ?? 0)} totale`,
  'monitor.workspace.groupCount': (v) =>
    Number(v?.['attention'] ?? 0) > 0
      ? `${Number(v?.['total'] ?? 0)} · ${Number(v?.['attention'] ?? 0)} attenzione`
      : `${Number(v?.['total'] ?? 0)}`,
  'monitor.empty.activeTitle': 'Nessuna sessione attiva in questo momento',
  'monitor.empty.activeBody':
    'Le sessioni in esecuzione, in attesa, con errori e in background vengono visualizzate qui automaticamente tramite lo stato live.',
  'monitor.empty.showIdleAction': 'Mostra le sessioni inattive recenti',
  'monitor.empty.attentionTitle': 'Nessuna sessione richiede attenzione',
  'monitor.empty.attentionBody':
    'Tutte le sessioni monitorate procedono senza approvazioni, domande o errori in sospeso.',
  'monitor.empty.filteredTitle': 'Nessuna sessione corrispondente',
  'monitor.empty.filteredBody': 'Prova a modificare o a cancellare il filtro.',
  'monitor.loadError': 'Impossibile caricare le sessioni.',
  'subSessionFleet.summary': (v) =>
    `${Number(v?.completed ?? 0)}/${Number(v?.total ?? 0)} completate`,
  'subSessionFleet.progressLabel': (v) =>
    `Avanzamento delle sottosessioni: ${Number(v?.completed ?? 0)} completate, ${Number(v?.running ?? 0)} in esecuzione, ${Number(v?.waiting ?? 0)} in attesa, ${Number(v?.failed ?? 0)} non riuscite su ${Number(v?.total ?? 0)}`,
  'subSessionFleet.count.completed': (v) =>
    `${Number(v?.count ?? 0)} completate`,
  'subSessionFleet.count.running': (v) =>
    `${Number(v?.['count'] ?? 0)} in esecuzione`,
  'subSessionFleet.count.waiting': (v) =>
    `${Number(v?.['count'] ?? 0)} in attesa`,
  'subSessionFleet.count.failed': (v) =>
    `${Number(v?.count ?? 0)} non riuscite`,
  'subSessionFleet.filter.all': 'Tutti',
  'subSessionFleet.filter.running': 'In esecuzione',
  'subSessionFleet.filter.waiting': 'In attesa',
  'subSessionFleet.filter.failed': 'Non riuscito',
  'subSessionFleet.filter.completed': 'Fatto',
  'subSessionFleet.filterEmpty':
    'Nessuna sottosessione corrisponde a questo stato.',
  'subSessionFleet.filterReset': 'Mostra tutto',
  'subSessionFleet.stopAction': (v) =>
    `Interrompere ${String(v?.['name'] ?? '')}`,
  'subSessionFleet.stopShort': 'Interrompi',
  'subSessionFleet.stopping': 'Arresto…',
  'subSessionFleet.stopFailed': 'Impossibile interrompere la sottosessione.',
  'subSessionFleet.banner.title': (v) =>
    `Sottosessioni (${Number(v?.completed ?? 0)}/${Number(v?.total ?? 0)})`,
  'subSessionFleet.banner.expand': 'Espandi i dettagli delle sottosessioni',
  'subSessionFleet.banner.collapse':
    'Comprimi il riepilogo delle sottosessioni',
  'subSessionFleet.banner.openPanel': 'Pannello delle sottosessioni',
  'daemon.worktree.gitLockPathInDaemonLog': (v) =>
    `${v?.['lockPath'] ?? 'index.lock'} (percorso completo nel registro del daemon)`,
  'daemon.worktree.gitLockedLive': (v) =>
    `Un'altra operazione git sta attualmente bloccando ${v?.['lockPath'] ?? '.git/index.lock'}. Attendi che finisca, quindi riprova.`,
  'daemon.worktree.gitLockedStale': (v) =>
    `Un blocco git (${v?.['lockPath'] ?? '.git/index.lock'}) sembra essere obsoleto e sta bloccando la creazione dell'worktree. Verifica che nessun processo git o altro strumento lo stia utilizzando, quindi rimuovi il file di blocco e riprova.`,
  'daemon.worktree.gitLockedStaleWithAge': (v) =>
    `Un blocco git (${v?.['lockPath'] ?? '.git/index.lock'}, ${v?.['age'] ?? ''} vecchio) sembra essere obsoleto e sta bloccando la creazione dell'worktree. Verifica che nessun processo git o altro strumento lo stia utilizzando, quindi rimuovi il file di blocco e riprova.`,
  'daemon.worktree.restoreCheckoutMissing':
    'Il worktree di questa sessione non esiste più. Archivia o elimina la sessione, oppure ricrea il worktree e riprova.',
  'daemon.worktree.restoreSidecarMissing':
    "I metadati dell'worktree di questa sessione fanno riferimento a un'area di lavoro che non esiste più. Archivia o elimina la sessione oppure aprila dal suo area di lavoro originale.",
  'daemon.worktree.restoreSidecarForeignWorkspace':
    "L'worktree di questa sessione appartiene a un altro area di lavoro. Archivia o elimina la sessione oppure aprila dal suo area di lavoro originale.",
  'daemon.worktree.restoreInvalid':
    "Lo stato dell'worktree di questa sessione non è valido. Archivia o elimina la sessione oppure ricrea l'worktree e riprova.",
  'runningCommands.live.running': 'In esecuzione',
  'runningCommands.live.waiting': 'In attesa',
  'runningCommands.live.remaining': (v) => `${v?.time} a sinistra`,
  'tasks.action.stopping': 'Arresto…',
  'tasks.obs.processState': 'Stato del processo',
  'tasks.obs.state.R': 'Correre (R)',
  'tasks.obs.state.S': 'Dormire (S)',
  'tasks.obs.state.D': 'Attesa I/O disco (D)',
  'tasks.obs.state.T': 'In pausa (T)',
  'tasks.obs.state.Z': 'Zombie (Z)',
  'tasks.obs.cpuTime': 'Tempo della CPU',
  'tasks.obs.cpuActive': (v) => `Attivo (+${v?.['delta'] ?? ''})`,
  'tasks.obs.cpuIdle': 'Inattivo',
  'tasks.obs.childProcesses': 'Processi figli',
  'tasks.obs.childProcessesOf': (v) =>
    `Processi secondari (${v?.['shown'] ?? 0} di ${v?.['total'] ?? 0})`,
  'tasks.obs.quietFor': (v) => `Nessuna uscita per ${v?.['duration'] ?? ''}`,
  'tasks.obs.quietWarning':
    "Nessun nuovo output per un po': controlla lo stato del processo e l'attività della CPU qui sopra.",
  'tasks.obs.redirectedNotice': (v) =>
    `Questo comando contiene un reindirizzamento stdout a ${v?.['target'] ?? ''}; l'output catturato qui potrebbe essere vuoto perché l'output va lì.`,
  'tasks.obs.followOn': 'Segui automaticamente',
  'tasks.obs.followPaused': 'Segui in pausa',
  'tasks.obs.filterPlaceholder': "Filtra l'output...",
  'tasks.obs.filterClear': 'Cancella filtro',
  'tasks.obs.filterMatches': (v) =>
    `Linee ${v?.['matched'] ?? 0}/${v?.['total'] ?? 0}`,
  'tasks.obs.filterEmpty': 'Nessuna riga corrisponde al filtro corrente.',
  'tasks.obs.loadMoreTail': 'Carica 64 KB',
  'tasks.obs.loadingMoreTail': 'Caricamento…',
  'tasks.obs.downloadLog': 'Scarica registro',
  'tasks.obs.stoppingNotice':
    "Segnale di stop inviato: in attesa dell'uscita del processo...",
  'tasks.obs.monitorQuota': 'Quota evento',
  'tasks.obs.monitorQuotaValue': (v) =>
    `${v?.['count'] ?? 0} / ${v?.['max'] ?? 0}`,
  'tasks.obs.monitorIdleCountdown': 'Timeout di inattività',
  'tasks.obs.monitorIdleRemaining': (v) =>
    `${v?.['remaining'] ?? ''} a sinistra`,
  'tasks.obs.monitorIdleExpiring': 'In scadenza…',
  'tasks.obs.monitorSinceLastEvent': "Dall'ultimo evento",
  'tasks.obs.monitorEventsTitle': 'Eventi recenti',
  'tasks.obs.monitorEventsCount': (v) => `${v?.['count'] ?? 0} bufferizzato`,
  'tasks.obs.monitorEventsFilterMatches': (v) =>
    `Eventi ${v?.['matched'] ?? 0}/${v?.['total'] ?? 0}`,
  'tasks.obs.monitorEventsFilterPlaceholder': 'Filtra eventi…',
  'tasks.obs.monitorEventsEmpty': 'Nessun evento ancora emesso.',
  'tasks.obs.monitorEventsUnsupported':
    'Questa versione del daemon non espone il buffer degli eventi. Aggiorna il daemon per ispezionare gli eventi di monitoraggio recenti.',
  'tasks.obs.monitorEventsLoadFailed':
    'Impossibile caricare gli eventi di monitoraggio recenti.',
  'tasks.obs.monitorCopyEvents': 'Copia eventi',
  'tasks.obs.monitorEventsCopied': 'Copiato',
  'tasks.obs.monitorEventsFilterEmpty':
    'Nessun evento corrisponde al filtro corrente.',
  'eventInbox.navTitle': 'Posta in arrivo degli eventi',
  'eventInbox.title': 'Posta in arrivo degli eventi',
  'eventInbox.subtitle':
    'Coda di valutazione della transizione di stato con gestione della sessione sul posto',
  'eventInbox.tab.inbox': 'Posta in arrivo',
  'eventInbox.tab.all': 'Tutte le attività',
  'eventInbox.tab.resolved': 'Risolto',
  'eventInbox.filter.all': 'Tutti',
  'eventInbox.filter.blocking': 'Blocco',
  'eventInbox.filter.error': 'Errori',
  'eventInbox.filter.completed': 'Completato',
  'eventInbox.filter.pr': 'PR',
  'eventInbox.filter.ops': 'Background e operazioni',
  'eventInbox.searchPlaceholder': 'Cerca eventi, sessioni, filiali, PR...',
  'eventInbox.workspaceAll': 'Tutti gli aree di lavoro',
  'eventInbox.workspaceStandalone': 'Autonomo',
  'eventInbox.refresh': 'Aggiorna',
  'eventInbox.ackVisible': 'Segna visibile come completato',
  'eventInbox.ackVisibleCount': (v) => `Fatto (${v?.['count'] ?? 0})`,
  'eventInbox.severity.p0': 'Blocco P0',
  'eventInbox.severity.p1': 'Azione P1',
  'eventInbox.severity.p2': 'Attività P2',
  'eventInbox.liveEdge': 'Nuovo',
  'eventInbox.occurrences': (v) => `×${v?.['count'] ?? 1}`,
  'eventInbox.durationSec': (v) => `${v?.['seconds'] ?? 0}s`,
  'eventInbox.durationMin': (v) => `${v?.['minutes'] ?? 0}m`,
  'eventInbox.parentSession': (v) => `Genitore: ${v?.['name'] ?? ''}`,
  'eventInbox.kind.permission_requested': 'In attesa di approvazione',
  'eventInbox.kind.question_asked': 'In attesa di risposta',
  'eventInbox.kind.sub_session_failed': 'Sottosessione non riuscita',
  'eventInbox.kind.turn_errored': 'Turno fallito',
  'eventInbox.kind.daemon_issue': 'Avviso daemon',
  'eventInbox.kind.pr_attention': (v) =>
    `PR #${v?.['pr'] ?? ''} necessita di azione`,
  'eventInbox.kind.sub_session_completed': 'Sottosessione terminata',
  'eventInbox.kind.turn_completed': 'Turno finito',
  'eventInbox.kind.pr_merged_cleanup': (v) =>
    `PR #${v?.['pr'] ?? ''} unito: pronto per l'archiviazione`,
  'eventInbox.kind.pr_ready_to_merge': (v) =>
    `PR #${v?.['pr'] ?? ''} pronto per la fusione`,
  'eventInbox.kind.background_running': 'Lavoro attivo/in background',
  'eventInbox.kind.session_idle_resident': 'Inattivo in memoria (rilasciabile)',
  'eventInbox.prTransition': (v) => `${v?.['from'] ?? ''} → ${v?.['to'] ?? ''}`,
  'eventInbox.resolved.auto_resolved': 'Risolto automaticamente',
  'eventInbox.resolved.acked': 'Contrassegnato come fatto',
  'eventInbox.empty.inboxTitle': 'La posta in arrivo è chiara',
  'eventInbox.empty.inboxDescription':
    'Nuove approvazioni, errori, completamenti dei turni e avvisi PR verranno visualizzati qui automaticamente.',
  'eventInbox.empty.allTitle': 'Nessun evento corrispondente',
  'eventInbox.empty.allDescription':
    "Prova a cancellare la query di ricerca o a cambiare i filtri dell'area di lavoro e della categoria.",
  'eventInbox.empty.resolvedTitle': 'Nessun evento ancora risolto',
  'eventInbox.empty.resolvedDescription':
    'Le approvazioni gestite, gli errori cancellati e gli elementi riconosciuti vengono visualizzati qui.',
  'eventInbox.side.placeholderTitle':
    'Seleziona un evento da gestire sul posto',
  'eventInbox.side.placeholderDescription':
    'Fai clic su qualsiasi scheda evento a sinistra per esaminare e agire sulla sessione qui senza uscire dalla posta in arrivo.',
  'eventInbox.side.startTriage': 'Inizia il triage',
  'eventInbox.side.queuePosition': (v) =>
    `${v?.['current'] ?? 0} / ${v?.['total'] ?? 0}`,
  'eventInbox.side.previous': 'Evento precedente',
  'eventInbox.side.next': 'Prossimo evento',
  'eventInbox.side.doneAndNext': 'Fatto e successivo',
  'eventInbox.side.doneAndNextHint':
    "Contrassegna questo evento come completato e passa all'elemento successivo (Alt+E)",
  'eventInbox.side.ack': 'Fatto',
  'eventInbox.side.ackHint': 'Segna questo evento come completato',
  'eventInbox.side.stop': 'Interrompi',
  'eventInbox.side.release': 'Pubblicazione',
  'eventInbox.side.archive': 'Archivia',
  'eventInbox.side.openFull': 'Apri nella vista principale',
  'eventInbox.side.close': 'Chiudi riquadro',
  'eventInbox.side.backToInbox': 'Torna alla posta in arrivo',
  'eventInbox.side.resizeHandle':
    'Ridimensiona la casella di posta degli eventi e il riquadro della sessione',
  'eventInbox.side.actionFailed': (v) =>
    `Azione non riuscita: ${v?.['error'] ?? ''}`,
  'eventInbox.side.paneError':
    'Nel riquadro della sessione si è verificato un errore',
  'eventInbox.side.eventResolvedBanner':
    "Questo evento è stato risolto: puoi continuare qui o passare all'elemento successivo.",
  'eventInbox.side.daemonIssueTitle': 'Avviso operativo daemon',
  'eventInbox.side.daemonIssueCode': (v) => `Codice: ${v?.['code'] ?? ''}`,
  'eventInbox.side.openDaemonStatus': 'Apri Stato daemon',
  'eventInbox.side.liveVoiceUnsupported':
    "Le sessioni vocali in tempo reale si aprono nell'area di lavoro vocale principale.",
  'eventInbox.side.removedWorktreeUnsupported':
    "L'worktree di questa sessione è stato rimosso dal disco. Aprilo nella finestra principale per ispezionare o ripristinare.",
  'sidebar.removeWorkspacePrimaryDisabled':
    "L'area di lavoro principale non può essere rimossa",
  'sidebar.removeWorkspaceStaticDisabled':
    'Questo area di lavoro non può essere rimosso in fase di esecuzione',
  'sidebar.removeWorkspaceStartupNotice':
    "Questo area di lavoro è stato passato tramite --workspace all'avvio. Rimuovendolo lo si scarica ora e lo si omette dal riavvio del daemon qwen; se uno script di avvio esterno supera --workspace, aggiornalo prima di riavviare.",
  'sidebar.removeWorkspaceDiscoveryRecordWarning':
    'Lo area di lavoro è stato rimosso, ma il daemon non è riuscito ad aggiornare il proprio record di rilevamento. `qwen daemon restart` potrebbe comunque riprodurlo finché il record non sarà scrivibile.',
  'settings.category.Advanced': 'Avanzate',
  'settings.label.mcpServers': 'Server MCP',
  'settings.description.mcpServers': 'Configurazione per server MCP.',
  'settings.label.channels': 'Canali',
  'settings.description.channels':
    'Configurazione per canali di messaggistica.',
  'settings.label.serve': 'Servire',
  'settings.description.serve': 'Impostazioni di servizio qwen persistenti.',
  'settings.label.serve.channels': 'Canali di avvio',
  'settings.description.serve.channels':
    "Canali di messaggistica da avviare automaticamente all'avvio del daemon.",
  'settings.label.serve.tokenQr': 'Token QR',
  'settings.description.serve.tokenQr':
    "Stampa il QR contenente il token anche quando lo stdout viene catturato e il portatore è un token (stabile) fornito dall'operatore. Rispettato solo dalle impostazioni utente, sistema e predefinite del sistema: un file di impostazioni dell'area di lavoro non deve essere in grado di inserire le credenziali dell'operatore nei log; qwen serve --no-token-qr sopprime il QR per quella esecuzione. Stesso effetto di qwen serve --token-qr.",
  'settings.label.serve.maxSessions': 'Sessioni massime',
  'settings.description.serve.maxSessions':
    "Limite per area di lavoro su sessioni live simultanee. Nuove richieste di spawn oltre questo ritorno 503; il collegamento a una sessione esistente funziona ancora. Impostare su 0 per disabilitare. Rispettato solo dalle impostazioni utente, sistema e predefinite del sistema: un file di impostazioni dell'area di lavoro non deve aumentare un limite di risorse a livello di daemon; qwen serve --max-sessions vince quando viene superato.",
  'settings.label.serve.maxSubSessionDepth':
    'Profondità massima della sottosessione',
  'settings.description.serve.maxSubSessionDepth':
    "Profondità massima per le nuove chiamate create_sub_session nello stesso area di lavoro del progetto. Il primo figlio è il livello 1. Le impostazioni dell'area di lavoro non possono ignorare questo limite.",
  'settings.label.serve.maxConcurrentSubSessionsPerCaller':
    'Numero massimo di sottosessioni simultanee per chiamante',
  'settings.description.serve.maxConcurrentSubSessionsPerCaller':
    'Tetto per sessione su sottosessioni in volo simultanee generate tramite lo strumento create_sub_session.',
  'settings.label.serve.maxConcurrentSubSessionsTotal':
    'Totale massimo di sottosessioni simultanee',
  'settings.description.serve.maxConcurrentSubSessionsTotal':
    'Tetto a livello di area di lavoro per sottosessioni in volo simultanee tra tutti i chiamanti, comprese le sessioni in altre aree di lavoro che iniziano sottosessioni in questa.',
  'settings.label.serve.sessionPrWatch': 'Sessione PR Watch',
  'settings.description.serve.sessionPrWatch':
    "Transizioni dello stato PR consegnate alle sessioni legate a una richiesta pull. Spento fino alla sottoscrizione degli eventi. Onorato solo dalle impostazioni predefinite dell'utente, del sistema e del sistema: un file di impostazioni dell'area di lavoro non deve spendere budget gh a livello di daemon o inserire prompt tra le aree di lavoro; prWatchEvents di un canale GitHub ospitato è il percorso per area di lavoro con controllo attendibile.",
  'settings.label.serve.sessionPrWatch.events': 'PR Guarda gli eventi',
  'settings.description.serve.sessionPrWatch.events':
    "Tipi di transizione da fornire: ci_failure, merge_conflect, head_change, state_change. Vuoto (impostazione predefinita) non fornisce nulla (l'osservazione dell'interfaccia utente viene comunque eseguita con il timer di aggiornamento). QWEN_SESSION_PR_WATCH_EVENTS lo sovrascrive come elenco separato da virgole; una voce non riconosciuta viene eliminata con un avviso e i membri riconosciuti continuano ad applicarsi. I file in un progetto servito non possono impostare questa chiave o l'override del suo ambiente.",
  'settings.label.serve.sessionPrWatch.wakeDormant': 'PR Guarda Wake Dormiente',
  'settings.description.serve.sessionPrWatch.wakeDormant':
    "Ripristina una sessione associata inattiva per fornire una transizione. Se false, la transizione rimane in coda fino al successivo turno live di quella sessione, limitata dalla conservazione dell'orologio (7 giorni) e dal limite in sospeso per PR (16 voci); le voci più vecchie o in eccesso vengono eliminate. QWEN_SESSION_PR_WATCH_WAKE_DORMANT sovrascrive questo.",
  'settings.label.serve.sessionPrWatch.actions': 'Azioni di sorveglianza PR',
  'settings.description.serve.sessionPrWatch.actions':
    "Modelli di istruzioni per l'operatore codificati in base al tipo di evento, facoltativamente preceduti da un ruolo (revisione, verifica, correzione). Senza di esso, la consegna è il singolo raccoglitore attivo più recentemente e il prompt generico. Una chiave non riconosciuta, un modello vuoto o uno con più di 2000 punti di codice rifiutano l'avvio. Solo impostazioni: nessuna sostituzione dell'ambiente.",
  'settings.label.serve.cleanup': 'Pulizia del daemon',
  'settings.description.serve.cleanup':
    "Pulizia automatica dello sfondo per qwen serve. Rispettato solo dalle impostazioni utente, sistema e predefinite del sistema: le impostazioni dell'area di lavoro non possono alterare le policy di conservazione a livello di daemon. Rileggi ad ogni passaggio, in modo che le modifiche abbiano effetto senza riavviare il daemon.",
  'settings.label.serve.cleanup.enabled': 'Abilita la pulizia automatica',
  'settings.description.serve.cleanup.enabled':
    "Esegui la pulizia periodica sicura in qwen serve (payload dei risultati dello strumento scaduti, versioni di aggiornamento npm gestite senza riferimenti e worktree dell'agente pulito obsoleti). Le operazioni di pulizia con ambito sessione come cronologia file, registri di debug, agenti secondari e directory di progetto vuote appartengono al motore di pulizia del daemon e non sono controllate da questa chiave.",
  'settings.label.serve.cleanup.intervalHours': 'Intervallo di pulizia (ore)',
  'settings.description.serve.cleanup.intervalHours':
    "Ore tra i passaggi di pulizia del daemon pianificati, misurate dal completamento del passaggio precedente. Un numero intero compreso tra 1 e 596: l'ora intera più grande al di sotto del massimo del timer a 32 bit del nodo; i valori non validi tornano al valore predefinito.",
  'settings.label.serve.cleanup.keepUpdateVersions':
    'Versioni di aggiornamento gestite mantenute',
  'settings.description.serve.cleanup.keepUpdateVersions':
    'Numero delle versioni di aggiornamento npm gestite più recenti da conservare per ogni launcher, oltre alla versione attiva, alla versione in esecuzione bloccata, alle versioni mantenute da un lease multiprocesso attivo e alle versioni modificate nelle ultime 24 ore.',
  'settings.label.serve.cleanup.staleAgentWorktreeDays':
    "Conservazione del worktree dell'agente obsoleto (giorni)",
  'settings.description.serve.cleanup.staleAgentWorktreeDays':
    "Età in giorni prima che gli worktree dell'agente temporaneo pulito e unito-<7hex> siano idonei per la rimozione automatica da parte del daemon. Gli worktree sporchi o non uniti e le radici dell'area di lavoro registrate vengono sempre preservati.",
  'settings.label.serve.oauth': 'Accesso OAuth remoto',
  'settings.description.serve.oauth':
    "Accesso OAuth (GitHub e OIDC standard) integrato di terze parti per qwen serve. Rispettato solo dalle impostazioni utente, sistema e predefinite del sistema: un file di impostazioni dell'area di lavoro non deve abilitare OAuth, puntare a un altro emittente o alterare la lista consentita delle identità. Può anche essere fornito tramite --oauth-config o QWEN_SERVE_OAUTH_CONFIG.",
  'settings.label.serve.autofixPr':
    'Pianificatore centrale PR di correzione automatica',
  'settings.description.serve.autofixPr':
    'Limite di concorrenza PR di correzione automatica a livello di daemon, driver di controllo centrale e policy di chiusura post-unione. Onorato solo dagli ambiti operatore.',
  'settings.label.serve.autofixPr.maxConcurrentRounds':
    'Numero massimo di round di correzione automatica simultanei',
  'settings.description.serve.autofixPr.maxConcurrentRounds':
    "Numero massimo di cicli di riparazione PR di correzione automatica consentiti per l'esecuzione simultanea sul daemon (numero intero 1-16, predefinito 2).",
  'settings.label.serve.autofixPr.centralDriver':
    "Autista centrale dell'orologio PR",
  'settings.description.serve.autofixPr.centralDriver':
    'Gestisci cicli di correzione automatica limitati dal daemon central PR watch scheduler con un limite di concorrenza globale. I cron di controllo durevoli legacy per sessione vengono rimossi separatamente dalle Slice 1 e 2 e non sono disabilitati da questa impostazione.',
  'settings.label.serve.autofixPr.onMerged': 'Sulle PR unite',
  'settings.description.serve.autofixPr.onMerged':
    "Gestione post-unione quando un PR osservato passa all'unione: notify_only (predefinito) o safe_closeout (one-shot per PR/area di lavoro; le chiusure rifiutate non vengono ritentate fino al riavvio, mentre i risultati secondari di errore riprovano).",
  'settings.option.serve.autofixPr.onMerged.notify_only': 'Solo notifica',
  'settings.option.serve.autofixPr.onMerged.safe_closeout': 'Chiusura sicura',
  'settings.label.serve.autofixPr.deleteMergedBranch': 'Elimina ramo unito',
  'settings.description.serve.autofixPr.deleteMergedBranch':
    'In modalità safe_closeout, elimina il ramo locale unito tramite il suo OID bloccato e qualsiasi ramo di origine ancora nello stesso OID (--force-with-lease) dopo aver scollegato un worktree collegato dedicato pulito.',
  'settings.label.serve.autofixPr.audit': 'Pipeline di audit post-correzione',
  'settings.description.serve.autofixPr.audit':
    "Impostazioni di controllo del codice post-correzione a più round aperti e contraddittori per le richieste pull di controllo e correzione. Configurato nelle impostazioni dell'utente o del sistema; le sostituzioni dell'area di lavoro del repository vengono ignorate per la sicurezza dell'attendibilità.",
  'settings.label.serve.autofixPr.audit.enabled':
    'Abilita la pipeline di controllo post-correzione',
  'settings.description.serve.autofixPr.audit.enabled':
    'Quando è vero (insieme a centralDriver), esegui audit isolati e contraddittori a più round, aperti e contraddittori, di sola lettura, dopo che una correzione ha inserito un nuovo SHA head. Il valore predefinito è falso.',
  'settings.label.serve.autofixPr.audit.modelServiceId':
    'ID servizio modello di controllo',
  'settings.description.serve.autofixPr.audit.modelServiceId':
    'ModelServiceId ACP preferito per le sessioni di controllo di sola lettura (ad esempio "<model>(<provider>)" o un ID modello semplice). Lascia vuoto per utilizzare il modello predefinito dell\'area di lavoro.',
  'settings.label.serve.autofixPr.audit.fallbackModelServiceIds':
    'ID servizio modello di controllo fallback',
  'settings.description.serve.autofixPr.audit.fallbackModelServiceIds':
    "Fallback ordinato ACP modelServiceIds (fino a 8) provato quando il modello di controllo primario raggiunge l'esaurimento della quota HTTP 403, la limitazione della velocità HTTP 429 o non è registrato.",
  'settings.label.serve.autofixPr.audit.reasoningEffort':
    'Sforzo di ragionamento di audit',
  'settings.description.serve.autofixPr.audit.reasoningEffort':
    'Sforzo di ragionamento esplicito applicato alle sessioni di controllo di sola lettura tramite startupConfig. Il valore predefinito è "max".',
  'settings.option.serve.autofixPr.audit.reasoningEffort.low': 'Basso',
  'settings.option.serve.autofixPr.audit.reasoningEffort.medium': 'Medio',
  'settings.option.serve.autofixPr.audit.reasoningEffort.high': 'Alto',
  'settings.option.serve.autofixPr.audit.reasoningEffort.xhigh': 'Molto alto',
  'settings.option.serve.autofixPr.audit.reasoningEffort.max': 'Massimo',
  'settings.option.serve.autofixPr.audit.reasoningEffort.default':
    'Predefinito',
  'settings.option.serve.autofixPr.audit.reasoningEffort.none': 'Nessuno',
  'settings.label.serve.autofixPr.audit.openEndedCleanRounds':
    'Round puliti a finale aperto',
  'settings.description.serve.autofixPr.audit.openEndedCleanRounds':
    "Numero di cicli consecutivi di audit cieco aperto di Fase 1 richiesti prima di accedere all'audit contraddittorio di Fase 2 (numero intero 1-5, predefinito 2).",
  'settings.label.serve.autofixPr.audit.maxAuditRounds':
    'Numero massimo di cicli di verifica',
  'settings.description.serve.autofixPr.audit.maxAuditRounds':
    "Numero massimo di cicli di controllo totali per un ciclo di controllo delle correzioni prima dell'escalation a bisogni_umano (numero intero 1-10, valore predefinito 5).",
  'settings.label.serve.autofixPr.audit.adversarial':
    'Abilita il controllo contraddittorio di Fase 2',
  'settings.description.serve.autofixPr.audit.adversarial':
    'Se è vero, esegui un round di audit contraddittorio della squadra rossa della Fase 2 dopo che la Fase 1 ha raggiunto i round puliti consecutivi richiesti. Il valore predefinito è vero.',
  'settings.label.serve.autofixPr.audit.maxConcurrentAudits':
    'Numero massimo di controlli simultanei',
  'settings.description.serve.autofixPr.audit.maxConcurrentAudits':
    'Numero massimo di sessioni di controllo simultanee di sola lettura in esecuzione su tutti i PR osservati (intero 1-8, predefinito 2).',
  'settings.label.serve.autofixPr.audit.auditTimeoutMs':
    'Timeout ciclo di controllo (ms)',
  'settings.description.serve.autofixPr.audit.auditTimeoutMs':
    "Durata massima dell'orologio in millisecondi per un singolo round di sessione di audit (intero 60000-3600000, predefinito 900000).",
  'settings.label.managed': 'Locale gestito',
  'settings.description.managed':
    "Impostazioni di avvio dell'agente gestito locale. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati.",
  'settings.label.managed.javaHome': 'Java locale gestito 21 Home',
  'settings.description.managed.javaHome':
    "Percorso di una directory di installazione Java 21 locale (JAVA_HOME) utilizzata da `qwen serve --managed` quando la variabile di ambiente JAVA_HOME non è impostata. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati in modo che un repository non possa reindirizzare l'esecuzione di Java.",
  'settings.category.Model': 'Modelli',
  'settings.label.modelProviders': 'Provider di modelli',
  'settings.description.modelProviders':
    'Configurazione dei provider di modelli codificata in base all\'ID del provider (un protocollo del provider integrato come "openai" o "gemini" o un ID personalizzato mappato tramite providerProtocol). Ogni voce è una serie di configurazioni del modello. I modelli compatibili con OpenAI possono selezionare wireApi: "completamenti chat" o "risposte"; omettendo wireApi si mantiene il protocollo dichiarato (Complementi chat sotto openai). Le dichiarazioni di risposta aperta rilasciate rimangono leggibili; la nuova configurazione scrive openai più wireApi.',
  'settings.label.providerProtocol': 'Protocolli dei provider',
  'settings.description.providerProtocol':
    'Mappa un ID provider modelProviders personalizzato al protocollo SDK che instrada le sue richieste (ad esempio {"idealab": "openai"}). Consente a un ID provider personalizzato di riutilizzare un protocollo integrato. Gli ID provider integrati (openai, gemini, antropic, vertex-ai, qwen-oauth) vengono instradati automaticamente e non necessitano di inserimento. Le nuove configurazioni OpenAI si mappano su openai e seleziona wireApi per modello; le mappature delle risposte openai rilasciate rimangono leggibili.',
  'settings.label.plansDirectory': 'Elenco dei piani',
  'settings.description.plansDirectory':
    "Directory personalizzata per i file approvati della modalità Plan. I percorsi relativi vengono risolti dalla radice del progetto e il percorso risolto deve rimanere all'interno della radice del progetto. Il valore predefinito è ~/.qwen/plans.",
  'settings.label.env': "Variabili d'ambiente",
  'settings.description.env':
    'Variabili di ambiente da impostare come impostazioni predefinite di fallback. Questi vengono caricati con la priorità più bassa: variabili di ambiente di sistema > file .env > campo env settings.json.',
  'settings.label.proxy': 'Procura',
  'settings.description.proxy':
    'URL proxy per le richieste HTTP CLI. Ha la precedenza sulle variabili di ambiente proxy quando non viene fornito --proxy.',
  'settings.category.General': 'Generali',
  'settings.label.general': 'Generali',
  'settings.description.general': "Impostazioni generali dell'applicazione.",
  'settings.label.general.preferredEditor': 'Redattore preferito',
  'settings.description.general.preferredEditor':
    "L'editor preferito per aprire i file.",
  'settings.label.general.outputStyle': 'Stile di uscita',
  'settings.description.general.outputStyle':
    'Nome dello stile di output che determina il modo in cui vengono scritte le risposte: un built-in come "Conciso" o "Esplicativo", o il nome di uno stile personalizzato — il suo frontmatter `name`, per impostazione predefinita il nome del file senza ".md" — da ~/.qwen/output-styles o .qwen/output-styles. Lascia non impostato per lo stile predefinito. Cambialo con /output-style. Solo i built-in sono disponibili in modalità --bare e --safe.',
  'settings.label.general.vimMode': 'Modalità Vim',
  'settings.description.general.vimMode':
    'Abilita le combinazioni di tasti Vim',
  'settings.label.general.voice': 'Dettatura vocale',
  'settings.description.general.voice': 'Impostazioni di dettatura vocale.',
  'settings.label.general.voice.enabled': 'Dettatura vocale',
  'settings.description.general.voice.enabled':
    'Abilita la dettatura vocale nel prompt di input.',
  'settings.label.general.voice.mode': 'Modalità di dettatura vocale',
  'settings.description.general.voice.mode':
    'Come si comporta il push-to-talk: "tieni premuto" per parlare mentre sei tenuto premuto, oppure "tocca" per avviare e tocca (o metti in pausa) per interrompere e inviare.',
  'settings.option.general.voice.mode.hold': 'Aspetta a parlare',
  'settings.option.general.voice.mode.tap': 'Tocca per attivare/disattivare',
  'settings.label.general.voice.language': 'Linguaggio di dettatura vocale',
  'settings.description.general.voice.language':
    'Lingua parlata preferita per la trascrizione vocale (es. "inglese", "cinese"). Lascia vuoto per il rilevamento automatico.',
  'settings.label.general.voice.keytermsFile':
    'File dei termini chiave della dettatura vocale',
  'settings.description.general.voice.keytermsFile':
    'Percorso di un file di termini chiave personalizzato (un termine per riga, "#" per i commenti) che orienta la trascrizione vocale verso termini specifici del dominio. I percorsi relativi si risolvono dalla radice dell\'area di lavoro; il valore predefinito è ".qwen/voice-keyterms.txt" quando presente. Il contenuto del file viene inviato al provider ASR e viene letto solo nelle aree di lavoro attendibili. Si applica solo ai modelli Qwen ASR (qwen3-asr-*).',
  'settings.label.general.voice.refineTranscript':
    'Perfeziona la trascrizione vocale',
  'settings.description.general.voice.refineTranscript':
    'Pulisci le trascrizioni vocali con il modello veloce prima di inserirle: rimuove le parole di riempimento e corregge gli errori di riconoscimento preservandone il significato. In caso di errore torna alla trascrizione grezza e viene saltata quando non è configurato alcun modello veloce.',
  'settings.label.general.enableAutoUpdate': 'Abilita aggiornamento automatico',
  'settings.description.general.enableAutoUpdate':
    "Abilita controlli automatici degli aggiornamenti e installazioni all'avvio.",
  'settings.label.general.batchAutoCollect': 'Raccolta automatica batch',
  'settings.description.general.batchAutoCollect':
    "Raccogli le attività /batch-api di questo progetto in sessioni interattive al termine del batch (anche all'avvio) e scrivi i risultati. Interroga il provider tramite HTTP; non chiama mai il modello e non riprova mai gli elementi non riusciti.",
  'settings.label.general.showSessionRecap': 'Mostra riepilogo sessione',
  'settings.label.general.sessionRecapAwayThresholdMinutes':
    'Soglia riepilogo sessione (minuti)',
  'settings.description.general.sessionRecapAwayThresholdMinutes':
    'Quanti minuti deve essere sfocato il terminale prima che venga attivato un riepilogo automatico alla messa a fuoco successiva. Corrisponde al valore predefinito del codice Claude di 5 minuti; rilancia se esegui brevemente alt-tab e non vuoi che i riepiloghi si accumulino.',
  'settings.label.general.cleanupPeriodDays': 'Periodo di pulizia (giorni)',
  'settings.description.general.cleanupPeriodDays':
    "Numero di giorni per conservare i backup della sessione ~/.qwen/file-history/ utilizzati da /rewind, le trascrizioni del subagente in background in <projectDir>/subagents/ e i registri di debug della sessione nella directory debug/ di runtime. I dati più vecchi vengono rimossi da un passaggio di pulizia in background che viene eseguito al massimo una volta al giorno. Imposta su 0 per la conservazione minima (~1 ora): protegge le sessioni toccate nell'ultima ora, oltre alla sessione attualmente attiva.",
  'settings.label.general.gitCoAuthor': 'Attribuzione',
  'settings.description.general.gitCoAuthor':
    'Attribuzione aggiunta ai commit git e alle richieste pull create tramite Qwen Code.',
  'settings.label.general.gitCoAuthor.commit': 'Attribuzione: commit',
  'settings.description.general.gitCoAuthor.commit':
    'Aggiungi un trailer scritto in collaborazione ai messaggi di commit git E allega una nota git di attribuzione AI per file (`refs/notes/ai-attribution`) per i commit effettuati tramite Qwen Code. La disabilitazione salta entrambi.',
  'settings.label.general.gitCoAuthor.pr': 'Attribuzione: PR',
  'settings.description.general.gitCoAuthor.pr':
    "Aggiungi una riga di attribuzione Qwen Code alle descrizioni PR durante l'esecuzione di `gh pr create`.",
  'settings.label.general.debugKeystrokeLogging':
    'Eseguire il debug della registrazione dei tasti',
  'settings.description.general.debugKeystrokeLogging':
    'Abilita la registrazione del debug delle sequenze di tasti sulla console.',
  'settings.label.general.language': 'Lingua: interfaccia',
  'settings.description.general.language':
    'Lingua dell’interfaccia. Usa Automatico per seguire la lingua del browser.',
  'settings.option.general.language.auto': 'Auto (rileva dal sistema)',
  'settings.option.general.language.en': 'Inglese (inglese)',
  'settings.option.general.language.zh-TW': '繁體中文 (cinese tradizionale)',
  'settings.option.general.language.zh': '中文 (cinese)',
  'settings.option.general.language.ru': 'Русский (russo)',
  'settings.option.general.language.de': 'Deutsch (tedesco)',
  'settings.option.general.language.ja': '日本語 (giapponese)',
  'settings.option.general.language.pt': 'Português (portoghese)',
  'settings.option.general.language.fr': 'Francese (francese)',
  'settings.option.general.language.ca': 'Català (catalano)',
  'settings.option.general.language.ar': 'العربية (arabo)',
  'settings.label.general.displayLanguage':
    'Lingua: visualizzazione della traduzione',
  'settings.description.general.displayLanguage':
    "Mostra le risposte del modello e i pensieri aperti tradotti in questa lingua nel terminale e nello Web Shell. La modella risponde come al solito; la conversazione memorizzata, ciò che legge il modello e il testo copiato mantengono l'originale. Ogni blocco tradotto costa una chiamata al modello veloce o al modello di sessione quando non ne è impostato nessuno. Funziona senza installare nulla o attivare funzionalità sperimentali.",
  'settings.option.general.displayLanguage.off': 'Disattivato',
  'settings.option.general.displayLanguage.zh-CN': 'Cinese semplificato',
  'settings.option.general.displayLanguage.en': 'Inglese',
  'settings.label.general.terminalBell': 'Notifica campanello del terminale',
  'settings.description.general.terminalBell':
    'Riproduce il suono della campana del terminale quando la risposta viene completata o necessita di approvazione.',
  'settings.label.general.notificationMode': 'Modalità di notifica',
  'settings.description.general.notificationMode':
    'Quali eventi del terminale non focalizzato attivano una notifica campanello/sistema operativo. "all" si attiva a ogni richiesta di approvazione dello strumento E al completamento dell\'attività (comportamento attuale). "task-complete" sopprime la notifica per approvazione e si attiva solo quando un\'attività lunga ritorna inattiva. Richiede che `terminalBell` sia abilitato; altrimenti nessuna notifica verrà attivata indipendentemente dalla modalità.',
  'settings.option.general.notificationMode.all':
    'Tutto (approvazioni + completamento attività)',
  'settings.option.general.notificationMode.task-complete':
    "Solo completamento dell'attività",
  'settings.label.general.preventSystemSleep':
    "Prevenire la sospensione del sistema durante l'esecuzione",
  'settings.description.general.preventSystemSleep':
    'Impedisce la sospensione del sistema mentre Qwen Code trasmette in streaming una risposta del modello o esegue strumenti. Il tempo di inattività e le richieste di autorizzazione non inibiscono la sospensione.',
  'settings.label.general.chatRecording': 'Registrazione chat',
  'settings.description.general.chatRecording':
    'Abilita il salvataggio della cronologia chat su disco. Disabilitarlo impedirà anche il funzionamento di --continue e --resume.',
  'settings.label.general.defaultFileEncoding': 'Codifica file predefinita',
  'settings.description.general.defaultFileEncoding':
    'Codifica predefinita per i nuovi file. Utilizzare "utf-8" (impostazione predefinita) per UTF-8 senza distinta base o "utf-8-bom" per UTF-8 con distinta base. Modificalo solo se il tuo progetto richiede specificamente la distinta base.',
  'settings.option.general.defaultFileEncoding.utf-8':
    'UTF-8 (senza distinta base)',
  'settings.option.general.defaultFileEncoding.utf-8-bom':
    'UTF-8 con distinta base',
  'settings.label.review': 'Revisione',
  'settings.description.review': 'Impostazioni per la competenza /review.',
  'settings.label.review.attribution': 'Attribuzione: recensione',
  'settings.description.review.attribution':
    'Aggiungi il piè di pagina di attribuzione che nomina il modello e la versione CLI (ad esempio "_— qwen3-coder tramite Qwen Code /review (v0.21.2)_") per rivedere i corpi e i commenti in linea pubblicati su GitHub. Disattiva la pubblicazione di recensioni senza attribuzione AI VISIBILE: nessun piè di pagina e nessun indicatore di gravità "**[Critico]**"/"**[Suggerimento]**" sui commenti pubblicati e sugli elenchi dei corpi. I post non attribuiti rimangono identificabili nella fonte non elaborata: ogni commento pubblicato porta un indicatore di gravità invisibile ("<!-- qwen-review critical -->") e il corpo della revisione porta un indicatore del registro ("<!-- qwen-review-ledger ... -->") - qualsiasi cosa legga i corpi dei commenti (automazione dell\'API GitHub, i flussi di lavoro a cui si associa questa impostazione) riconosce ancora un artefatto /review e il rilevamento dei duplicati pre-invio riconosce i post precedenti dell\'account in revisione in base a l\'indicatore di gravità, sebbene i post non attribuiti di altri account sfuggano ad esso. Un\'altra conseguenza: la modalità Solo critica di qwen-autofix (attivata dopo il round 5, o prima quando il budget di crescita differenziale di una finestra di conteggio interviene) non riconosce più i risultati pubblicati come critici e li rinvia. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell\'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.',
  'settings.label.review.sandbox': 'Sandbox il codice rivisto: review',
  'settings.description.review.sandbox':
    "Esegui i comandi del repository REVIEWED: installazione delle dipendenze (utilizzando l'acquisizione `--ignore-scripts` online a due fasi più la ricostruzione del ciclo di vita offline in sandbox del kernel condiviso), la build, la suite di test e ogni sonda di mutazione - all'interno di un confine isolato invece che direttamente come te. Una revisione esegue il codice che sta revisionando e i comandi senza sandbox ereditano l'intero ambiente del processo di revisione (su CI che include il modello e le credenziali GitHub). \"auto\" utilizza un contenitore rinforzato quando docker o podman risponde, ricorre al bubblewrap Linux (`bwrap`) quando nessun runtime del contenitore risponde su Linux e viene eseguito direttamente quando non ne è disponibile nessuno; \"required\" rifiuta di eseguirli senza sandbox, il che rende le prove che dipendono dall'esecuzione (risultati di build/test, verdetti di mutazione, `Source: [probe]`, sonde tmux dell'host) non disponibili per quell'esecuzione anziché terminare la revisione; \"a livelli\" classifica l'attendibilità PR e i file modificati ad alto rischio in `trusted-shared-kernel` (contenitore rafforzato prima con fallback Linux `bwrap` per PR attendibili, solo contenitore per downgrade della lista consentita di contenuti esterni, nessun fallback host) rispetto a `hardware-isolated` (petardo/vfkit/provider-vm, con chiusura in errore senza downgrade a contenitore, bwrap o host); \"off\" è il comportamento odierno e rimane l'impostazione predefinita, perché il sandboxing di una build modifica di sorpresa ciò su cui vengono compilati i moduli nativi. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository non può disattivare il contenimento esistente per contenerlo.",
  'settings.option.review.sandbox.off':
    'Disattivato (esegui direttamente il codice rivisto)',
  'settings.option.review.sandbox.auto':
    'Auto (contenitore rinforzato o bwrap Linux quando disponibile)',
  'settings.option.review.sandbox.required':
    'Obbligatorio (non eseguirlo mai senza sandbox)',
  'settings.option.review.sandbox.tiered':
    'A livelli (container/bwrap classificati come affidabili rispetto a hardware isolato, fail-closed)',
  'settings.label.review.effort': 'Sforzo predefinito: revisione',
  'settings.description.review.effort':
    'Sforzo predefinito per /review quando non si applica né --effort né un livello tipizzato esplicitamente ricordato dal progetto. "auto" mantiene la regola incorporata (alta per PR, media per modifiche locali). Vince un livello esplicito o ricordato; un --comment efficace forza ancora alto e --fix ancora pavimenti a medio. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell\'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.',
  'settings.option.review.effort.auto': 'Auto (alto per PR, medio per locale)',
  'settings.option.review.effort.low': 'Basso',
  'settings.option.review.effort.medium': 'Medio',
  'settings.option.review.effort.high': 'Alto',
  'settings.label.review.comment':
    'Commenta per impostazione predefinita: revisione',
  'settings.description.review.comment':
    "Tratta ogni PR /review come se fosse stato passato --comment: i risultati vengono pubblicati nella richiesta pull senza flag. Il post si lega comunque al PR indicato nell'invocazione. Abilitalo solo se vuoi che le recensioni siano sempre pubblicate. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.",
  'settings.label.review.severityFloor': 'Piano di distacco: revisione',
  'settings.description.review.severityFloor':
    'La gravità più bassa pubblicata da un PR /review quando non viene fornito --severity-floor. "auto" mantiene l\'impostazione predefinita adattiva del round: i suggerimenti vengono pubblicati fino al round 5 e dal round 6 vengono pubblicati solo i suggerimenti critici, mentre i suggerimenti ad alta sicurezza altrimenti pubblicabili vengono registrati e differiti (i risultati con bassa sicurezza e quelli graditi rimangono solo sul terminale come sempre); sotto "auto", i round 2-5 rinviano inoltre nuovi suggerimenti sul codice invariati rispetto al round precedente: la stessa disciplina che impedisce ai round di revisione di gonfiare un PR. "critico" applica la postura del round 1; "suggerimento" mantiene la pubblicazione dei suggerimenti ad ogni round. I bersagli non PR non hanno round e ignorano questo. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell\'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.',
  'settings.option.review.severityFloor.auto':
    'Automatico (solo critico dal round 6)',
  'settings.option.review.severityFloor.critical': 'Solo critico (ogni round)',
  'settings.option.review.severityFloor.suggestion': 'Suggerimenti e critiche',
  'settings.label.review.reverseAuditRounds':
    'Soffitto rotondo dell’audit inverso: revisione',
  'settings.description.review.reverseAuditRounds':
    "Abbassare il limite rotondo del ciclo di audit inverso per ogni revisione ad alto impegno. Il limite viene normalmente scelto dalla topologia del differenziale (10 piccoli / 5 in blocchi; un differenziale enorme è 3 quando l'esecuzione ha una scadenza per la revisione e 5 quando non ce l'ha, perché tale riduzione risponde a un limite CI e si applica solo dove ne esiste uno) perché un round costa un agente su un differenziale piccolo e circa 90 minuti su uno enorme; questa impostazione può solo ABBASSARE qualunque livello si applichi, mai aumentarlo: un valore che non è un numero intero superiore a zero o che è fuori intervallo (inferiore a 3 o superiore al livello del piano) viene ignorato e lascia intatto il livello - JSON Schema non ha un tipo intero qui, quindi una frazione viene convalidata in un editor e viene quindi scartata in fase di esecuzione. Comprendi cosa acquista prima di abilitarlo: il ciclo termina con due round asciutti consecutivi, quindi tagliare il limite non fa convergere le recensioni prima, le fa fermare prima di convergere più spesso - e ogni arresto di questo tipo viene divulgato come ambito non revisionato e limita il verdetto al Commento, quindi una recensione più economica è anche quella che non può più Approvare. Per spendere MENO in recensioni in generale, preferisci lo \"sforzo\". Niente qui fa sì che un ciclo venga eseguito PIÙ LUNGO: una scadenza di revisione delimita un'esecuzione anziché estenderla, e con un'impostazione di differenza enorme si abbassa il limite da 5 a 3 anziché aumentarlo. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.",
  'settings.label.review.approachRounds':
    'Soglia del giro del segnale di avvicinamento: revisione',
  'settings.description.review.approachRounds':
    "Quanti round deve raggiungere una richiesta pull prima che la revisione possa aggiungere un paragrafo consultivo che dice la forma del cambiamento, piuttosto che la patch corrente, sembra la domanda aperta. Appare solo quando anche la differenza è aumentata più volte da quando la revisione l'ha misurata per la prima volta, e mai su Approva. È solo divulgazione: non aggiunge alcun risultato, non modifica alcun verdetto e non blocca nulla: esiste perché ogni risultato è ancorato a una linea nella differenza corrente, quindi la revisione può segnalare dove un approccio fa trapelare ma mai che un approccio diverso eliminerebbe tutte le fughe di notizie in una volta. Lasciare a 0 per mantenere la soglia incorporata di 5 round; alzalo per far apparire il paragrafo più tardi e impostalo molto alto per silenziarlo. Un valore che non sia un numero intero superiore allo zero viene ignorato. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository non può impostare criteri di revisione per i propri revisori.",
  'settings.label.verifyPr': 'Verifica PR',
  'settings.description.verifyPr':
    "Coordinate per un giro di pubblicazione manuale /verify-pr. Ogni valore viene visualizzato all'avvio come variabile di ambiente già letta dall'abilità, quindi l'host non deve essere ripetuto per round. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults.",
  'settings.label.verifyPr.assetsRepo': 'Repository delle risorse: verifica-pr',
  'settings.description.verifyPr.assetsRepo':
    "Lo `owner/repo` che ospita gli screenshot di un collegamento rotondo `--publish` dal suo commento PR, è emerso come `QWEN_VERIFY_ASSETS_REPO`; `--assets-repo` lo sovrascrive comunque. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository non può scegliere dove pubblicare le proprie prove di verifica.",
  'settings.label.verifyPr.assetsBranch': 'Ramo risorse: verifica-pr',
  'settings.description.verifyPr.assetsBranch':
    "Il ramo all'interno di quel repository è emerso come `QWEN_VERIFY_ASSETS_BRANCH`; senza di esso un round viene pubblicato su `assets/pr<n>-validation`. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults, per lo stesso motivo di `verifyPr.assetsRepo`.",
  'settings.label.output': 'Output',
  'settings.description.output': "Impostazioni per l'output CLI.",
  'settings.label.output.format': 'Formato di uscita',
  'settings.description.output.format':
    "Il formato dell'output della CLI. Con `stream-json`, le esecuzioni avviate con un prompt si comportano come non interattive (senza testa), corrispondenti a `--output-format stream-json`. I flag convalidati al momento dell'analisi argv (`--include-partial-messages`, `--input-format stream-json`) richiedono ancora il flag `--output-format stream-json` esplicito.",
  'settings.option.output.format.text': 'Testo',
  'settings.option.output.format.json': 'JSON',
  'settings.option.output.format.stream-json': 'Trasmetti in streaming JSON',
  'settings.label.output.showTimestamps': 'Mostra timestamp',
  'settings.description.output.showTimestamps':
    "Mostra il timestamp [HH:MM:SS] prima di ogni risposta dell'assistente.",
  'settings.label.dualOutput': 'Doppia uscita',
  'settings.description.dualOutput':
    'Modalità sidecar a doppio output: emette eventi JSON strutturati su un secondo canale mentre la TUI esegue il rendering normalmente su stdout. Vedi docs/users/features/dual-output.md. I flag CLI hanno la precedenza su queste impostazioni.',
  'settings.label.dualOutput.jsonFile': 'File evento JSON',
  'settings.description.dualOutput.jsonFile':
    "Percorso del file per l'output dell'evento JSON strutturato. Equivalente a --json-file. Ignorato se è impostato anche --json-fd o --json-file.",
  'settings.label.dualOutput.inputFile': 'File di input remoto',
  'settings.description.dualOutput.inputFile':
    'Percorso file per comandi di input remoti (JSONL). Equivalente a --input-file. Ignorato se è impostato anche --input-file.',
  'settings.category.UI': 'interfaccia utente',
  'settings.label.ui': 'interfaccia utente',
  'settings.description.ui': "Impostazioni dell'interfaccia utente.",
  'settings.label.ui.allowedApprovalModes':
    'Web Shell Modalità di approvazione',
  'settings.description.ui.allowedApprovalModes':
    "Modalità di approvazione dell'esecuzione offerte da Web Shell. Ometti di mostrare default, modifica automatica, auto e yolo; un elenco vuoto non ne offre nessuno. L'host consentitoApprovalModes sovrascrive questa impostazione. Solo presentazione: non modifica la modalità corrente né applica le autorizzazioni di backend. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati con un avviso. Modifica direttamente settings.json.",
  'settings.label.ui.theme': 'Tema',
  'settings.description.ui.theme': "Il tema colore per l'interfaccia utente.",
  'settings.label.ui.brand': 'Marchio Web Shell',
  'settings.description.ui.brand':
    "Nome del prodotto e logo presentati da Web Shell. Leggi solo dagli ambiti dell'operatore (Impostazioni predefinite del sistema, Utente, Sistema): un file di impostazioni dell'area di lavoro non può rinominare la shell, perché in genere proviene da un repository che la persona che apre la shell non ha scritto. Non modificabile dalla pagina Impostazioni del browser; modificare direttamente settings.json.",
  'settings.label.ui.brand.name': 'Web Shell Marchio',
  'settings.description.ui.brand.name':
    "Nome del prodotto mostrato nella barra laterale Web Shell, nell'intestazione di benvenuto, nel pannello Informazioni e nel titolo della scheda del browser. Igienizzato ad una sola linea; limitato a 80 caratteri. Un valore segnaposto che la sostituzione cambierebbe ($VAR/${VAR} con la variabile impostata) viene rifiutato con un avviso sullo stderr del daemon, perché l'origine della sostituzione è a livello di processo e uno area di lavoro potrebbe fornirlo; un segnaposto irrisolvibile viene mantenuto alla lettera. Lascia vuoto per utilizzare il nome integrato. Il banner del terminale ha una propria impostazione separata, `ui.customBannerTitle`.",
  'settings.label.ui.brand.logoPath': 'Web Shell Percorso del logo del marchio',
  'settings.description.ui.brand.logoPath':
    'Percorso di un file SVG utilizzato come logo della barra laterale Web Shell e favicon del browser. Un "~" iniziale viene espanso e un percorso relativo si risolve nella directory del file di impostazioni che lo dichiara. Il file deve essere un file normale, non un collegamento simbolico e non raggiungibile tramite più di un collegamento fisico, al massimo 32 KiB sia su disco che una volta decodificato in UTF-8, e il suo elemento radice deve essere un <svg> con spazio dei nomi: un xmlns predefinito o un collegamento xmlns:svg su una radice associata a prefisso è ciò che lo rende renderizzabile come immagine. I segnaposto delle variabili d\'ambiente che potrebbero essere risolti vengono rifiutati, come con il nome del marchio. Lascia vuoto per utilizzare il logo integrato.',
  'settings.label.ui.sidebar': 'Web Shell Barra laterale',
  'settings.description.ui.sidebar':
    'Quali voci elenca la barra laterale Web Shell. Ogni interruttore nasconde solo il pulsante della barra laterale; la funzionalità continua a funzionare e i suoi comandi e collegamenti aprono comunque la pagina.',
  'settings.label.ui.sidebar.showPrWatches': 'Mostra la voce Orologi PR',
  'settings.description.ui.sidebar.showPrWatches':
    'Elenca la voce degli orologi PR nella barra laterale Web Shell. Spegnendolo si nasconde solo il pulsante: gli orologi continuano a funzionare e /autofix-pr apre comunque la pagina.',
  'settings.label.ui.sidebar.showGoals': 'Mostra la voce degli obiettivi',
  'settings.description.ui.sidebar.showGoals':
    'Elenca la voce Obiettivi nella barra laterale Web Shell. Disattivandolo si nasconde solo il pulsante: gli obiettivi continuano a funzionare e /goal apre comunque la pagina.',
  'settings.label.ui.sidebar.showArtifacts': 'Mostra voce artefatti',
  'settings.description.ui.sidebar.showArtifacts':
    "Elenca la voce Artefatti nella barra laterale Web Shell. La disattivazione nasconde solo il pulsante della libreria degli artefatti dell'area di lavoro: il pannello degli artefatti di una sessione non viene influenzato.",
  'settings.label.ui.sidebar.showResourceStrip':
    'Mostra striscia delle risorse',
  'settings.description.ui.sidebar.showResourceStrip':
    'Aggiungi una striscia di carico del daemon compatto, memoria e headroom del disco nella parte superiore della barra laterale Web Shell anche quando è integro.',
  'settings.label.ui.autoModeAcknowledged': 'Modalità automatica confermata',
  'settings.description.ui.autoModeAcknowledged':
    "Vero una volta che l'utente ha visto per la prima volta il messaggio informativo sulla modalità di approvazione AUTO. Imposta automaticamente; non destinato alla configurazione manuale.",
  'settings.label.ui.statusLine': 'Linea di stato',
  'settings.description.ui.statusLine':
    'Configurazione della visualizzazione della riga di stato. Utilizza `type: "preset"` con ID oggetto integrati o `type: "command"` con un comando shell. Il comando opzionale `refreshInterval` (secondi, >= 1) esegue nuovamente il comando su un timer in modo che i dati esterni rimangano aggiornati. Imposta `respectUserColors: true` per preservare i codici colore ANSI nell\'output del comando invece di applicare lo stile attenuazione/tema. Imposta `hideContextIndicator: true` per nascondere l\'indicatore di utilizzo del contesto integrato nella sezione destra del piè di pagina oppure `false` per mostrarlo sempre. Quando `hideContextIndicator` non è impostato, l\'indicatore del piè di pagina viene nascosto automaticamente per le linee di stato preimpostate che già includono `context-used` o `context-remaining` e mostrato altrimenti (incluse le linee di stato `command`). Quando non impostato (impostazione predefinita), la preimpostazione predefinita incorporata (nome del progetto, ramo git, modello, utilizzo del contesto) viene mostrata automaticamente; impostato su `null` per disabilitare esplicitamente la riga di stato.',
  'settings.label.ui.customThemes': 'Temi personalizzati',
  'settings.description.ui.customThemes': 'Definizioni di temi personalizzati.',
  'settings.label.ui.hideBuiltinWorktreeIndicator':
    "Nascondi l'indicatore dell'worktree integrato",
  'settings.description.ui.hideBuiltinWorktreeIndicator':
    "Quando è vero, la riga `⎇ worktree-<branch> (<slug>)` incorporata nel piè di pagina è nascosta. Lo stato dell'worktree viene ancora visualizzato negli script personalizzati della riga di stato tramite il payload stdin (`worktree.{name, path, branch, original_cwd, original_branch}`). Mantieni il valore predefinito `false` a meno che la tua statusline personalizzata non esegua il rendering dell'worktree stesso, altrimenti un worktree attivo silenziosamente non ha alcuna possibilità di interfaccia utente.",
  'settings.label.ui.hideWindowTitle': 'Nascondi il titolo della finestra',
  'settings.description.ui.hideWindowTitle':
    'Nascondi la barra del titolo della finestra',
  'settings.label.ui.disableWorkflowKeywordTrigger':
    "Disabilita l'attivazione della parola chiave del flusso di lavoro",
  'settings.description.ui.disableWorkflowKeywordTrigger':
    'Quando è vero, gli invii umani contenenti `workflow` o `ultracode` non guidano più dolcemente la turno attuale verso lo strumento Flusso di lavoro. Si applica ai messaggi SDK di terminale, IDE, Web e esplicitamente di origine umana quando i flussi di lavoro sono abilitati. Le semplici istruzioni senza testa e i messaggi automatici non attivano questo promemoria.',
  'settings.label.ui.showStatusInTitle': 'Mostra lo stato nel titolo',
  'settings.description.ui.showStatusInTitle':
    'Mostra il nome e lo stato della sessione Qwen Code nel titolo della finestra del terminale',
  'settings.label.ui.hideTips': 'Nascondi suggerimenti',
  'settings.description.ui.hideTips':
    "Nascondi suggerimenti utili nell'interfaccia utente",
  'settings.label.ui.history': 'Cronologia',
  'settings.description.ui.history':
    'Impostazioni di visualizzazione della cronologia.',
  'settings.label.ui.history.collapseOnResume': 'Comprimi al curriculum',
  'settings.description.ui.history.collapseOnResume':
    'Se comprimere la cronologia per impostazione predefinita quando si riprende una sessione.',
  'settings.label.ui.history.collapsePreviewCount':
    'Comprimi conteggio anteprima',
  'settings.description.ui.history.collapsePreviewCount':
    'Numero di turni utente più recenti da mantenere visibili quando si comprime la cronologia al ripristino. 0 comprime tutta la cronologia ripristinata per impostazione predefinita; -1 mostra tutta la cronologia ripristinata.',
  'settings.label.ui.showLineNumbers': 'Mostra i numeri di riga nel codice',
  'settings.description.ui.showLineNumbers':
    "Mostra i numeri di riga nell'output del codice.",
  'settings.label.ui.renderMode': 'Modalità di rendering Markdown',
  'settings.description.ui.renderMode':
    'Modalità di visualizzazione Markdown predefinita. Utilizza "render" per anteprime visive avanzate o "raw" per mostrare Markdown orientato all\'origine per impostazione predefinita. Attiva/disattiva durante una sessione con Alt/Opzione+M; su macOS il terminale deve inviare Option come Meta.',
  'settings.option.ui.renderMode.render':
    'Eseguire il rendering di anteprime visive',
  'settings.option.ui.renderMode.raw': 'Mostra la fonte grezza',
  'settings.label.ui.showCitations': 'Mostra citazioni',
  'settings.description.ui.showCitations':
    'Mostra citazioni per il testo generato nella chat.',
  'settings.label.ui.customWittyPhrases':
    'Frasi spiritose personalizzate (obsolete)',
  'settings.description.ui.customWittyPhrases':
    'Deprecato. Le frasi di caricamento a rotazione sono state rimosse, quindi questo valore viene ignorato. La chiave viene comunque accettata in modo che i file delle impostazioni esistenti continuino a caricarsi senza un avviso di chiave sconosciuta.',
  'settings.label.ui.showResponseTokensPerSecond':
    'Mostra token di risposta al secondo',
  'settings.description.ui.showResponseTokensPerSecond':
    'Mostra una stima di token/sec in tempo reale accanto al contatore dei token di risposta mentre il modello è in streaming. Ha effetto nella sessione successiva.',
  'settings.label.ui.enableWelcomeBack':
    'Mostra la finestra di dialogo Bentornato',
  'settings.description.ui.enableWelcomeBack':
    'Mostra la finestra di dialogo di bentornato quando si torna a un progetto con la cronologia delle conversazioni. Scegliendo "Avvia nuova sessione di chat" si sopprime la finestra di dialogo per quel progetto finché il riepilogo del progetto non cambia.',
  'settings.label.ui.enableUserFeedback': 'Abilita feedback utente',
  'settings.description.ui.enableUserFeedback':
    'Mostra una finestra di dialogo di feedback opzionale dopo le conversazioni per migliorare le prestazioni di Qwen.',
  'settings.label.ui.enableCacheSharing':
    'Abilita la condivisione della cache per i suggerimenti',
  'settings.description.ui.enableCacheSharing':
    'Utilizza query derivate con riconoscimento della cache per la generazione di suggerimenti. Riduce i costi sui provider che supportano la memorizzazione nella cache dei prefissi (sperimentale).',
  'settings.label.ui.enableSpeculation': "Abilita l'esecuzione speculativa",
  'settings.description.ui.enableSpeculation':
    "Esegui speculativamente i suggerimenti accettati prima dell'invio. I risultati vengono visualizzati immediatamente quando accetti (sperimentale).",
  'settings.label.ui.accessibility': 'Accessibilità',
  'settings.description.ui.accessibility': 'Impostazioni di accessibilità.',
  'settings.label.ui.accessibility.enableLoadingPhrases':
    'Abilita caricamento frasi (obsoleto)',
  'settings.description.ui.accessibility.enableLoadingPhrases':
    'Deprecato. Le frasi di caricamento a rotazione sono state rimosse, quindi questo valore viene ignorato. La chiave viene comunque accettata in modo che i file delle impostazioni esistenti continuino a caricarsi senza un avviso di chiave sconosciuta.',
  'settings.label.ui.accessibility.screenReader': 'Modalità lettore schermo',
  'settings.description.ui.accessibility.screenReader':
    "Rendere l'output in testo semplice per essere più accessibile allo screen reader",
  'settings.label.ui.feedbackLastShownTimestamp':
    'Timestamp ultimo mostrato del feedback',
  'settings.description.ui.feedbackLastShownTimestamp':
    "L'ultima volta che è stata mostrata la finestra di dialogo di feedback.",
  'settings.label.ui.compactMode': 'Modalità compatta',
  'settings.description.ui.compactMode':
    'Ritirato: la visualizzazione compatta è sempre attiva sia nella TUI che nella shell Web. La chiave viene mantenuta in modo che i file delle impostazioni esistenti non avvisino.',
  'settings.label.ui.useTerminalBuffer':
    'Cronologia virtualizzata (riduce lo sfarfallio nelle sessioni lunghe)',
  'settings.description.ui.useTerminalBuffer':
    "Visualizza la cronologia delle conversazioni in una visualizzazione scorrevole in-app anziché nel buffer di scorrimento indietro del terminale. Abilitato per impostazione predefinita nei terminali interattivi compatibili per evitare sfarfallio, scorrimento temporale e blocco dell'interfaccia durante sessioni lunghe, dopo Ctrl+O, dopo Ctrl+E / Ctrl+F (espandi), dopo il ridimensionamento della finestra o quando si preme nuovamente il tasto Alt. La modalità di lettura dello schermo e l'output non interattivo come stdout convogliato o CI utilizzano invece l'output del terminale di sola aggiunta. Scorri con Maiusc+↑/↓ (riga), PgSu/PgGiù (pagina), Ctrl+Home/Fine (alto/basso) o la rotellina del mouse. Abilita anche le interazioni con il mouse: fare clic su un'opzione in un menu/finestra di dialogo per selezionarla, passare il mouse per evidenziarla e fare clic nel prompt per posizionare il cursore. NON utilizza lo scorrimento indietro del terminale host quando è abilitato. Trascinare per selezionare il testo nella finestra (il doppio/triplo clic seleziona una parola/riga), copiato al rilascio. Per utilizzare invece la selezione del terminale, tieni premuto Maiusc (o Opzione su macOS) durante il trascinamento. Un singolo clic apre un collegamento ipertestuale http(s) sotto il puntatore (altri schemi di collegamento vengono copiati negli appunti) e facendo clic con il pulsante destro del mouse su un collegamento o una selezione di testo si apre un menu contestuale in-app. Queste interazioni con il mouse sono controllate da ui.mouseTracking; disabilita questa impostazione per riportare completamente il mouse al terminale.",
  'settings.label.ui.showScrollbar':
    'Mostra barra di scorrimento (cronologia virtualizzata)',
  'settings.description.ui.showScrollbar':
    'Mostra la barra di scorrimento che si nasconde automaticamente nella finestra scorrevole in-app (Cronologia virtualizzata). La barra viene visualizzata durante lo scorrimento e scompare quando è inattiva. Disabilita per nasconderlo completamente.',
  'settings.label.ui.mouseTracking': 'Tracciamento del mouse',
  'settings.description.ui.mouseTracking':
    "Abilita il tracciamento del mouse SGR in-app. Quando è abilitato, Qwen Code acquisisce eventi del mouse per la selezione del testo, il clic per posizionare negli input di testo, il passaggio del mouse sulla riga, la commutazione degli elementi della cronologia e lo scorrimento della finestra. Poiché il terminale inoltra tutti gli eventi del mouse all'app, Qwen Code fornisce i propri equivalenti per ciò che il terminale non può più fare in modo nativo: un singolo clic apre un collegamento ipertestuale http(s) sotto il puntatore (altri schemi di collegamento vengono copiati negli appunti) e il clic con il pulsante destro del mouse su un collegamento o una selezione di testo apre un menu contestuale in-app con Apri collegamento / Copia indirizzo collegamento / Copia selezione. Disabilitare per riportare completamente il mouse al terminale (menu nativo di scelta rapida e clic sui collegamenti); questo disattiva tutte le interazioni del mouse in-app e nella cronologia virtualizzata la rotellina non fa più scorrere la trascrizione: utilizza invece Shift+↑/↓, PgUp/PgDn o Ctrl+Home/End (associalo a ui.useTerminalBuffer: false per ripristinare lo scorrimento indietro del terminale nativo).",
  'settings.label.ui.arrowKeysScrollTranscript':
    'Trascrizione di scorrimento dei tasti freccia (cronologia virtualizzata)',
  'settings.description.ui.arrowKeysScrollTranscript':
    'Lascia che un semplice ↑/↓ scorra la trascrizione mentre il compositore è vuoto nella cronologia virtualizzata, invece di richiamare la cronologia degli input. Disattivato per impostazione predefinita: ↑/↓ percorre le istruzioni precedenti e la trascrizione scorre con Maiusc+↑/↓ (riga), PgSu/PgGiù (pagina), Ctrl+Home/Fine (alto/basso) o la rotellina del mouse. Attivalo solo per un terminale o multiplexer che non passa il reporting del mouse e ruota lo scorrimento della rotellina/trackpad premendo i tasti ↑/↓, dove quella sequenza di ↑/↓ altrimenti sostituirebbe silenziosamente il compositore con un prompt più vecchio. Mentre è attivo, usa Ctrl+P / Ctrl+N per la cronologia di input da un compositore vuoto.',
  'settings.label.ui.showToolCallDetails':
    'Mostra i dettagli della chiamata dello strumento',
  'settings.description.ui.showToolCallDetails':
    "Mostra argomenti e risultati dello strumento in linea. Disabilita il rendering delle chiamate degli strumenti ordinari come un riepilogo di una riga; nella Cronologia virtualizzata del renderer Ink, fai clic sul riepilogo per espanderlo e sulla prima riga del gruppo espanso per comprimerlo nuovamente oppure premi Ctrl+O per i dettagli completi. Le richieste di approvazione, i comandi shell avviati dall'utente e le shell interattive mirate rimangono espanse.",
  'settings.label.ui.showToolCallArgs':
    'Mostra argomenti di chiamata strumento',
  'settings.description.ui.showToolCallArgs':
    'Lo strumento di rendering chiama sulla propria riga con i relativi argomenti grezzi in linea, invece del riepilogo compatto basato sul tipo che ripiega i batch di lettura/ricerca/elenco in "Leggi 3 file". Utile durante il debug di integrazioni MCP o schemi di strumenti. Si applica ovunque siano disponibili gli argomenti: turni dal vivo, ripresi, con visualizzazione agente e speculati. La riga è limitata a 2 righe a capo (e mai più di 1000 caratteri) e troncata con un indicatore `+N chars`; premi Ctrl+O per il payload completo. I gruppi di agenti secondari paralleli in esecuzione mantengono il loro elenco compatto e le sessioni collegate al daemon non contengono argomenti, quindi entrambi mantengono la visualizzazione compatta: premi Ctrl+O lì. Non modifica il troncamento dell\'output del risultato.',
  'settings.label.ui.shellOutputMaxLines':
    'Linee massime di output della shell',
  'settings.description.ui.shellOutputMaxLines':
    "Numero massimo di righe di output della shell mostrate in linea. Impostato su 0 per disabilitare il limite e mostrare l'output completo. Il conteggio delle linee nascoste viene ancora evidenziato tramite l'indicatore `+N lines`.",
  'settings.label.ui.hideBanner': 'Nascondi banner',
  'settings.description.ui.hideBanner':
    'Nascondi il banner ASCII di avvio e il pannello informativo.',
  'settings.label.ui.customBannerTitle': 'Titolo del banner personalizzato',
  'settings.description.ui.customBannerTitle':
    'Sostituisci il titolo predefinito ">_ Qwen Code" mostrato nel pannello informativo del banner. Il suffisso della versione viene sempre aggiunto.',
  'settings.label.ui.customBannerSubtitle': 'Sottotitolo banner personalizzato',
  'settings.description.ui.customBannerSubtitle':
    'Riga di sottotitolo facoltativa visualizzata tra il titolo del banner e la riga di autorizzazione/modello. Quando non è impostato, il pannello informativo mantiene la riga spaziatrice vuota.',
  'settings.label.ui.customAsciiArt': 'Codice ASCII personalizzato',
  'settings.description.ui.customAsciiArt':
    'Sostituisci l\'art. QWEN ASCII predefinito. Accetta una stringa in linea, {"path": "..."} o {"small": ..., "large": ...} per la selezione in base alla larghezza.',
  'settings.category.IDE': 'IDE',
  'settings.label.ide': 'IDE',
  'settings.description.ide': 'Impostazioni di integrazione IDE.',
  'settings.label.ide.enabled': "Connessione automatica all'IDE",
  'settings.description.ide.enabled':
    "Abilita la modalità di integrazione IDE. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati con un avviso.",
  'settings.label.ide.hasSeenNudge': "Ha visto il Nudge all'integrazione IDE",
  'settings.description.ide.hasSeenNudge':
    "Se l'utente ha visto la spinta all'integrazione IDE.",
  'settings.category.Privacy': 'Privacy',
  'settings.label.privacy': 'Privacy',
  'settings.description.privacy': 'Impostazioni relative alla privacy.',
  'settings.label.privacy.usageStatisticsEnabled':
    'Abilita statistiche di utilizzo',
  'settings.description.privacy.usageStatisticsEnabled':
    "Abilita la raccolta di statistiche sull'utilizzo. Disabilitando questa opzione si interrompe anche l'aggiornamento del catalogo models.dev.",
  'settings.label.telemetry': 'Telemetria',
  'settings.description.telemetry': 'Configurazione della telemetria.',
  'settings.label.outboundCorrelation': 'Correlazione in uscita',
  'settings.description.outboundCorrelation':
    "RILEVANTE PER LA SICUREZZA. Controlla quali dati di correlazione lato client qwen-code scrive nelle richieste API LLM in uscita (DashScope, OpenAI, Anthropic, ecc.) — separatamente da `telemetry.*` che regola il flusso di dati nel raccoglitore OTLP PROPRIO dell'operatore. Tutti i valori sono disattivati ​​per impostazione predefinita. Attiva solo quando il provider LLM segnala anche al tuo raccoglitore OTel per l'unione di tracce tra processi (ad esempio ARMS Tracing + DashScope).",
  'settings.label.fastModel': 'Modello veloce',
  'settings.description.fastModel':
    'Modello utilizzato per generare suggerimenti tempestivi ed esecuzione speculativa. Lascia vuoto per utilizzare il modello principale. Un modello più piccolo/più veloce (ad esempio, qwen3-coder-flash) riduce la latenza e i costi.',
  'settings.label.batch': 'Lotto',
  'settings.description.batch':
    'Selezione del modello indipendente per /batch-api e qwen batch. Disimposta per riutilizzare la configurazione del modello principale.',
  'settings.label.batch.model': 'Modello batch',
  'settings.description.batch.model':
    "ID modello in modelProviders. La voce selezionata fornisce l'endpoint, envKey e generationConfig.",
  'settings.label.batch.authType': 'Tipo di autenticazione batch',
  'settings.description.batch.authType':
    'Protocollo batch. Il valore predefinito è openai; sono supportati solo i completamenti chat compatibili con OpenAI.',
  'settings.label.batch.baseUrl': 'URL di base del modello batch',
  'settings.description.batch.baseUrl':
    'modelProviders esatto facoltativo baseUrl per distinguere le voci con lo stesso ID modello.',
  'settings.label.advisorMaxUses':
    'Limite delle chiamate per la sessione del consulente',
  'settings.description.advisorMaxUses':
    "Numero massimo di richieste di Advisor native per sessione, condivise dall'esecutore e dai suoi agenti secondari. Contano le richieste non riuscite. 0 significa illimitato. Ogni richiesta invia la conversazione al provider selezionato e consuma token aggiuntivi. Si applicano solo le impostazioni dell'utente e del sistema.",
  'settings.category.Extensions': 'Estensioni',
  'settings.label.pluginConfigs': 'Configurazione del plugin',
  'settings.description.pluginConfigs':
    "Opzioni mod, dialetto dello strumento e policy sugli eventi non supportati digitati in base al nome del plug-in o al nome@marketplace. Si applicano solo le impostazioni dell'utente e del sistema; riavviare dopo le modifiche.",
  'settings.label.visionBridgeTimeoutMs': 'Timeout del Vision Bridge (ms)',
  'settings.description.visionBridgeTimeoutMs':
    "Timeout per tentativo in millisecondi per la chiamata di trascrizione dell'immagine del Vision Bridge (un numero intero positivo fino a 2147483647). Unset utilizza gli anni '30 incorporati. Aumentare per endpoint di visione lenta o proxy. Impostato con /model --vision --timeout <secondi>.",
  'settings.label.modelFallbacks': 'Fallback del modello',
  'settings.description.modelFallbacks':
    'Elenco ordinato di ID modello di fallback (separati da virgole, massimo 3) da provare quando il modello primario rileva errori di capacità (429/503/529). Esempio: "qwen-plus,qwen-turbo". Impostato tramite CLI con --fallback-model.',
  'settings.label.model': 'Modello',
  'settings.description.model': 'Impostazioni relative al modello generativo.',
  'settings.label.model.name': 'Modello',
  'settings.description.model.name':
    'Il modello da utilizzare per le conversazioni.',
  'settings.label.model.baseUrl': 'URL di base del modello',
  'settings.description.model.baseUrl':
    'URL di base abbinato a model.name; chiarisce quale provider utilizzare quando più voci modelProviders condividono lo stesso ID modello.',
  'settings.label.model.reasoningEffort': 'Sforzo di ragionamento',
  'settings.description.model.reasoningEffort':
    'Sforzo di pensiero predefinito per i modelli senza sforzo salvato. Ogni provider lo associa ai livelli che supporta. Lascia deselezionato per utilizzare il modello/provider predefinito.',
  'settings.option.model.reasoningEffort.low': 'Basso',
  'settings.option.model.reasoningEffort.medium': 'Medio',
  'settings.option.model.reasoningEffort.high': 'Alto',
  'settings.option.model.reasoningEffort.xhigh': 'Molto alto',
  'settings.option.model.reasoningEffort.max': 'Massimo',
  'settings.label.model.preferences': 'Preferenze del modello',
  'settings.description.model.preferences':
    'Sforzo di ragionamento e finestra di contesto risparmiati per percorso del modello.',
  'settings.label.model.catalogRefresh': 'Aggiorna il catalogo Models.dev',
  'settings.description.model.catalogRefresh':
    "Scarica il catalogo dei modelli models.dev in background al massimo una volta ogni 24 ore. Disabilitarlo nelle installazioni gestite che non devono contattare models.dev; i dati del catalogo raggruppati e precedentemente scaricati rimangono disponibili. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati. QWEN_CODE_MODELS_DEV_REFRESH=off nell'ambiente del processo prevale comunque e la disabilitazione di privacy.usageStatisticsEnabled disabilita anche l'aggiornamento.",
  'settings.label.model.maxSessionTurns': 'Turni massimi di sessione',
  'settings.description.model.maxSessionTurns':
    'Numero massimo di turni utente/modello/strumento da mantenere in una sessione. Deve essere un numero intero; -1 significa illimitato.',
  'settings.label.model.maxWallTimeSeconds':
    "Tempo massimo dell'orologio da parete (secondi)",
  'settings.description.model.maxWallTimeSeconds':
    'Budget a livello di esecuzione per esecuzioni senza testa/non presidiate, in secondi. -1 significa illimitato; altrimenti deve essere compreso tra [1, ~2.147.483] (i valori inferiori al secondo e i valori superiori a ~24 giorni vengono rifiutati come errori di battitura). Sovrascrivibile per invocazione tramite --max-wall-time (che accetta anche suffissi di durata come 5m, 1,5h).',
  'settings.label.model.goalTokenBudget': 'Budget dei token obiettivo',
  'settings.description.model.goalTokenBudget':
    "Finestra di spesa autonoma armata su ogni nuovo obiettivo, in token conteggiati dal misuratore obiettivo (totalTokenCount sommato sulle chiamate del modello Goal-turn, agenti secondari diretti in primo piano e controlli del checkpoint/verificatore obiettivo; agenti nidificati/in background, altre query secondarie, cron e turni di notifica sono esclusi). Quando un obiettivo esaurisce la sua finestra, ha a disposizione un turno di chiusura per passare, quindi si ferma finché non lo ripristini, armando così un'altra finestra. Unset utilizza il valore predefinito integrato di 30.000.000; -1 significa illimitato. Zero, valori superiori a 300.000.000 (10 volte il valore predefinito, protezione dagli errori di battitura), altri valori negativi, frazionari o non numerici vengono rifiutati all'avvio.",
  'settings.label.model.goalMaxTurns': 'Obiettivo Max giri',
  'settings.description.model.goalMaxTurns':
    "Finestra di turno di goal attivata su ogni nuovo goal. Ogni turno Obiettivo completato conta, compresi i turni guidati dall'utente; I turni degli utenti sono ancora ammessi al limite massimo, ma possono rendere distensiva la successiva prosecuzione autonoma. Un Obiettivo che raggiunge il soffitto riceve un turno di chiusura da passare, quindi si ferma finché non lo riprendi, il che autorizza un'altra finestra in cima ai turni già terminati. Gli obiettivi di esecuzione non impostati senza limite di turni e -1 lo dicono esplicitamente, ma la rinuncia toglie un limite solo da un obiettivo che lo ha già speso, nel curriculum o nella modifica che segue; un Obiettivo ancora sotto il suo tetto lo mantiene. Un tetto è armato solo su un Obiettivo creato dopo la modifica, quindi delimitare un Obiettivo già presente nel record significa sostituirlo con il set /goal, che avvia un nuovo Obiettivo alla revisione 1 con i suoi contatori azzerati e le sue prove precedenti non più citabili, oppure azzerarlo e ricominciare da capo. Zero, valori superiori a 10.000 e altri valori negativi, frazionari o non numerici vengono rifiutati all'avvio. Le modifiche diventano effettive dopo il riavvio.",
  'settings.label.model.goalMaxActiveMinutes':
    'Obiettivo Minuti attivi massimi',
  'settings.description.model.goalMaxActiveMinutes':
    "Finestra di tempo attivo attivata su ogni nuovo obiettivo, in minuti di tempo mentre l'obiettivo rimane attivo, comprese le attese e il tempo di inattività tra i turni. Il tempo in pausa, bloccato o interrotto non conta, né i tempi di inattività durante un riavvio; un processo sospeso viene comunque addebitato. Un Obiettivo che raggiunge il soffitto riceve un turno di chiusura da passare, quindi si ferma finché non lo riprendi, il che autorizza un'altra finestra. Il limite viene letto tra un turno e l'altro, non da un timer, quindi un obiettivo può superarlo ben prima di fermarsi. Il tempo attivo viene misurato tra le transizioni registrate, quindi il tempo in un turno interrotto da un riavvio non viene addebitato. Gli obiettivi non impostati vengono eseguiti senza limite di tempo e -1 lo dice esplicitamente, ma la disattivazione toglie un limite solo a un obiettivo che lo ha già trascorso, nel curriculum o nella modifica che segue. Un tetto è armato solo su un Obiettivo creato dopo la modifica, quindi delimitare un Obiettivo già presente nel record significa sostituirlo con il set /goal, che avvia un nuovo Obiettivo alla revisione 1 con i suoi contatori azzerati e le sue prove precedenti non più citabili, oppure azzerarlo e ricominciare da capo. Zero, valori superiori a 10.080 (una settimana), altri valori negativi, frazionari o non numerici vengono rifiutati all'avvio. Le modifiche diventano effettive dopo il riavvio.",
  'settings.label.model.goalCheckpointTimeoutSeconds':
    'Timeout checkpoint obiettivo (secondi, obsoleto)',
  'settings.description.model.goalCheckpointTimeoutSeconds':
    'Deprecato. Gli obiettivi non eseguono più chiamate al modello di checkpoint delle prove, perché il verificatore legge direttamente la trascrizione, quindi questo valore viene ignorato. La chiave viene comunque accettata in modo che i file delle impostazioni esistenti continuino a caricarsi senza un avviso di chiave sconosciuta.',
  'settings.label.model.maxToolCalls':
    'Numero massimo di chiamate allo strumento',
  'settings.description.model.maxToolCalls':
    'Budget cumulativo per le chiamate allo strumento per un\'esecuzione (conta ogni strumento eseguito, successo o fallimento; l\'output strutturato in --json-schema è esente). -1 significa illimitato; 0 significa "nessuna chiamata utensile consentita" (la prima chiamata viene interrotta). Limitato a 1.000.000 per correggere errori di battitura. Sovrascrivibile tramite --max-tool-calls.',
  'settings.label.model.maxSubagentDepth':
    'Profondità massima di nidificazione dei subagenti',
  'settings.description.model.maxSubagentDepth':
    "Profondità massima di annidamento degli agenti secondari (livelli in base 1: un agente secondario di livello superiore è il livello 1). 1 mantiene disponibili i subagenti ma disabilita la nidificazione; il valore predefinito 5 consente l'annidamento fino a cinque livelli di profondità. I valori si limitano all'intervallo 1-100; i valori non finiti tornano al valore predefinito. I compagni di squadra, i fork e gli agenti generati dal flusso di lavoro non nidificano mai indipendentemente da questa impostazione. Sostituibile tramite --max-subagent- Depth.",
  'settings.label.model.chatCompression': 'Compressione della chat',
  'settings.description.model.chatCompression':
    'Impostazioni di compressione della chat.',
  'settings.label.model.sessionTokenLimit': 'Limite dei token di sessione',
  'settings.description.model.sessionTokenLimit':
    'Il numero massimo di token consentiti in una sessione.',
  'settings.label.model.skipNextSpeakerCheck':
    "Salta il controllo successivo dell'altoparlante",
  'settings.description.model.skipNextSpeakerCheck':
    'Salta il prossimo controllo degli oratori.',
  'settings.label.model.skipWorkflowUsageWarning':
    "Salta avviso sull'utilizzo del flusso di lavoro",
  'settings.description.model.skipWorkflowUsageWarning':
    'Elimina il banner di utilizzo singolo dello strumento flusso di lavoro che descrive la manopola env QWEN_CODE_MAX_TOKENS_PER_WORKFLOW. Il banner viene attivato al massimo una volta per sessione, indipendentemente da questa impostazione.',
  'settings.label.model.maxToolCallsPerTurn':
    'Numero massimo di chiamate utensile per turno',
  'settings.description.model.maxToolCallsPerTurn':
    "Limite rigido per le chiamate allo strumento per turno (un turno del modello più le sue continuazioni di risultati dello strumento; il blocco delle continuazioni di Stop-hook e i turni di obiettivo programmati in runtime iniziano ciascuno un nuovo conteggio). Il turno si ferma alla prima chiamata dello strumento oltre il limite. Le sessioni Daemon/ACP controllano il limite una volta per batch di strumenti, prima dell'esecuzione: un batch che lo oltrepasserebbe viene saltato completamente. Non impostato (impostazione predefinita), 0 o un valore negativo significa nessun limite.",
  'settings.label.model.skipStartupContext': 'Salta il contesto di avvio',
  'settings.description.model.skipStartupContext':
    "Evitare di inviare il contesto di avvio dell'area di lavoro all'inizio di ogni sessione.",
  'settings.label.model.enableOpenAILogging': 'Abilita registrazione OpenAI',
  'settings.description.model.enableOpenAILogging':
    'Abilita la registrazione OpenAI.',
  'settings.label.model.openAILoggingDir': 'OpenAI Directory di registrazione',
  'settings.description.model.openAILoggingDir':
    'Percorso della directory personalizzato per i registri API OpenAI. Se non specificato, il valore predefinito è logs/openai nella directory di lavoro corrente.',
  'settings.label.model.openAILogRetentionDays':
    'OpenAI Conservazione registro (giorni)',
  'settings.description.model.openAILogRetentionDays':
    "Numero di giorni per conservare i file di registro dell'API OpenAI scritti quando EnableOpenAILogging è attivo. I passaggi di pulizia in background completati vengono eseguiti al massimo una volta al giorno in sessioni interattive, headless, SDK stream-json e ACP. I processi non interattivi di breve durata progrediscono al meglio, mentre i processi persistenti eseguono la scansione fino al completamento. Impostato su 0 per la conservazione minima (~1 ora). Per una openAILoggingDir personalizzata, configurala nell'ambito dell'utente o del sistema; la conservazione nell'ambito dell'area di lavoro viene ignorata perché una directory può essere condivisa da più aree di lavoro.",
  'settings.label.model.generationConfig': 'Configurazione della generazione',
  'settings.description.model.generationConfig':
    'Impostazioni di configurazione della generazione.',
  'settings.category.Generation Configuration':
    'Configurazione della generazione',
  'settings.label.model.generationConfig.timeout': 'Tempo scaduto',
  'settings.description.model.generationConfig.timeout':
    'Richiedi timeout in millisecondi.',
  'settings.label.model.generationConfig.streamIdleTimeoutMs':
    'Timeout di inattività dello streaming',
  'settings.description.model.generationConfig.streamIdleTimeoutMs':
    'Massima inattività tra i blocchi trasmessi in streaming per i modelli compatibili con OpenAI, Anthropic, Gemini e Vertex AI, in millisecondi. Impostare su 0 per disabilitare la protezione del minimo. Per i modelli supportati dal provider, configurare questo campo nella voce modelProviders selezionata.',
  'settings.label.model.generationConfig.maxRetries':
    'Numero massimo di tentativi',
  'settings.description.model.generationConfig.maxRetries':
    'Numero massimo di tentativi per richieste non riuscite.',
  'settings.label.model.generationConfig.retryInitialDelayMs':
    'Riprovare il ritardo iniziale',
  'settings.description.model.generationConfig.retryInitialDelayMs':
    'Ritardo iniziale in millisecondi per i tentativi con limite di velocità di streaming.',
  'settings.label.model.generationConfig.retryMaxDelayMs':
    'Riprova con ritardo massimo',
  'settings.description.model.generationConfig.retryMaxDelayMs':
    'Ritardo massimo in millisecondi per i tentativi con limite di velocità di streaming.',
  'settings.label.model.generationConfig.enableCacheControl':
    'Abilita il controllo della cache',
  'settings.description.model.generationConfig.enableCacheControl':
    'Abilita i controlli della cache dei prompt del provider.',
  'settings.label.model.generationConfig.forceGlobalCacheScope':
    "Forza l'ambito della cache globale",
  'settings.description.model.generationConfig.forceGlobalCacheScope':
    'Attiva l\'ambito:"globale" nelle voci cache_control di Anthropic. Disattivato per impostazione predefinita per ogni URL di base, incluso api.anthropic.com: l\'API accetta un punto di interruzione globale solo quando anche ogni blocco precedente ha un ambito globale, cosa che un elenco di strumenti reali non può soddisfare entro il limite di quattro punti di interruzione. Attiva solo per un backend la cui convalida è diversa e che inoltra i campi cache_control più la beta prompt-caching-scope-2026-01-05.',
  'settings.label.model.generationConfig.cacheRetention':
    'Anthropic Conservazione della cache',
  'settings.description.model.generationConfig.cacheRetention':
    "Conservazione cache_control predefinita. Si applica agli ancoraggi della cache Anthropic e ai breakpoint della cache DashScope qwen4. 'effimero' utilizza la specifica predefinita di 5 minuti (nessun ttl in trasmissione). '1h' richiede il livello di cache esteso (ttl: '1h') - nota che il livello 1h scrive a 2x il costo base del token di input (rispetto a 1,25x per il valore predefinito di 5 minuti; le letture memorizzate nella cache rimangono 0,1x per entrambi), quindi ripaga solo quando un prefisso sopravvive abbastanza a lungo tra le richieste per sopravvivere a diverse finestre di 5 minuti.",
  'settings.option.model.generationConfig.cacheRetention.ephemeral':
    'Effimero (5 minuti, predefinito)',
  'settings.option.model.generationConfig.cacheRetention.1h': 'Esteso (1 ora)',
  'settings.label.model.generationConfig.cacheRetentionByBlock':
    'Anthropic Conservazione della cache per blocco',
  'settings.description.model.generationConfig.cacheRetentionByBlock':
    'Override facoltativo per ancoraggio per la conservazione della cache Anthropic. Le chiavi (system, tool, user.last) sovrascrivono generationConfig.cacheRetention quando presente. La risoluzione è normalizzata in modo che la ritenzione sia monotonicamente non crescente nell\'ordine dei cavi (strumento -> sistema -> user.last, secondo la regola "TTL più lungo deve precedere TTL più breve" di Anthropic): impostando un\'ancora su "1h" si promuove anche ogni ancoraggio prima sul cavo su "1h", quindi qualsiasi combinazione qui è valida.',
  'settings.label.model.generationConfig.imageDetail': "Dettagli dell'immagine",
  'settings.description.model.generationConfig.imageDetail':
    'Livello di dettaglio stampato su ciascuna parte image_url per i provider che leggono il campo OpenAI `detail`. Non definito lascia la decisione al server (qwen4-max ha come impostazione predefinita \'alto\', ~16K token immagine per immagine); La risoluzione "bassa" delle transazioni per i token (~2,5K su qwen4-max), "alta" forza la risoluzione completa, "auto" consente al provider di scegliere.',
  'settings.option.model.generationConfig.imageDetail.low':
    'Basso (meno token)',
  'settings.option.model.generationConfig.imageDetail.high':
    'Alta (risoluzione completa)',
  'settings.option.model.generationConfig.imageDetail.auto': 'Automatico',
  'settings.label.model.generationConfig.splitToolMedia':
    'Supporto dei risultati dello strumento Dividi',
  'settings.description.model.generationConfig.splitToolMedia':
    'Se impostato su true, i contenuti multimediali (immagini/audio/video/file) restituiti dalle chiamate agli strumenti, inclusi gli strumenti read_file e MCP integrati, vengono spostati in un messaggio utente successivo. Nei completamenti chat questo lo mantiene fuori dal messaggio `role: "tool"`, dove le specifiche consentono solo testo, quindi i server rigorosamente compatibili con OpenAI (ad esempio, doubao / new-api / LM Studio) non rilasciano o rifiutano più i media che il modello dovrebbe vedere (QwenLM/qwen-code#4876, #3616). Sul cavo delle risposte OpenAI sposta il supporto fuori da `function_call_output.output`, in cui le immagini in linea sono valide per le specifiche ma non tutti i proxy compatibili accettano. Il valore predefinito true è sicuro per i provider permissivi; impostare false solo per ripristinare il comportamento legacy di incorporamento nello strumento di output.',
  'settings.label.model.generationConfig.toolResultContentFormat':
    'Formato del contenuto dei risultati dello strumento',
  'settings.description.model.generationConfig.toolResultContentFormat':
    'Controlla il modo in cui i risultati dello strumento di solo testo vengono serializzati nelle richieste compatibili con OpenAI. Utilizza "parti" per la forma predefinita dell\'array della parte di contenuto. Utilizzare "stringa" solo per runtime legacy compatibili con OpenAI i cui modelli di strumenti ignorano le parti di contenuto di testo (ad esempio modelli GLM-5.1 vLLM/SGLang precedenti; QwenLM/qwen-code#3361). Il supporto restituito dallo strumento viene ancora gestito da splitToolMedia.',
  'settings.option.model.generationConfig.toolResultContentFormat.parts':
    'Parti di contenuto (impostazione predefinita)',
  'settings.option.model.generationConfig.toolResultContentFormat.string':
    'Corda',
  'settings.label.model.generationConfig.schemaCompliance':
    'Conformità allo schema degli strumenti',
  'settings.description.model.generationConfig.schemaCompliance':
    'La modalità di conformità per gli schemi di strumenti inviati al modello. Utilizzare "openapi_30" per una compatibilità rigorosa con OpenAPI 3.0 (ad esempio, per Gemini).',
  'settings.option.model.generationConfig.schemaCompliance.auto':
    'Automatico (predefinito)',
  'settings.option.model.generationConfig.schemaCompliance.openapi_30':
    'OpenAPI 3.0 rigoroso',
  'settings.label.model.generationConfig.contextWindowSize':
    'Dimensioni della finestra di contesto',
  'settings.description.model.generationConfig.contextWindowSize':
    'Sostituisce la dimensione della finestra di contesto predefinita per il modello selezionato. Utilizzare questa impostazione quando il limite di contesto effettivo di un provider è diverso da quello predefinito di Qwen Code. Questo valore definisce la capacità massima presunta del contesto del modello, non un limite di token per richiesta.',
  'settings.label.modelPricing': 'Prezzi del modello',
  'settings.description.modelPricing':
    'Prezzi facoltativi per modello per la stima dei costi nel modello /stats. Esempio: {"qwen3-coder": {"inputPerMillionTokens": 0,30, "outputPerMillionTokens": 1,20}}',
  'settings.category.Context': 'Contesto',
  'settings.label.context': 'Contesto',
  'settings.description.context':
    'Impostazioni per la gestione del contesto fornito al modello.',
  'settings.label.context.fileName': 'Nome del file di contesto',
  'settings.description.context.fileName':
    'Il nome del file o dei file di contesto.',
  'settings.label.context.importFormat':
    'Formato di importazione della memoria',
  'settings.description.context.importFormat':
    "Il formato da utilizzare durante l'importazione della memoria.",
  'settings.option.context.importFormat.tree': 'Albero',
  'settings.option.context.importFormat.flat': 'Piatto',
  'settings.label.context.includeDirectories': 'Includi directory',
  'settings.description.context.includeDirectories':
    "Directory aggiuntive da includere nel contesto dell'area di lavoro. Le directory mancanti verranno ignorate con un avviso.",
  'settings.label.context.loadFromIncludeDirectories':
    'Carica memoria dalle directory di inclusione',
  'settings.description.context.loadFromIncludeDirectories':
    'Se caricare file di memoria dalle directory di inclusione.',
  'settings.label.context.clearContextOnIdle':
    'Cancella contesto in modalità inattiva',
  'settings.description.context.clearContextOnIdle':
    'Impostazioni per cancellare il contesto dei risultati degli strumenti obsoleti o sovradimensionati. Utilizzare -1 per disabilitare una soglia.',
  'settings.label.context.clearContextOnIdle.toolResultsThresholdMinutes':
    'Risultati strumento Soglia inattività (minuti)',
  'settings.description.context.clearContextOnIdle.toolResultsThresholdMinutes':
    'Minuti di inattività prima di cancellare il contenuto dei risultati del vecchio strumento. Usa -1 per disabilitare.',
  'settings.label.context.clearContextOnIdle.toolResultsNumToKeep':
    'Numero dei risultati dello strumento da conservare',
  'settings.description.context.clearContextOnIdle.toolResultsNumToKeep':
    'Numero intero dei risultati dello strumento compattabile più recenti da conservare durante la cancellazione. I valori inferiori a 1 vengono fissati a 1.',
  'settings.label.context.clearContextOnIdle.toolResultsTotalCharsThreshold':
    'Soglia caratteri totali risultati strumento',
  'settings.description.context.clearContextOnIdle.toolResultsTotalCharsThreshold':
    'Caratteri totali di output dei risultati dello strumento compattabili consentiti nella cronologia prima di cancellare i risultati più vecchi. Se superati, i risultati più vecchi vengono cancellati fino alla metà di questa soglia (massimo sforzo) per preservare la cache dei prompt del provider nei turni successivi. Usa -1 per disabilitare. Si tratta di una soglia flessibile: i risultati recenti protetti dello strumento potrebbero mantenere il totale al di sopra di tale soglia.',
  'settings.label.context.fileFiltering': 'Filtraggio dei file',
  'settings.description.context.fileFiltering':
    'Impostazioni per il filtraggio dei file git-aware.',
  'settings.label.context.fileFiltering.respectGitIgnore':
    'Rispetta .gitignore',
  'settings.description.context.fileFiltering.respectGitIgnore':
    'Rispetta i file .gitignore durante la ricerca',
  'settings.label.context.fileFiltering.respectQwenIgnore':
    'Rispetta .qwenignore',
  'settings.description.context.fileFiltering.respectQwenIgnore':
    'Rispetta .qwenignore e i file da ignorare personalizzati configurati durante la ricerca',
  'settings.label.context.fileFiltering.customIgnoreFiles':
    'Ignora file personalizzati',
  'settings.description.context.fileFiltering.customIgnoreFiles':
    'Ignora i file relativi alla radice del progetto da utilizzare al posto dei valori predefiniti (`.agentignore`, `.aiignore`) quando il rispettoQwenIgnore è abilitato. .qwenignore è sempre incluso quando rispettoQwenIgnore è abilitato.',
  'settings.label.context.fileFiltering.enableRecursiveFileSearch':
    'Abilita la ricerca file ricorsiva',
  'settings.description.context.fileFiltering.enableRecursiveFileSearch':
    'Abilita la funzionalità di ricerca file ricorsiva',
  'settings.label.context.fileFiltering.enableFuzzySearch':
    'Abilita la ricerca fuzzy',
  'settings.description.context.fileFiltering.enableFuzzySearch':
    'Abilita la ricerca fuzzy durante la ricerca di file.',
  'settings.label.context.autoCompactThreshold':
    'Soglia di compattazione automatica',
  'settings.description.context.autoCompactThreshold':
    'Frazione target della finestra di contesto in cui si attiva la compattazione automatica (maggiore di 0, fino a 1). Funge da tettoia sul grilletto: su finestre di grandi dimensioni questo è il grilletto effettivo (~85%); su finestre più piccole la compattazione potrebbe attivarsi prima per lasciare spazio al riepilogo. Il valore predefinito è 0,85 (85%).',
  'settings.category.Memory': 'Memoria',
  'settings.label.memory': 'Memoria',
  'settings.description.memory':
    'Impostazioni per la memoria automatica gestita.',
  'settings.label.memory.mem0': 'Mem0',
  'settings.description.memory.mem0':
    'Connessione Mem0 in bundle. Configurare nelle impostazioni utente o di sistema.',
  'settings.label.memory.enableManagedAutoMemory':
    'Abilita memoria automatica gestita',
  'settings.description.memory.enableManagedAutoMemory':
    "Abilita l'estrazione in background dei ricordi dalle conversazioni.",
  'settings.label.memory.enableManagedAutoDream': 'Abilita Auto-Dream gestito',
  'settings.description.memory.enableManagedAutoDream':
    'Abilita il consolidamento automatico (sogno) dei ricordi raccolti.',
  'settings.label.memory.enableAutoSkill': 'Abilita abilità automatica',
  'settings.description.memory.enableAutoSkill':
    'Abilita la revisione in background per competenze di progetto riutilizzabili dopo sessioni impegnative con strumenti.',
  'settings.label.memory.autoSkillConfirm':
    'Conferma le competenze automatiche prima di salvare',
  'settings.description.memory.autoSkillConfirm':
    'Chiedi conferma prima che le abilità generate automaticamente vengano aggiunte alla libreria delle abilità. Quando sono disattivate, le abilità automatiche vengono salvate immediatamente.',
  'settings.label.memory.agentTimeoutMinutes':
    "Timeout dell'agente di memoria (minuti)",
  'settings.description.memory.agentTimeoutMinutes':
    "Durata massima in minuti per agenti di memoria in background (estrazione, sogno, ricordo, revisione delle competenze, migrazione dei metadati di memoria). L'annullamento dell'impostazione utilizza l'impostazione predefinita integrata di ciascun agente (2–5 minuti); 0 disabilita il limite di tempo. Utile per modelli locali lenti che richiedono tempi più lunghi rispetto a quelli predefiniti. Solo ambiti Utente/Sistema/SystemDefaults; I valori dell'area di lavoro vengono ignorati con un avviso.",
  'settings.label.memory.agentMaxTurns':
    "Numero massimo di giri dell'agente di memoria",
  'settings.description.memory.agentMaxTurns':
    "Max si rivolge agli agenti della memoria di fondo (estrazione, sogno, ricordo, ripasso delle abilità). L'annullamento dell'impostazione utilizza l'impostazione predefinita integrata di ciascun agente (5–8); 0 disabilita il limite di turno. Solo ambiti Utente/Sistema/SystemDefaults; I valori dell'area di lavoro vengono ignorati con un avviso.",
  'settings.label.memory.enableTeamMemory': 'Abilita memoria squadra',
  'settings.description.memory.enableTeamMemory':
    'Abilita un livello di memoria del progetto condiviso con i collaboratori tramite la directory `.qwen/team-memory/` con tracciamento git. Disattivato per impostazione predefinita; le scritture vengono scansionate in modo segreto e rivedibili nel git diff.',
  'settings.label.memory.enableTeamMemorySync':
    'Abilita la sincronizzazione Git della memoria del team',
  'settings.description.memory.enableTeamMemorySync':
    "Quando la memoria del team è abilitata, esegui automaticamente il commit, l'avanzamento rapido e il push della directory `.qwen/team-memory/` all'avvio della sessione in modo che i collaboratori rimangano sincronizzati. Disattivato per impostazione predefinita; richiede un git configurato a monte.",
  'settings.label.memory.enableStructuredRecall':
    'Abilita il richiamo della memoria strutturata',
  'settings.description.memory.enableStructuredRecall':
    "Passa al richiamo della memoria dall'elenco semplice MEMORY.md al protocollo strutturato: albero di memoria gerarchico, sottoalbero focalizzato e strumento search_memory. Disattivato per impostazione predefinita: mentre è disattivato, la migrazione dei metadati che renderebbe il corpus strutturato non viene mai pianificata, quindi il protocollo non comporta chiamate al modello in background. Sostituisci con QWEN_CODE_MEMORY_STRUCTURED_RECALL=0|1.",
  'settings.label.slashCommands': 'Comandi barra',
  'settings.description.slashCommands':
    'Configurazione per i comandi barra esposti dalla CLI. Utile per bloccare la superficie di comando nelle distribuzioni multi-tenant o aziendali.',
  'settings.label.slashCommands.disabled': 'Comandi barra disabilitati',
  'settings.description.slashCommands.disabled':
    'Barra i nomi dei comandi da nascondere e rifiutare di eseguire. Confrontato senza distinzione tra maiuscole e minuscole con il nome del comando finale (per i comandi di estensione questa è la forma disambiguata, ad esempio "myext.deploy"), tranne per il fatto che un comando di abilità è delimitato da entrambe le ortografie — il suo nome registrato (rust:pdf) o il nome dei suoi autori SKILL.md (pdf) — quindi una voce scritta prima che esistesse quel prefisso lo blocca ancora. Uniti come un\'unione tra gli ambiti delle impostazioni, in modo che le impostazioni dell\'area di lavoro possano aggiungere ma non rimuovere le voci definite nelle impostazioni di sistema/utente.',
  'settings.label.skills': 'Competenze',
  'settings.description.skills':
    'Configurazione per le competenze (funzionalità basate su SKILL.md) esposte al modello.',
  'settings.label.skills.listing': 'Modalità elenco abilità',
  'settings.description.skills.listing':
    "Livello per l'elenco <available_skills> di inizio sessione. 'full' (predefinito) include nomi e descrizioni delle abilità. 'names' elenca solo i nomi per ridurre l'utilizzo del contesto; il modello può richiedere descrizioni tramite il parametro `query` dello strumento Abilità (seleziona:<nome> o parole chiave). I delta guidati dagli eventi (competenze abilitate a metà sessione o attivate dall'accesso ai file) riportano sempre descrizioni complete in entrambe le modalità.",
  'settings.option.skills.listing.names':
    'Solo nomi (descrizioni su richiesta)',
  'settings.option.skills.listing.full': 'Completo (nome + descrizione)',
  'settings.label.skills.disabledLevels': 'Livelli di abilità per disabili',
  'settings.description.skills.disabledLevels':
    'Livelli di scoperta delle abilità da saltare completamente. I livelli supportati sono progetto, utente, estensione e bundle. UNION unito tra gli ambiti delle impostazioni.',
  'settings.label.skills.disabled': 'Competenze per disabili',
  'settings.description.skills.disabled':
    "Nomi di abilità da nascondere. Corrispondenza senza distinzione tra maiuscole e minuscole rispetto al nome dell'abilità. Le abilità nascoste non vengono visualizzate in <available_skills> o come comandi /<nome> barra. Un'estensione skill corrisponde al suo nome registrato (rust:pdf) o al nome dei suoi autori SKILL.md (pdf), quindi una voce scritta prima che esistesse quel prefisso la blocca comunque. UNION-unito tra systemDefaults/utente/area di lavoro/ambito di sistema: l'area di lavoro non può rimuovere le voci definite negli ambiti superiori.",
  'settings.label.skills.defaultDisabled':
    'Competenze disabilitate predefinite',
  'settings.description.skills.defaultDisabled':
    'Nomi delle competenze disabilitati per impostazione predefinita a meno che non siano abilitati esplicitamente tramite skills.enabled. Corrispondenza senza distinzione tra maiuscole e minuscole e fusione UNION tra gli ambiti delle impostazioni. Una competenza di estensione è disabilitata sotto il suo nome registrato (rust:pdf) o sotto il nome dei suoi autori SKILL.md (pdf). skills.disabled vince sempre; skills.enabled cancella una voce qui solo quando i due elenchi scrivono il nome nello stesso modo.',
  'settings.label.skills.enabled': 'Competenze abilitate',
  'settings.description.skills.enabled':
    "Opt-in esplicite, abbinate al nome della competenza come registrato: una competenza di estensione è ruggine:pdf lì. Una voce scritta come nome registrato sovrascrive una voce corrispondente skills.defaultDisabled e, per una competenza di estensione, sia il valore predefinito dichiarato dall'estensione proprietaria sia l'abilitazione memorizzata per questa area di lavoro. Una semplice voce in formato PDF non corrisponde mai a una sovvenzione; annulla solo una voce skills.defaultDisabled con la stessa ortografia e, una volta annullata, decide l'abilitazione memorizzata per questa area di lavoro, altrimenti dichiara l'impostazione predefinita l'estensione proprietaria. Corrispondenza senza distinzione tra maiuscole e minuscole e fusione UNION tra gli ambiti delle impostazioni. Non è possibile sovrascrivere skills.disabled o riattivare le abilità da un livello skills.disabledLevels escluso.",
  'settings.label.skills.directories': 'Directory di competenze',
  'settings.description.skills.directories':
    'Directory aggiuntive per la scansione delle competenze (file SKILL.md). Le voci devono essere percorsi assoluti o con prefisso ~; i percorsi relativi si risolvono rispetto alla directory di lavoro. Ogni directory viene scansionata ad un livello profondo per individuare le sottodirectory contenenti un file SKILL.md. Le competenze di queste directory vengono caricate a livello utente, dopo le directory delle competenze utente predefinite; una competenza personalizzata con lo stesso nome di una nelle directory utente predefinite non la sovrascriverà. Puntalo solo verso posizioni attendibili, poiché le abilità possono definire hook e comandi.',
  'settings.category.Tools': 'Strumenti',
  'settings.label.permissions': 'Permessi',
  'settings.description.permissions':
    "Regole di autorizzazione che controllano l'utilizzo dello strumento. Le regole vengono valutate in ordine di priorità: nega > chiedi > consenti.",
  'settings.label.permissions.allow': 'Consenti regole',
  'settings.description.permissions.allow':
    'Strumenti o comandi approvati automaticamente senza conferma. Esempi: "ShellTool", "Bash(git *)", "ReadFileTool".',
  'settings.label.permissions.ask': 'Chiedi regole',
  'settings.description.permissions.ask':
    "Strumenti o comandi che richiedono sempre la conferma dell'utente. Ha la precedenza sulle regole di autorizzazione.",
  'settings.label.permissions.deny': 'Negare le regole',
  'settings.description.permissions.deny':
    'Strumenti o comandi sempre bloccati. Regola con la priorità più alta. Esempi: "ShellTool", "Bash(rm -rf *)".',
  'settings.label.permissions.autoMode': 'Modalità automatica',
  'settings.description.permissions.autoMode':
    'Impostazioni utilizzate dal classificatore della modalità di approvazione AUTO.',
  'settings.label.permissions.autoMode.classifier':
    'Classificatore in modalità automatica',
  'settings.description.permissions.autoMode.classifier':
    'Controlli di runtime per il classificatore della modalità di approvazione AUTO.',
  'settings.label.permissions.autoMode.classifier.timeouts':
    'Timeout del classificatore della modalità automatica',
  'settings.description.permissions.autoMode.classifier.timeouts':
    'Timeout per le due fasi del classificatore AUTO, in millisecondi.',
  'settings.label.permissions.autoMode.classifier.timeouts.stage1Ms':
    'Timeout fase 1 modalità automatica',
  'settings.description.permissions.autoMode.classifier.timeouts.stage1Ms':
    'Timeout in millisecondi per il classificatore AUTO veloce stage-1.',
  'settings.label.permissions.autoMode.classifier.timeouts.stage2Ms':
    'Timeout fase 2 modalità automatica',
  'settings.description.permissions.autoMode.classifier.timeouts.stage2Ms':
    'Timeout in millisecondi per la revisione del classificatore AUTO della fase 2.',
  'settings.label.permissions.autoMode.classifier.thinking':
    'Pensiero del classificatore in modalità automatica',
  'settings.description.permissions.autoMode.classifier.thinking':
    'Controlli di pensiero a livello di provider/API per il classificatore AUTO.',
  'settings.label.permissions.autoMode.classifier.thinking.stage2Enabled':
    'Modalità automatica Fase 2 Pensiero',
  'settings.description.permissions.autoMode.classifier.thinking.stage2Enabled':
    'Se la fase 2 può utilizzare il pensiero a livello di provider/API. La fase 1 continua a pensare sempre come disabile.',
  'settings.label.permissions.autoMode.hints':
    'Suggerimenti per il classificatore',
  'settings.description.permissions.autoMode.hints':
    'Suggerimenti in linguaggio naturale inseriti nel prompt del sistema di classificazione.',
  'settings.label.permissions.autoMode.hints.allow':
    'Modalità automatica Consenti suggerimenti',
  'settings.description.permissions.autoMode.hints.allow':
    'Le descrizioni delle azioni in linguaggio naturale dovrebbero essere consentite dalla modalità AUTO.',
  'settings.label.permissions.autoMode.hints.softDeny':
    'Suggerimenti per la negazione graduale della modalità automatica',
  'settings.description.permissions.autoMode.hints.softDeny':
    "Le descrizioni in linguaggio naturale delle azioni distruttive/irreversibili in modalità AUTO dovrebbero bloccarsi a meno che l'utente non autorizzi esplicitamente l'azione e l'ambito esatti.",
  'settings.label.permissions.autoMode.hints.hardDeny':
    'Suggerimenti per la negazione definitiva della modalità automatica',
  'settings.description.permissions.autoMode.hints.hardDeny':
    "Descrizioni in linguaggio naturale delle azioni relative ai limiti di sicurezza che il classificatore AUTO deve bloccare anche quando un suggerimento di autorizzazione autoMode o una richiesta recente dell'utente normalmente le autorizzerebbero. Non sovrascrive permessi.allow; utilizzare permessi.deny per regole di autorizzazione rigide deterministiche.",
  'settings.label.permissions.autoMode.hints.deny':
    'Suggerimenti per la negazione della modalità automatica (legacy)',
  'settings.description.permissions.autoMode.hints.deny':
    'Alias ​​deprecato per `softDeny`. Le voci qui vengono unite nella sezione utente SOFT BLOCK in modo che le impostazioni esistenti continuino a funzionare; le nuove configurazioni dovrebbero invece utilizzare `softDeny` o `hardDeny`.',
  'settings.label.permissions.autoMode.environment':
    'Ambiente in modalità automatica',
  'settings.description.permissions.autoMode.environment':
    'Linee di ambiente/contesto inserite nel prompt del sistema di classificazione.',
  'settings.label.permissions.autoMode.classifyAllShell':
    'Classificare tutti i comandi della shell',
  'settings.description.permissions.autoMode.classifyAllShell':
    'Instrada TUTTI i comandi della shell attraverso il classificatore in modalità automatica, inclusi i comandi di sola lettura che altrimenti verrebbero approvati automaticamente. Fornisce una difesa approfondita per gli ambienti di produzione.',
  'settings.label.permissions.autoMode.mcp':
    'Strumenti modalità automatica MCP',
  'settings.description.permissions.autoMode.mcp':
    'Controlli di classificazione AUTO per strumenti MCP di terze parti.',
  'settings.label.permissions.autoMode.mcp.forwardArguments':
    'Inoltra argomenti MCP al classificatore',
  'settings.description.permissions.autoMode.mcp.forwardArguments':
    "Inoltra gli argomenti dello strumento MCP (limitati e troncati) al classificatore AUTO in modo che possa giudicare cosa l'agente sta per inviare al server. Se false, il classificatore vede solo il nome dello strumento, che di solito risulta in un blocco conservativo.",
  'settings.label.tools': 'Strumenti',
  'settings.description.tools':
    'Impostazioni per strumenti integrati e personalizzati.',
  'settings.label.tools.executionSandbox':
    'Sandbox di esecuzione degli strumenti',
  'settings.description.tools.executionSandbox':
    "Confinamento dell'esecuzione dello strumento Linux. Solo ambiti operatore; le impostazioni dell'area di lavoro non possono sovrascriverlo. Il traffico di modello/autenticazione/sessione rimane sull'host.",
  'settings.label.tools.mode': 'Modalità strumento',
  'settings.description.tools.mode':
    'Chiama direttamente gli strumenti, esegui ciascun exec in una nuova sandbox JavaScript o mantieni i collegamenti JavaScript tra le chiamate exec nella sessione principale. Le modalità provvisoria e semplice utilizzano strumenti diretti.',
  'settings.option.tools.mode.direct': 'Diretto',
  'settings.option.tools.mode.code_mode': 'Modalità codice',
  'settings.option.tools.mode.repl': 'REPL persistente',
  'settings.label.tools.freeform':
    'Input strumento forma libera (sperimentale)',
  'settings.description.tools.freeform':
    "Utilizza l'input di testo non elaborato per exec in modalità code_mode o repl sui modelli OpenAI Responses. Abilita solo per gli endpoint che supportano gli strumenti personalizzati di risposta.",
  'settings.label.tools.sandbox': 'Sabbiera',
  'settings.description.tools.sandbox':
    'Ambiente di esecuzione sandbox (può essere un valore booleano o una stringa di percorso).',
  'settings.label.tools.sandboxImage': 'Immagine della sandbox',
  'settings.description.tools.sandboxImage':
    "URI dell'immagine sandbox utilizzato da Docker/Podman quando --sandbox-image e QWEN_SANDBOX_IMAGE non sono impostati.",
  'settings.label.tools.webSearch': 'Ricerca sul Web',
  'settings.description.tools.webSearch':
    "Impostazioni per lo strumento WebSearch integrato (backend API DashScope Responses). Attivo per impostazione predefinita all'avvio per la chiave API standard/token plan di Alibaba ModelStudio e le voci compatibili con OpenAI sugli host DashScope Responses riconosciuti con una chiave diretta; impostare Enabled=false per disattivarlo. Quali provider possono attivare lo strumento viene deciso all'avvio; una volta attivo, il backend di ricerca segue il modello attualmente selezionato nella ricerca successiva. Completamente configurabile in ambiente per ambienti senza settings.json: ENABLE_WEB_SEARCH, WEB_SEARCH_MODEL, WEB_SEARCH_BASE_URL, WEB_SEARCH_API_KEY (ricade in DASHSCOPE_API_KEY), WEB_SEARCH_EXTRACTOR, WEB_SEARCH_TIMEOUT_MS, WEB_SEARCH_MAX_PER_SESSION, WEB_SEARCH_ALLOWED_HOSTS. Nota: baseUrl e la chiave API sono solo env (WEB_SEARCH_BASE_URL / WEB_SEARCH_API_KEY) e non possono essere impostati in settings.json.",
  'settings.label.tools.webSearch.enabled': 'Abilita Ricerca Web',
  'settings.description.tools.webSearch.enabled':
    "Imposta false per disabilitare lo strumento web_search integrato. L'attivazione dell'avvio automatico richiede di lasciare abilitato, modello e backend solo ambiente non impostato. L'impostazione true consente la derivazione automatica solo quando anche il backend env-only non è impostato; altrimenti è necessario un modello. Sostituzione busta: ENABLE_WEB_SEARCH.",
  'settings.label.tools.webSearch.model': 'Cerca modello',
  'settings.description.tools.webSearch.model':
    'Selettore del modello per il percorso di ricerca esplicito ("modelId" o "authType:modelId"). Con WEB_SEARCH_BASE_URL è l\'ID del modello semplice per quell\'endpoint; in caso contrario deve corrispondere a una voce modelProviders compatibile con DashScope con una envKey. Il percorso automatico utilizza qwen3.8-flash. Sostituzione busta: WEB_SEARCH_MODEL.',
  'settings.label.tools.webSearch.webExtractor': 'Apri le pagine dei risultati',
  'settings.description.tools.webSearch.webExtractor':
    "Lascia che l'agente di ricerca apra e legga le pagine dei risultati (DashScope web_extractor) per risposte più fondate. Fatturato separatamente da DashScope. Sostituzione busta: WEB_SEARCH_EXTRACTOR.",
  'settings.label.tools.webSearch.timeoutMs': 'Timeout ricerca (ms)',
  'settings.description.tools.webSearch.timeoutMs':
    "Budget di tempo totale per una chiamata web_search, in millisecondi (predefinito 120000, massimo 600000; gli altri valori tornano al valore predefinito). L'agente di ricerca esegue diverse query e può aprire pagine di risultati; una ricerca che supera il budget restituisce tutto ciò che è arrivato come risultato parziale una volta completata almeno una chiamata di ricerca: se il budget scade prima del termine della prima chiamata di ricerca, lo strumento segnala invece un errore di timeout, perché la narrazione senza ricerca eseguita non è una prova verificabile. Un limite di esecuzione per strumento (QWEN_CODE_TOOL_EXECUTION_TIMEOUT_MS) al di sotto di questo budget si attiva per primo e scarta il risultato parziale; mantienilo al di sopra del timeoutMs. Sostituzione busta: WEB_SEARCH_TIMEOUT_MS.",
  'settings.label.tools.webSearch.maxPerSession':
    'Numero massimo di ricerche per sessione',
  'settings.description.tools.webSearch.maxPerSession':
    'Numero massimo di chiamate web_search in una sessione (predefinito 200, massimo 10000; gli altri valori tornano al valore predefinito). Il conteggio è condiviso con i subagenti e si azzera quando la sessione cambia (/clear, /resume, diramazione). Una volta raggiunto, vengono saltate le ulteriori ricerche e viene detto al modello di continuare con ciò che ha raccolto. Sostituzione busta: WEB_SEARCH_MAX_PER_SESSION.',
  'settings.label.tools.webSearch.allowedHosts': 'Host di ricerca aggiuntivi',
  'settings.description.tools.webSearch.allowedHosts':
    "Suffissi host aggiuntivi attendibili per un backend di ricerca configurato esplicitamente, per gateway che servono l'API DashScope Responses nel proprio dominio (host esatto o qualsiasi sottodominio di un suffisso elencato). Vuoto per impostazione predefinita, quindi il comportamento rimane invariato a meno che non venga impostato. La derivazione automatica non utilizza mai questo elenco, quindi un host personalizzato viene utilizzato solo quando WEB_SEARCH_BASE_URL o una voce modelProviders lo nomina. L'host configurato riceve la chiave API. Sostituzione busta: WEB_SEARCH_ALLOWED_HOSTS (separati da virgole).",
  'settings.label.tools.toolSearch': 'Ricerca degli strumenti',
  'settings.description.tools.toolSearch':
    'Impostazioni per il rilevamento e il richiamo degli strumenti differiti.',
  'settings.label.tools.toolSearch.enabled': 'Abilita Ricerca Strumenti',
  'settings.description.tools.toolSearch.enabled':
    "Quando abilitati, gli strumenti rinviati vengono esaminati tramite ToolSearch e richiamati tramite il bridge stabile ToolCall. La revisione e l'invocazione del bridge mantengono stabile l'elenco degli strumenti: il bridge non dichiara mai nuovamente ciò che rivela, riducendo le dimensioni del prompt senza toccare il prefisso della cache del prompt. L'elenco delle dichiarazioni, tuttavia, non è immutabile: una sessione continua a dichiararsi nuovamente al ripristino, ogni volta che un aggiornamento del set di strumenti (rilevamento di MCP, la prima voce in modalità piano in una sessione, una modifica della definizione del subagente) trova una chiamata diretta a uno strumento differito ancora nascosto nella cronologia live, quando una modifica della definizione del subagente riscrive la descrizione dello strumento dell'agente e quando un server MCP si registra a metà sessione con AlwaysLoadTools: vero.",
  'settings.label.tools.toolSearch.threshold':
    'Soglia di precarico utensile differito (%)',
  'settings.description.tools.toolSearch.threshold':
    'Percentuale della finestra di contesto utilizzata come budget di avvio della sessione per precaricare gli strumenti differiti ordinari (integrati in bundle e MCP simili). Il valore predefinito è 0, che non esegue alcun precarico basato sulla soglia; gli strumenti ordinari differiti normalmente rimangono dietro il bridge stabile ToolSearch + ToolCall, al costo di un viaggio di andata e ritorno tool_search prima del primo utilizzo. Innalzarlo a N in modo che, quando ogni schema differito idoneo rientra nel N% della finestra di contesto, tutti vengano dichiarati in anticipo per le chiamate dirette senza bridge andata e ritorno; altrimenti rimangono dietro il bridge mentre entrambi gli strumenti bridge sono registrati. Gli strumenti retrocessi da tools.eager sono esclusi da questo precarico e rimangono raggiungibili su richiesta attraverso quel bridge mentre è registrato; quando uno degli strumenti bridge non è registrato (tools.toolSearch.enabled false li nega entrambi; una regola di negazione tool_search o tool_call ne rimuove uno) gli strumenti retrocessi che rimangono nascosti non vengono offerti al modello e non possono essere raggiunti tramite il bridge per quella sessione e viene registrato un avviso; queste regole di ponte e di avviso si applicano alla modalità utensile diretto. In modalità codice, exec elenca le firme desiderose e ALL_TOOLS fornisce firme con ambito e schemi di parametri per gli strumenti differiti. La modalità codice salta il precarico differito e i promemoria di avvio. In modalità diretta rimangono registrati, quindi una chiamata diretta con il proprio nome viene comunque valutata e approvata normalmente. Percorsi separati possono ancora dichiarare strumenti differiti su 0: tools.visible; la scansione della compatibilità della cronologia in tempo reale a ogni aggiornamento del set di strumenti (incluso curriculum, rilevamento MCP, prima voce in modalità piano e modifiche alla definizione del subagente); il desideroso fallback del ponte incompleto. La registrazione tardiva del daemon ACP lascia gli strumenti della sottosessione rinviati.',
  'settings.label.tools.listDirectory': 'Elenco Directory',
  'settings.description.tools.listDirectory':
    "Impostazioni per lo strumento integrato list_directory. Attivazione: lo strumento è disabilitato per impostazione predefinita perché glob copre l'elenco delle directory nella maggior parte dei casi.",
  'settings.label.tools.listDirectory.enabled': 'Abilita ListDirectory',
  'settings.description.tools.listDirectory.enabled':
    'Abilita lo strumento integrato list_directory. Disabilitato per impostazione predefinita; viene inoltre riattivato automaticamente quando esplicitamente elencato nella lista consentita di coreTools (--core-tools / tools.core).',
  'settings.label.tools.todoWrite': 'Tutto da scrivere',
  'settings.description.tools.todoWrite':
    'Impostazioni per lo strumento todo_write integrato. Attivazione: lo strumento è disabilitato per impostazione predefinita.',
  'settings.label.tools.todoWrite.enabled': 'Abilita Todo Write',
  'settings.description.tools.todoWrite.enabled':
    'Abilita lo strumento todo_write integrato e la relativa guida del prompt di sistema.',
  'settings.label.tools.shell': 'Conchiglia',
  'settings.description.tools.shell':
    "Impostazioni per l'esecuzione della shell.",
  'settings.label.tools.shell.enableInteractiveShell':
    'Shell interattiva (PTY)',
  'settings.description.tools.shell.enableInteractiveShell':
    "Utilizza node-pty per un'esperienza di shell interattiva. Le richieste esplicite one-shot vengono impostate per impostazione predefinita su child_process quando questa impostazione non è impostata; le modalità interattive e guidate dall'input sono predefinite su PTY.",
  'settings.label.tools.shell.pager': 'Cercapersone',
  'settings.description.tools.shell.pager':
    "Il comando pager da utilizzare per l'output della shell. Il valore predefinito è `cat` su piattaforme non Windows e non impostato su Windows. Impostato su una stringa vuota per disabilitare le variabili di ambiente del cercapersone.",
  'settings.label.tools.shell.showColor': 'Mostra colore',
  'settings.description.tools.shell.showColor':
    "Mostra il colore nell'output della shell.",
  'settings.label.tools.shell.defaultTimeoutMs':
    'Timeout comando predefinito (ms)',
  'settings.description.tools.shell.defaultTimeoutMs':
    "Timeout predefinito, in millisecondi, per i comandi della shell in primo piano avviati dall'agente. Un timeout per chiamata sullo strumento shell prevale su questo. Se non impostati, i comandi in primo piano scadono dopo 120.000 ms (2 minuti). Impostare su 0 per disabilitare il timeout.",
  'settings.label.tools.shell.heartbeatIntervalMs':
    'Intervallo di battito cardiaco del comando silenzioso (ms)',
  'settings.description.tools.shell.heartbeatIntervalMs':
    'Intervallo, in millisecondi, tra gli heartbeat di attività emessi mentre un comando della shell in primo piano non produce output. Gli heartbeat vengono inoltrati ai client ACP e ai consumer stream-json in modo che possano distinguere un comando silenzioso da una sessione inattiva. Quando non sono impostati, gli heartbeat si attivano ogni 10.000 ms (10 secondi). Impostato su 0 per disabilitare gli heartbeat.',
  'settings.label.tools.core': 'Strumenti principali (deprecato)',
  'settings.description.tools.core':
    'Deprecato. permessi.allow non può riprodurre questa restrizione di registrazione perché approva automaticamente solo le chiamate. Utilizza tools.eager per rinviare gli strumenti desiderosi di default non elencati o permessi.deny per rimuovere gli strumenti. Un elenco vuoto viene considerato non impostato e non disabilita nulla.',
  'settings.label.tools.allowed': 'Strumenti consentiti (deprecati)',
  'settings.description.tools.allowed':
    'Deprecato. Utilizza invece permessi.allow.',
  'settings.label.tools.exclude': 'Escludi strumenti (deprecato)',
  'settings.description.tools.exclude':
    'Deprecato. Utilizzare invece permessi.deny.',
  'settings.label.tools.disabled': 'Strumenti disabilitati',
  'settings.description.tools.disabled':
    'Nomi degli strumenti nascosti dal registro. Differisce da permessi.deny: gli strumenti disabilitati non sono registrati affatto, quindi non appaiono mai in /tools e non possono essere scoperti dal modello. Gestito dal percorso di mutazione del daemon POST /workspace/tools/:name/enable.',
  'settings.label.tools.visible': 'Strumenti differiti visibili',
  'settings.description.tools.visible':
    "Nomi degli strumenti differiti resi visibili all'avvio senza richiedere il bridge ToolSearch + ToolCall. Gli strumenti elencati vengono visualizzati insieme agli strumenti principali nella sessione iniziale.",
  'settings.label.tools.eager': 'Schemi di strumenti desiderosi',
  'settings.description.tools.eager':
    "Elenco consentito di nomi di strumenti integrati desiderosi per impostazione predefinita i cui schemi rimangono idonei per la richiesta del modello iniziale. Gli strumenti non elencati e non esenti vengono rinviati ma rimangono registrati, elencati in /tools e raggiungibili tramite il bridge tool_search + tool_call. Gli strumenti già rinviati per impostazione predefinita rimangono su richiesta anche quando elencati; utilizzare tools.visible per visualizzarne uno all'avvio. tool_search, tool_call, Structured_Output, strumenti del ciclo di vita in modalità pianificazione, task_stop, strumenti MCP e strumenti computer_use__* non sono interessati. Un elenco esplicitamente vuoto ([]) rinvia ogni strumento di default non esente; omettere l'impostazione per nessuna restrizione. Si accoppia con il bridge ToolSearch + ToolCall: quando una delle due metà non è registrata - tools.toolSearch.enabled false (che nega entrambi), una regola di negazione tool_search o tool_call o una voce tools.disabled - la lista consentita trattiene ancora gli schemi, ma nulla può caricarli nuovamente, quindi gli strumenti retrocessi che rimangono nascosti non vengono offerti al modello e non possono essere raggiunti attraverso il bridge per quella sessione e viene registrato un avviso; queste regole di ponte e di avviso si applicano alla modalità utensile diretto. In modalità codice, exec elenca le firme desiderose e ALL_TOOLS fornisce firme con ambito e schemi di parametri per gli strumenti differiti. La modalità codice salta il precarico differito e i promemoria di avvio. In modalità diretta rimangono registrati, quindi una chiamata diretta con il loro nome viene comunque valutata e approvata normalmente, ad eccezione degli strumenti elencati anche in tools.visible, che sono dichiarati in anticipo, e delle sessioni la cui cronologia live contiene una chiamata diretta a uno strumento retrocesso ancora nascosto, che qualsiasi aggiornamento del set di strumenti (curriculum, rilevamento MCP, prima voce in modalità piano in una sessione, modifica della definizione di un subagente) dichiara nuovamente. Differisce da tools.disabled, che rimuove completamente gli strumenti, e da permessi.allow, che approva automaticamente solo le chiamate.",
  'settings.label.tools.approvalMode':
    'Modalità di approvazione dello strumento',
  'settings.description.tools.approvalMode':
    "Modalità di approvazione per l'utilizzo dello strumento. Controlla il modo in cui gli strumenti vengono approvati prima dell'esecuzione.",
  'settings.option.tools.approvalMode.plan': 'Piano',
  'settings.option.tools.approvalMode.default': 'Chiedi permessi',
  'settings.option.tools.approvalMode.auto-edit': 'Modifica automatica',
  'settings.option.tools.approvalMode.auto': 'Automatico',
  'settings.option.tools.approvalMode.yolo': 'YOLO',
  'settings.label.tools.autoAccept': 'Accetta automaticamente',
  'settings.description.tools.autoAccept':
    "Accetta ed esegui automaticamente le chiamate agli strumenti considerate sicure (ad esempio, operazioni di sola lettura) senza la conferma esplicita dell'utente.",
  'settings.label.tools.discoveryCommand':
    'Comando di rilevamento dello strumento',
  'settings.description.tools.discoveryCommand':
    'Comando da eseguire per il rilevamento degli strumenti.',
  'settings.label.tools.callCommand': 'Comando di chiamata dello strumento',
  'settings.description.tools.callCommand':
    'Comando da eseguire per le chiamate dello strumento.',
  'settings.label.tools.useRipgrep': 'Usa Ripgrep',
  'settings.description.tools.useRipgrep':
    "Utilizza ripgrep per la ricerca del contenuto dei file invece dell'implementazione di fallback. Fornisce prestazioni di ricerca più veloci.",
  'settings.label.tools.useBuiltinRipgrep': 'Usa Ripgrep integrato',
  'settings.description.tools.useBuiltinRipgrep':
    'Consenti il ​​binario ripgrep in bundle. Quando è vero (l\'impostazione predefinita), è preferito un "rg" integro a livello di sistema e il file binario in bundle viene utilizzato solo se PATH rg è mancante o non può essere eseguito. Se falso, viene utilizzato solo il comando "rg" a livello di sistema. Questa impostazione è efficace solo quando tools.useRipgrep è true.',
  'settings.label.tools.workflowsEnabled': 'Flussi di lavoro dinamici',
  'settings.description.tools.workflowsEnabled':
    'Abilita lo strumento Flusso di lavoro, che consente al modello di creare ed eseguire uno script che orchestra gli agenti secondari in parallelo. Disattivato per impostazione predefinita; una esecuzione può inviare molti subagenti e spendere token di conseguenza. Le variabili di ambiente QWEN_CODE_ENABLE_WORKFLOWS=1 e QWEN_CODE_DISABLE_WORKFLOWS=1 sovrascrivono questa impostazione (disabilita vittorie). Non correlato alla vista di pianificazione e revisione del flusso di lavoro della sessione; per impedire alla parola chiave "flusso di lavoro" di guidare una turno, vedere Disabilitare l\'attivazione della parola chiave del flusso di lavoro.',
  'settings.category.Experimental': 'Sperimentale',
  'settings.label.tools.lspEnabled': 'Intelligenza del codice LSP',
  'settings.description.tools.lspEnabled':
    "Sperimentale. Abilita il servizio di code intelligence LSP senza il flag `--experimental-lsp`: vai alla definizione, trova riferimenti, passaggio del mouse, simboli, diagnostica e azioni sul codice. Disattivato per impostazione predefinita. I server provengono da un'area di lavoro `.lsp.json` o da un'estensione abilitata e vengono eseguiti con le tue autorizzazioni; un server dichiarato con un'area di lavoro necessita di una cartella esplicitamente attendibile (`security.folderTrust.enabled` con la cartella attendibile) o di un IDE che segnala l'area di lavoro come attendibile e viene ignorato in caso contrario. Rifiutato all'avvio quando è impostato `tools.executionSandbox`; `--safe-mode`, `QWEN_CODE_SAFE_MODE=1` e `--bare` si avviano senza LSP. `QWEN_CODE_ENABLE_LSP=1` / `QWEN_CODE_DISABLE_LSP=1` sovrascrivono l'impostazione (disabilita le vittorie); un progetto `.env` o `settings.env` non può impostarli.",
  'settings.label.tools.workflowSizeGuideline':
    'Dimensioni del flusso di lavoro dinamico',
  'settings.description.tools.workflowSizeGuideline':
    'Linee guida sulle dimensioni degli avvisi per i flussi di lavoro dinamici scritti dal modello: "piccolo" mira a meno di 5 agenti, "medio" (impostazione predefinita) meno di 15, "grande" meno di 50 e "senza restrizioni" non invia linee guida. Si tratta di una linea guida, non di un limite imposto. Imposta inoltre il conteggio degli agenti in base al quale un flusso di lavoro in esecuzione viene contrassegnato come grande (QWEN_CODE_WORKFLOW_SIZE_WARNING_AGENTS sovrascrive tale soglia). Una modifica avrà effetto dal tuo prossimo messaggio.',
  'settings.option.tools.workflowSizeGuideline.small':
    'Piccolo (meno di 5 agenti)',
  'settings.option.tools.workflowSizeGuideline.medium':
    'Medio (sotto i 15 agenti)',
  'settings.option.tools.workflowSizeGuideline.large':
    'Grandi (sotto i 50 agenti)',
  'settings.option.tools.workflowSizeGuideline.unrestricted':
    'Illimitato (nessuna linea guida)',
  'settings.label.tools.workflowNameOnly': 'Solo flussi di lavoro denominati',
  'settings.description.tools.workflowNameOnly':
    "Limita il modello all'esecuzione di flussi di lavoro denominati: i flussi di lavoro salvati e le estensioni dei flussi di lavoro vengono spediti, chiamati per nome. Il modello non può eseguire uno script in linea o un percorso di script e uno script in esecuzione non può nidificarne uno per percorso, quindi ogni esecuzione avviata dal modello può essere abbinata a una regola di autorizzazione Flusso di lavoro (nome:...). Non sostituisce una politica di approvazione: il modello può comunque salvare un nuovo file di flusso di lavoro ed eseguirlo per nome, cosa che verrà richiesta da una regola di approvazione limitata a nomi specifici o digest di script. Le esecuzioni di un host si avviano su ACP (esecuzione salvata, esecuzione script, nuovo tentativo, nuova esecuzione) non sono limitate. QWEN_CODE_WORKFLOW_NAME_ONLY=1 lo accende anche. Uno area di lavoro può impostarlo solo su true.",
  'settings.label.tools.truncateToolOutputThreshold':
    "Soglia di troncamento dell'output dello strumento",
  'settings.description.tools.truncateToolOutputThreshold':
    "Tronca l'output dello strumento se è più grande di questo numero di caratteri. Impostare su -1 per disabilitare.",
  'settings.label.tools.truncateToolOutputLines':
    "Linee di troncamento dell'output dello strumento",
  'settings.description.tools.truncateToolOutputLines':
    "Il numero di righe da mantenere durante il troncamento dell'output dello strumento.",
  'settings.label.tools.toolOutputBatchBudget':
    'Budget batch di output dello strumento',
  'settings.description.tools.toolOutputBatchBudget':
    "Budget di caratteri per messaggio per l'output di testo combinato di un batch di chiamate allo strumento. I lotti sovradimensionati vengono ridotti in modo deterministico e l'output recuperabile viene mantenuto quando possibile. Impostare su -1 per disabilitare.",
  'settings.category.Daemon': 'Daemon',
  'settings.label.policy': 'Politica sui demoni',
  'settings.description.policy':
    'Policy di coordinamento multi-client del daemon. Le regole di autorizzazione/negazione a livello di strumento si trovano in `permissions`; questa sezione riguarda il comportamento di mediazione in runtime tra client HTTP simultanei che condividono un daemon `qwen serve`.',
  'settings.label.policy.permissionStrategy':
    'Politica di mediazione delle autorizzazioni',
  'settings.description.policy.permissionStrategy':
    "Come si risolvono le richieste di autorizzazione quando sono collegati più client. `first-responder` (predefinito) = qualsiasi cliente decide, vince per primo. `designated` = decide solo chi ha originato il prompt; ricorre al primo risponditore se l'originatore è anonimo. NOTA: l'identità del client proviene dall'X-Qwen-Client-Id autodichiarato senza prova di possesso (l'identità del token di coppia non è ancora implementata), quindi qualsiasi client che osserva originatorClientId sui frame SSE può registrarsi con lo stesso ID e impersonare l'originatore. `consensus` = N elettori su M devono essere d'accordo. Default N=floor(M/2)+1, che significa UNANIMITÀ per M=2 (quorum=2, entrambi devono essere d'accordo) e supermaggioranza per M pari maggiori (M=4 → quorum=3; M=6 → quorum=4). Nello specifico per M=2, i voti divisi vengono risolti solo tramite il timeout dell'autorizzazione configurato, l'annullamento dell'elettore o l'annullamento della sessione. `local-only` = solo i client di loopback possono RISOLVERE; i client remoti possono comunque INTERROMPERE un'autorizzazione in sospeso tramite la sentinella di annullamento ({risultato:\"cancelled\"}): l'annullamento rimane tra policy diverse per coerenza. Le distribuzioni con annullamento rigoroso richiedono un daemon dedicato con collegamento in loopback. Richiede il riavvio del daemon: letto una volta all'avvio.",
  'settings.option.policy.permissionStrategy.first-responder':
    'Primo soccorritore',
  'settings.option.policy.permissionStrategy.designated':
    'Originatore designato',
  'settings.option.policy.permissionStrategy.consensus': 'Quorum di consenso',
  'settings.option.policy.permissionStrategy.local-only': 'Solo locale',
  'settings.label.policy.consensusQuorum':
    'Sostituzione del quorum di consenso',
  'settings.description.policy.consensusQuorum':
    "Dimensione del quorum fisso opzionale per la politica di consenso. Limitato a M (conteggio degli elettori registrati al momento dell'emissione della richiesta) per evitare che il quorum non sia raggiungibile. Disinserito = piano(M/2)+1. Richiede il riavvio del daemon: letto una volta all'avvio.",
  'settings.category.MCP': 'MCP',
  'settings.label.mcp': 'MCP',
  'settings.description.mcp':
    'Impostazioni per i server Model Context Protocol (MCP).',
  'settings.label.mcp.serverCommand': 'Comando server MCP',
  'settings.description.mcp.serverCommand':
    'Comando per avviare un server MCP.',
  'settings.label.mcp.allowed': 'Consenti server MCP',
  'settings.description.mcp.allowed':
    'Un elenco di server MCP da consentire. Supporta modelli glob (ad esempio "*burattinaio*").',
  'settings.label.mcp.excluded': 'Escludi server MCP',
  'settings.description.mcp.excluded':
    'Un elenco di server MCP da escludere. Supporta modelli glob (ad esempio "*burattinaio*"). Ha la precedenza su mcp.allowed.',
  'settings.label.mcp.toolIdleTimeoutMs':
    'MCP Timeout inattività utensile (ms)',
  'settings.description.mcp.toolIdleTimeoutMs':
    "Timeout di inattività in millisecondi per le chiamate dello strumento MCP. Se il server MCP non produce alcuna risposta o aggiornamento sull'avanzamento entro questo tempo, la chiamata viene interrotta. Impostazione predefinita: 300000 (5 minuti). Può essere sovrascritto tramite la variabile di ambiente QWEN_CODE_MCP_TOOL_IDLE_TIMEOUT_MS.",
  'settings.category.Security': 'Sicurezza',
  'settings.label.security': 'Sicurezza',
  'settings.description.security': 'Impostazioni relative alla sicurezza.',
  'settings.label.security.folderTrust': 'Cartella attendibile',
  'settings.description.security.folderTrust':
    "Impostazioni per l'attendibilità delle cartelle.",
  'settings.label.security.folderTrust.enabled': 'Cartella attendibile',
  'settings.description.security.folderTrust.enabled':
    "Impostazione per monitorare se l'attendibilità della cartella è abilitata.",
  'settings.label.security.auth': 'Autenticazione',
  'settings.description.security.auth': 'Impostazioni di autenticazione.',
  'settings.label.security.auth.selectedType':
    'Tipo di autenticazione selezionato',
  'settings.description.security.auth.selectedType':
    'Il tipo di autenticazione attualmente selezionato.',
  'settings.label.security.auth.enforcedType': 'Tipo di autenticazione forzata',
  'settings.description.security.auth.enforcedType':
    "Il tipo di autenticazione richiesto. Se questo non corrisponde al tipo di autenticazione selezionato, all'utente verrà richiesto di autenticarsi nuovamente.",
  'settings.label.security.auth.useExternal': 'Utilizza autenticazione esterna',
  'settings.description.security.auth.useExternal':
    'Se utilizzare un flusso di autenticazione esterno.',
  'settings.label.security.auth.apiKey': 'Chiave API',
  'settings.description.security.auth.apiKey':
    "Chiave API per l'autenticazione compatibile con OpenAI.",
  'settings.label.security.auth.baseUrl': 'URL di base',
  'settings.description.security.auth.baseUrl':
    "URL di base per l'API compatibile OpenAI.",
  'settings.label.security.allowedHttpHookUrls': 'URL di hook HTTP consentiti',
  'settings.description.security.allowedHttpHookUrls':
    "Whitelist di modelli URL per hook HTTP. Supporta * carattere jolly. Se vuoto, tutti gli URL sono consentiti (soggetti alla protezione SSRF). Un valore nelle impostazioni dell'area di lavoro viene rispettato solo quando nessun ambito Utente, Sistema o SystemDefaults ne imposta uno, quindi un repository clonato può restringere ma non sostituire mai la whitelist.",
  'settings.label.security.allowPrivateNetworkHooks':
    'Consenti hook di rete privata',
  'settings.description.security.allowPrivateNetworkHooks':
    "Quando è vero, gli hook HTTP possono prendere di mira intervalli IP privati/locali del collegamento (i controlli dell'intervallo IP SSRF vengono ignorati). I nomi host dei metadati cloud (ad esempio 169.254.169.254, metadata.google.internal) rimangono bloccati. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati, quindi un repository clonato non può auto-concedere questo bypass. Abilita solo in ambienti gestiti e attendibili e abbinalo a security.allowedHttpHookUrls.",
  'settings.label.security.allowedInsecureVoiceBaseUrls':
    'URL di base vocale non sicuri consentiti',
  'settings.description.security.allowedInsecureVoiceBaseUrls':
    "URL di base vocali completi che possono utilizzare indirizzi HTTP o di rete privata. Le voci devono includere uno schema http:// o https:// esplicito e il percorso completo del provider; vengono normalizzate solo la serializzazione dell'URL e le barre finali. I caratteri jolly non sono supportati; gli indirizzi metadati, link-local, NAT64, 6to4 e Teredo per uso locale rimangono bloccati anche quando elencati, così come i nomi host che si risolvono in loopback; I valori letterali NAT64 (64:ff9b::/96) mappati con IPv4, compatibili con IPv4 e conosciuti sono classificati in base al loro indirizzo IPv4 incorporato. Onorato solo dagli ambiti delle impostazioni Utente, Sistema e SystemDefaults; i valori impostati nelle impostazioni dell'area di lavoro vengono ignorati. Abilita solo per endpoint attendibili nelle reti private gestite. Cleartext HTTP espone anche la chiave API del provider trasmessa nell'intestazione Authorization. Un nome host inserito nella lista consentita è affidabile quanto il suo DNS; preferire voci letterali IP quando l'indirizzo del gateway è stabile.",
  'settings.label.advanced': 'Avanzate',
  'settings.description.advanced': 'Impostazioni avanzate per utenti esperti.',
  'settings.label.advanced.autoConfigureMemory':
    'Configura automaticamente la dimensione massima del vecchio spazio',
  'settings.description.advanced.autoConfigureMemory':
    'Configura automaticamente i limiti di memoria Node.js',
  'settings.label.advanced.dnsResolutionOrder': 'Ordine di risoluzione DNS',
  'settings.description.advanced.dnsResolutionOrder':
    "L'ordine di risoluzione DNS.",
  'settings.option.advanced.dnsResolutionOrder.ipv4first': 'IPv4 innanzitutto',
  'settings.option.advanced.dnsResolutionOrder.verbatim': 'Alla lettera',
  'settings.label.advanced.excludedEnvVars':
    'Variabili di ambiente del progetto escluse',
  'settings.description.advanced.excludedEnvVars':
    "Variabili d'ambiente da escludere dal contesto del progetto.",
  'settings.label.advanced.bugCommand': 'Comando bug',
  'settings.description.advanced.bugCommand':
    'Configurazione per il comando di segnalazione bug.',
  'settings.label.advanced.runtimeOutputDir': 'Directory di output di runtime',
  'settings.description.advanced.runtimeOutputDir':
    "Directory personalizzata per l'output di runtime (file temporanei, registri di debug, dati di sessione, cose da fare, ecc.). I file di configurazione rimangono in ~/.qwen (o QWEN_HOME se impostato). La variabile ambiente QWEN_RUNTIME_DIR ha la priorità.",
  'settings.label.goals': 'Obiettivi',
  'settings.description.goals':
    'Impostazioni per gli obiettivi della sessione (/goal).',
  'settings.label.goals.modelProposed': 'Obiettivi proposti dal modello',
  'settings.description.goals.modelProposed':
    'Controlla lo strumento proposte_goal, che consente al modello di proporre un obiettivo di sessione da approvare. "alwaysAsk" (impostazione predefinita) mostra ogni proposta in una finestra di dialogo di approvazione e non viene impostato nulla finché non la accetti; "disabilitato" rimuove lo strumento. Un /goal digitato non è interessato. Influisce sul consenso, quindi questa impostazione viene rispettata solo dall\'ambito Utente, Sistema o SystemDefaults; i valori dell\'area di lavoro vengono ignorati.',
  'settings.option.goals.modelProposed.alwaysAsk': 'Chiedi sempre',
  'settings.option.goals.modelProposed.disabled': 'Disattivato',
  'settings.label.agents': 'Agenti',
  'settings.description.agents':
    'Impostazioni per agenti integrati e funzionalità di collaborazione multi-agente (Arena, Team, Swarm).',
  'settings.label.agents.builtin': 'Agenti integrati',
  'settings.description.agents.builtin':
    'Impostazioni per gli agenti secondari integrati.',
  'settings.label.agents.builtin.exploreModel': 'Esplora il modello',
  'settings.description.agents.builtin.exploreModel':
    'Selettore del modello per il sottoagente Explore integrato. Utilizza "inherit" per il modello della sessione principale, "fast" per fastModel, un ID modello o un selettore authType:model-id. Gli agenti personalizzati con lo stesso nome non sono interessati.',
  'settings.label.agents.crossSessionMessaging':
    'Messaggistica tra sessioni incrociate',
  'settings.description.agents.crossSessionMessaging':
    'Consenti alle sessioni Qwen Code su questa macchina di inviarsi reciprocamente messaggi su un socket locale per sessione. Attivo per impostazione predefinita: questa sessione è rilevabile dagli altri, accetta i messaggi dei peer in base alle regole di revisione di agenti.crossSessionInbound e il suo modello può indirizzarli da send_message. Due mittenti vengono consegnati senza revisione a meno che agenti.crossSessionInbound non sia "hold" o "refuse": elabora questa sessione avviata, che eredita il token figlio, e un processo dello stesso utente che rivendica la propria classe di revisione di questa sessione, che non autentica nulla. Impostato su false per disabilitare il rilevamento e la messaggistica peer. --bare e --safe-mode disabilitano la messaggistica indipendentemente da questa impostazione. Le sessioni interattive possono comunque apparire nelle sessioni qwen ps senza un indirizzo di messaggistica. Le sessioni ospitate da daemon o editor vengono registrate solo mentre la messaggistica è attiva; Le righe gestite di Agent View vengono elencate in modo indipendente.',
  'settings.label.agents.crossSessionInbound':
    'Messaggi di sessioni incrociate in entrata',
  'settings.description.agents.crossSessionInbound':
    'Cosa succede ai messaggi delle sessioni incrociate in entrata. "accettare" li consegna; "tratteneli" li parcheggia per la tua revisione senza lasciare che il modello agisca; "rifiuta" disattiva questa sessione. Unset significa che i controller coniati dall\'utente e i processi figlio di questa sessione vengono consegnati automaticamente, mentre altre sessioni utilizzano la parità della classe di revisione: entrambi devono rivedere ogni azione o entrambi devono dichiarare una modalità che può applicare azioni senza revisione per azione. Altri messaggi vengono trattenuti per la revisione.',
  'settings.option.agents.crossSessionInbound.accept': 'Accettare',
  'settings.option.agents.crossSessionInbound.hold': 'Aspetta per la revisione',
  'settings.option.agents.crossSessionInbound.refuse': 'Rifiutare',
  'settings.label.agents.crossSessionHeldExpiry':
    'Scadenza messaggio in attesa',
  'settings.description.agents.crossSessionHeldExpiry':
    'Quanto tempo attende un messaggio in attesa di revisione prima che scada e nella sessione di invio venga comunicato che nessuno ha risposto. "mai" mantiene i messaggi in attesa fino al termine della sessione. Interessa solo i messaggi trattenuti; quelli accettati e rifiutati vengono saldati all\'arrivo.',
  'settings.option.agents.crossSessionHeldExpiry.1m': '1 minuto',
  'settings.option.agents.crossSessionHeldExpiry.5m': '5 minuti',
  'settings.option.agents.crossSessionHeldExpiry.10m': '10 minuti',
  'settings.option.agents.crossSessionHeldExpiry.never': 'Mai',
  'settings.label.agents.modelGrades': 'Gradi del modello',
  'settings.description.agents.modelGrades':
    'Associa i nomi dei gradi del modello semantico esposti allo strumento Agente ai selettori del modello concreto.',
  'settings.label.agents.allowedGrades': 'Gradi del modello consentiti',
  'settings.description.agents.allowedGrades':
    'Whitelist facoltativa di nomi di qualità del modello che lo strumento Agente può utilizzare.',
  'settings.label.agents.defaultBackground': 'Sfondo predefinito',
  'settings.description.agents.defaultBackground':
    "Per impostazione predefinita, esegui agenti secondari regolari di livello superiore in background. Impostato su false per restituire i risultati in linea in primo piano. L'argomento esplicito run_in_ background e il campo background della definizione dell'agente hanno la precedenza su questa impostazione.",
  'settings.label.agents.maxParallelAgents':
    'Numero massimo di agenti paralleli',
  'settings.description.agents.maxParallelAgents':
    'Numero massimo globale di agenti secondari in background che possono essere eseguiti contemporaneamente. Ulteriori agenti in background attendono in coda finché non è disponibile uno slot. I lanci per modello in primo piano sono limitati da maxParallelAgentsByModel e non consumano questo budget in background globale. Utilizza maxParallelAgentsByModel per limitare un modello specifico al di sotto di questo limite globale.',
  'settings.label.agents.maxParallelAgentsByModel':
    'Numero massimo di agenti paralleli per modello',
  'settings.description.agents.maxParallelAgentsByModel':
    'Numero massimo per modello di agenti secondari di livello superiore che possono essere eseguiti contemporaneamente su un determinato modello, identificati in base all\'ID modello (ad esempio { "qwen3-max": 2 }). Limita sia i lanci in background che quelli in primo piano: un lancio in primo piano su un modello limitato si accoda in linea (mostrando "In attesa di uno slot del modello") finché non si libera uno slot. Si applica solo ai lanci di livello superiore: gli agenti secondari nidificati, i fan-out dei compagni di squadra, i fork interattivi in ​​primo piano, gli agenti secondari dell\'esecutore esterno e gli agenti inviati da uno script del flusso di lavoro non sono limitati da questa impostazione. Per i lanci in background, il valore più stretto tra questo limite e i vincoli globali di maxParallelAgents; i lanci in primo piano sono limitati solo da questo limite. I modelli non elencati qui ricadono nei maxParallelAgents globali per i lanci in background e non sono coperti per i lanci in primo piano: elenca qui un modello per delimitarne il fan-out in primo piano.',
  'settings.label.agents.displayMode': 'Modalità di visualizzazione',
  'settings.description.agents.displayMode':
    'Modalità di visualizzazione per sessioni multi-agente. Attualmente è supportato solo "in-process".',
  'settings.option.agents.displayMode.in-process': 'In corso',
  'settings.label.agents.arena': 'Arena',
  'settings.description.agents.arena':
    'Impostazioni per Arena (esecuzione competitiva multi-modello).',
  'settings.label.agents.arena.worktreeBaseDir':
    "Directory di base dell'worktree",
  'settings.description.agents.arena.worktreeBaseDir':
    'Directory di base personalizzata per gli worktree Arena. Il valore predefinito è ~/.qwen/arena.',
  'settings.label.agents.arena.preserveArtifacts':
    "Conserva gli artefatti dell'arena",
  'settings.description.agents.arena.preserveArtifacts':
    "Se abilitati, gli worktree Arena e i file di stato della sessione vengono conservati al termine della sessione o all'uscita dell'agente principale.",
  'settings.label.agents.arena.maxRoundsPerAgent':
    'Numero massimo di round per agente',
  'settings.description.agents.arena.maxRoundsPerAgent':
    'Numero massimo di round (turni) che ciascun agente può eseguire. Nessun limite se non impostato.',
  'settings.label.agents.arena.timeoutSeconds': 'Timeout (secondi)',
  'settings.description.agents.arena.timeoutSeconds':
    'Timeout totale in secondi per la sessione Arena. Nessun limite se non impostato.',
  'settings.label.agents.team': 'Squadra',
  'settings.description.agents.team':
    "Impostazioni per il team dell'agente (esecuzione collaborativa basata sui ruoli). Riservato per uso futuro.",
  'settings.label.agents.swarm': 'Sciame',
  'settings.description.agents.swarm':
    'Impostazioni per Agent Swarm (esecuzione parallela del sottoagente). Riservato per uso futuro.',
  'settings.label.disableAllHooks': 'Disabilita tutti gli hook',
  'settings.description.disableAllHooks':
    "Disabilita temporaneamente tutti gli hook senza eliminare le configurazioni. L'impostazione predefinita è false (hook abilitati). Le modifiche diventano effettive durante l'esecuzione delle sessioni senza riavvio; la modalità bare, la modalità provvisoria e le sessioni bloccate da criteri tengono sempre lontani i collegamenti.",
  'settings.label.enableDelegatedPromptHooks':
    'Abilita hook di prompt delegati',
  'settings.description.enableDelegatedPromptHooks':
    'Tratta i prompt provenienti da altre sessioni come messaggi controllati dagli hook UserPromptSubmit nella sessione ricevente.',
  'settings.label.stopHookBlockingCap':
    'Tappo di bloccaggio del hook di arresto',
  'settings.description.stopHookBlockingCap':
    'Numero massimo di decisioni di blocco consecutive Stop/SubagentStop hook prima che Qwen Code sovrascriva il loop di hook e termini il turno. Può essere sovrascritto da QWEN_CODE_STOP_HOOK_BLOCK_CAP.',
  'settings.label.hooks': 'Hook',
  'settings.description.hooks':
    'Configurazioni di eventi hook per estendere il comportamento della CLI in vari punti del ciclo di vita.',
  'settings.label.hooks.disabled': 'Hook disabilitati',
  'settings.description.hooks.disabled':
    'Hook da mantenere configurati ma disattivati. Ogni voce corrisponde a una chiave di hook stabile (v1:<Event>:<matcher>:<hash>, mostrata dagli elenchi di hook) o al "nome" non vuoto di un hook. UNION unito tra gli ambiti delle impostazioni: un ambito inferiore non può riattivare un hook, un ambito superiore è disabilitato. Si applica al successivo ricaricamento degli hook o all\'avvio della sessione.',
  'settings.label.hooks.UserPromptSubmit': "Prima che l'agente se ne vada",
  'settings.description.hooks.UserPromptSubmit':
    "Hook che vengono eseguiti prima dell'elaborazione dell'agente. Può modificare i prompt o inserire contesto.",
  'settings.label.hooks.UserPromptExpansion': 'Hook di espansione rapida',
  'settings.description.hooks.UserPromptExpansion':
    'Hook che vengono eseguiti quando un comando barra si espande in un prompt.',
  'settings.label.hooks.Stop': "Dopo l'Agente Hooks",
  'settings.description.hooks.Stop':
    "Hook che vengono eseguiti dopo l'elaborazione dell'agente. Può post-elaborare le risposte o registrare le interazioni.",
  'settings.label.hooks.StopFailure': "Dopo gli hook di errore dell'agente",
  'settings.description.hooks.StopFailure':
    'Hook che vengono eseguiti quando un turno termina a causa di un errore API o di un rilevamento di loop, invece dei normali hook Stop. Riceve il tipo di errore e i dettagli.',
  'settings.label.hooks.MessageDisplay': 'Hook di visualizzazione dei messaggi',
  'settings.description.hooks.MessageDisplay':
    "Hook che vengono eseguiti ripetutamente durante lo streaming della risposta dell'assistente, prima che gli hook After Agent (Stop) vengano attivati.",
  'settings.label.hooks.Notification': 'Hook di notifica',
  'settings.description.hooks.Notification':
    'Hook che vengono eseguiti quando vengono inviate le notifiche.',
  'settings.label.hooks.PreToolUse': 'Hook per uso pre-utensile',
  'settings.description.hooks.PreToolUse':
    "Hook che vengono eseguiti prima dell'esecuzione dello strumento.",
  'settings.label.hooks.PostToolUse': 'Strumento Posta Usa Hook',
  'settings.description.hooks.PostToolUse':
    "Hook che vengono eseguiti dopo l'esecuzione riuscita dello strumento.",
  'settings.label.hooks.PostToolUseFailure':
    'Strumento Posta Usa hook di errore',
  'settings.description.hooks.PostToolUseFailure':
    "Hook che vengono eseguiti quando l'esecuzione dello strumento fallisce. ",
  'settings.label.hooks.PostToolBatch': 'Hook batch per utensili postali',
  'settings.description.hooks.PostToolBatch':
    'Hook che vengono eseguiti una volta dopo che tutte le chiamate allo strumento in un batch vengono risolte.',
  'settings.label.hooks.SessionStart': 'Hook di inizio sessione',
  'settings.description.hooks.SessionStart':
    'Hook che vengono eseguiti quando inizia o riprende una nuova sessione.',
  'settings.label.hooks.SessionEnd': 'Hook di fine sessione',
  'settings.description.hooks.SessionEnd':
    'Hook che vengono eseguiti al termine di una sessione.',
  'settings.label.hooks.SessionDelete': 'Hook di eliminazione della sessione',
  'settings.description.hooks.SessionDelete':
    'Hook che vengono eseguiti dopo che una sessione selezionata esplicitamente viene eliminata.',
  'settings.label.hooks.PreCompact': 'Ami precompatti',
  'settings.description.hooks.PreCompact':
    'Hook che vengono eseguiti prima della compattazione della conversazione.',
  'settings.label.hooks.SubagentStart': 'Hook di avvio del subagente',
  'settings.description.hooks.SubagentStart':
    'Hook che vengono eseguiti quando viene avviato un agente secondario (chiamata allo strumento Attività).',
  'settings.label.hooks.SubagentStop': 'Hook di arresto del subagente',
  'settings.description.hooks.SubagentStop':
    'Hook che vengono eseguiti subito prima che un subagente (chiamata allo strumento Task) concluda la sua risposta.',
  'settings.label.hooks.PermissionRequest':
    'Hook di richiesta di autorizzazione',
  'settings.description.hooks.PermissionRequest':
    'Hook che vengono eseguiti quando viene visualizzata una finestra di dialogo di autorizzazione.',
  'settings.label.hooks.PostCompact': 'Hook post compatti',
  'settings.description.hooks.PostCompact':
    'Hook che vengono eseguiti al termine della compattazione della conversazione.',
  'settings.label.hooks.PermissionDenied': 'Hook con autorizzazione negata',
  'settings.description.hooks.PermissionDenied':
    'Hook che vengono eseguiti quando la classificazione in modalità AUTO nega una chiamata allo strumento.',
  'settings.label.hooks.TodoCreated': 'Todo ha creato gli hook',
  'settings.description.hooks.TodoCreated':
    'Hook che vengono eseguiti quando viene creato un nuovo elemento da fare. Possono bloccare la creazione durante la convalida.',
  'settings.label.hooks.TodoCompleted': 'Hook completati Todo',
  'settings.description.hooks.TodoCompleted':
    'Hook che vengono eseguiti quando un elemento da fare viene contrassegnato come completato. Possono bloccare il completamento durante la convalida.',
  'settings.label.hooks.InstructionsLoaded': 'Istruzioni Hook caricati',
  'settings.description.hooks.InstructionsLoaded':
    'Hook che vengono eseguiti quando un file di istruzioni come QWEN.md viene caricato nel contesto.',
  'settings.label.hooks.FileChanged': 'Hook modificati nel file',
  'settings.description.hooks.FileChanged':
    'Hook che vengono eseguiti quando un file controllato viene aggiunto, modificato o eliminato in una sessione locale.',
  'settings.label.experimental': 'Sperimentale',
  'settings.description.experimental':
    'Impostazioni per abilitare funzionalità sperimentali.',
  'settings.label.experimental.mods': 'Mod (sperimentali)',
  'settings.description.experimental.mods':
    'Abilita mod sperimentali da estensioni abilitate in sessioni terminali locali attendibili, headless e ACP. È necessario riavviare.',
  'settings.label.experimental.liveVoice': 'Voce dal vivo',
  'settings.description.experimental.liveVoice':
    'Conversazioni vocali sperimentali in tempo reale tramite Qwen Live Host su macOS WebShell.',
  'settings.label.experimental.liveVoice.enabled': 'Voce dal vivo',
  'settings.description.experimental.liveVoice.enabled':
    'Abilita conversazioni vocali sperimentali in tempo reale su macOS WebShell.',
  'settings.label.experimental.liveVoice.apiKey':
    'Chiave API DashScope Realtime',
  'settings.description.experimental.liveVoice.apiKey':
    'Chiave API DashScope dedicata per qwen3.5-omni-plus-realtime.',
  'settings.label.experimental.liveVoice.model': 'Modello vocale dal vivo',
  'settings.description.experimental.liveVoice.model':
    "Modello in tempo reale utilizzato per Live Voice: un modelId o provider:modelId. Quando denomina una voce modelProviders con realtimeOnly: true, tale voce fornisce l'endpoint (derivato da baseUrl) e la chiave (envKey); in caso contrario vengono utilizzati l'endpoint e l'apiKey riportati di seguito.",
  'settings.label.experimental.liveVoice.endpoint': 'Endpoint vocale dal vivo',
  'settings.description.experimental.liveVoice.endpoint':
    "Viene accettato anche l'URL di base del servizio DashScope Realtime, come https://dashscope.aliyuncs.com/compatible-mode/v1;, un URL WebSocket in tempo reale.",
  'settings.label.experimental.liveVoice.voice':
    'Voce di uscita vocale dal vivo',
  'settings.description.experimental.liveVoice.voice':
    "Voce utilizzata per l'uscita audio del modello Realtime.",
  'settings.label.experimental.liveVoice.shortcut':
    'Scorciatoia globale per voce dal vivo',
  'settings.description.experimental.liveVoice.shortcut':
    'Acceleratore di elettroni registrato a livello globale da Qwen Live Host.',
  'settings.label.experimental.sessionWorkflow':
    'Piano e revisione del flusso di lavoro della sessione',
  'settings.description.experimental.sessionWorkflow':
    'Abilita il daemon Web Shell Session Workflow DAG e presenta la modalità Plan come Plan & Review. Disabilitato per impostazione predefinita; Gli indicatori del flusso di lavoro, i controlli di approvazione e la visualizzazione rimangono disattivati ​​finché non vengono abilitati. Gli aggiornamenti di Todo preservano le dipendenze attive omesse in ogni modalità.',
  'settings.label.experimental.cron': 'Abilita gli strumenti Cron/Loop',
  'settings.description.experimental.cron':
    'Abilita gli strumenti cron/loop in sessione. Se abilitato, il modello può creare prompt ricorrenti utilizzando gli strumenti cron_create, cron_list e cron_delete. Può essere disabilitato tramite la variabile di ambiente QWEN_CODE_DISABLE_CRON=1.',
  'settings.label.experimental.todoStopGuard': 'Abilita Daemon Todo Stop Guard',
  'settings.description.experimental.todoStopGuard':
    "Consenti alle sessioni daemon e ACP di continuare un elenco di cose da fare di livello superiore incompleto per un massimo di due chiamate consecutive al modello primario senza nuovo input da parte dell'utente. Richiede tools.todoWrite.enabled. L'input dell'utente a metà turno avvia una nuova fase di due tentativi. Disabilitato nelle modalità sicura, semplice e piano di approvazione.",
  'settings.label.experimental.sessionWriterLease':
    'Abilita il lease del writer di sessione ACP',
  'settings.description.experimental.sessionWriterLease':
    "Abilita la protezione della scrittura tra processi per sessioni ACP e daemon persistenti. Il valore effettivo viene congelato all'avvio del processo ACP o del daemon. Ogni ACP o scrittore daemon simultaneo deve abilitare l'impostazione; gli scrittori interattivi e senza testa rimangono fuori dal protocollo.",
  'settings.label.experimental.cronRecurringMaxAgeDays':
    'Età massima cron ricorrente (giorni)',
  'settings.description.experimental.cronRecurringMaxAgeDays':
    "Giorni di durata di un processo cron/loop ricorrente prima della scadenza automatica (si attiva un'ultima volta, quindi viene eliminato). Impostato su 0 per disabilitare la scadenza in modo che i processi vengano eseguiti fino all'eliminazione: utile per distribuzioni di demoni a lunga esecuzione. Può essere sovrascritto tramite la variabile di ambiente QWEN_CODE_CRON_MAX_AGE_DAYS.",
  'settings.label.experimental.agentTeam': 'Abilita team agente',
  'settings.description.experimental.agentTeam':
    'Abilita gli strumenti di collaborazione del team di agenti (sperimentale). Se abilitato, il modello può creare team di agenti e coordinare il lavoro utilizzando gli strumenti team_create, team_delete, send_message, task_create, task_update e task_list. Può anche essere abilitato tramite la variabile di ambiente QWEN_CODE_ENABLE_AGENT_TEAM=1.',
  'settings.label.experimental.unifiedAgentLoop': 'Ciclo agente unificato',
  'settings.description.experimental.unifiedAgentLoop':
    "Esegui sessioni sul ciclo dell'agente condiviso. Quando non è impostata, ogni superficie viene eseguita sul loop condiviso: sessioni headless (`-p` e stream-json), sessioni ACP (canali Zed, VS Code, Web Shell), Ink TUI, OpenTUI, subagenti, speculazione (il prompt successivo previsto nella Ink TUI) e Hosted Harness, che esegue il suo modello su di essa mantenendo l'invio dello strumento journaled. `true` fa lo stesso e `false` mantiene la speculazione e l'Hosted Harness nel proprio ciclo. Le sessioni headless, le sessioni ACP, Ink TUI, OpenTUI e gli agenti secondari vengono sempre eseguiti sul ciclo condiviso, qualunque sia questa impostazione o la variabile di ambiente, quindi un agente secondario di una sessione mantenuta sul proprio ciclo esegue comunque il ciclo condiviso. La variabile di ambiente QWEN_CODE_ENABLE_UNIFIED_AGENT_LOOP sovrascrive questa impostazione per superficie: `1` abilita ogni superficie, `0` disabilita ogni superficie e un elenco separato da virgole come `speculation,hosted=0` forza le singole superfici (headless, acp, ink, opentui, agent-core, speculation, hosting). Un `1`/`0` nudo viene riconosciuto solo come valore intero, non all'interno di un elenco; le superfici senza nome dell'elenco rientrano in questa impostazione. Un progetto `.env` o `settings.env` non può impostarlo.",
  'settings.label.experimental.eventBusAgentLoop': 'Ciclo agente bus di eventi',
  'settings.description.experimental.eventBusAgentLoop':
    "Esegui il ciclo dell'agente condiviso sull'architettura del bus di eventi. Si applica alle superfici eseguite sul ciclo dell'agente condiviso: sessioni headless (`-p` e stream-json), sessioni ACP (canali Zed, VS Code, Web Shell), Ink TUI, OpenTUI e agenti secondari per impostazione predefinita; altre superfici mantengono il circuito corrente all'interno. Quando le sessioni non impostate, headless e ACP, Ink TUI, OpenTUI e gli agenti secondari vengono eseguiti sul kernel. `true` seleziona il kernel e `false` seleziona il percorso procedurale, incluso per questi cinque. La variabile di ambiente QWEN_CODE_ENABLE_EVENT_BUS_AGENT_LOOP sovrascrive questa impostazione: `1` la abilita, `0` la disabilita e un elenco separato da virgole come `headless=0` forza le singole superfici (headless, acp, ink, opentui, agent-core; `speculation` è riservato). Solo quelle superfici cablate hanno effetto oggi; un `1`/`0` nudo viene riconosciuto solo come valore intero, non all'interno di un elenco, e le superfici in cui il nome dell'elenco non rientrano in questa impostazione. Un progetto `.env` o `settings.env` non può impostarlo.",
  'settings.label.experimental.streamingToolDispatch':
    'Invio dello strumento di streaming',
  'settings.description.experimental.streamingToolDispatch':
    "Avvia gli strumenti di sola lettura locali idonei (read_file, grep_search, glob, list_directory) sul kernel del bus di eventi non appena OpenAI Responses contrassegna ogni chiamata come completata (response.output_item.done), invece di attendere la fine del flusso del modello completo. Rimane disattivato quando sono attivi gli hook del ciclo di vita dello strumento, gli hook dello strumento Mod, l'esecuzione remota gestita o i budget finiti dello strumento headless. Può essere sovrascritto tramite QWEN_CODE_ENABLE_STREAMING_TOOL_DISPATCH=1 o =0. Un progetto `.env` o `settings.env` non può impostarlo.",
  'settings.label.experimental.modelAvailabilityTracking':
    'Monitoraggio della disponibilità del modello',
  'settings.description.experimental.modelAvailabilityTracking':
    "Ricorda l'integrità del modello tra le richieste all'interno di una sessione (sperimentale). Quando un modello di fallback esaurisce i suoi tentativi a causa di un errore di capacità (429/503/529), la catena di fallback del modello lo salta per il resto del turno invece di riprovarlo a ogni richiesta, e lo sonda nuovamente una volta nel turno successivo; un nuovo tentativo esplicito riesamina anche i modelli saltati. Il modello primario viene comunque tentato a ogni richiesta. L'esaurimento permanente delle quote continua a fallire rapidamente e non viene trattato come un salto temporaneo di capacità. Quando disabilitata, la catena di fallback si comporta esattamente come prima.",
  'settings.label.experimental.agentCollaboration':
    "Abilita la collaborazione dell'agente",
  'settings.description.experimental.agentCollaboration':
    "Abilita gli agenti dell'area di lavoro persistente che puoi @menzionare in una sessione di chat (sperimentale). Ciascun Agente menzionato risponde nella stessa sessione dalla propria sessione nativa. Indipendente dal team dell'agente: nessuna delle due bandiere implica l'altra. L'abilitazione consente la collaborazione; l'apertura di un agente a chiamanti esterni, la fiducia in una connessione e la registrazione di un host richiedono ciascuno ancora la propria configurazione esplicita. Può anche essere abilitato tramite QWEN_CODE_ENABLE_AGENT_COLLABORATION=1.",
  'settings.label.experimental.agentChainLimit':
    'Limite della catena di agenti',
  'settings.description.experimental.agentChainLimit':
    'Numero massimo di passaggi da agente ad agente quando gli agenti si @menzionano a vicenda in una sessione di chat (sperimentale). Un tuo messaggio azzera il conteggio. 0 significa illimitato; ogni hop è un\'esecuzione separata dell\'agente a pagamento e "Arresta tutti gli agenti" è sempre disponibile.',
  'settings.label.experimental.agentTokenBudget': 'Budget token agente',
  'settings.description.experimental.agentTokenBudget':
    'I token che gli agenti possono spendere in una sessione di chat tra due dei tuoi messaggi prima che smettano di svegliarsi a vicenda (sperimentale). Gli agenti continuano a rispondere a ciò che è stato loro chiesto; il tuo prossimo messaggio reimposta il budget. 0 significa illimitato.',
  'settings.label.experimental.artifact': 'Abilita artefatti',
  'settings.description.experimental.artifact':
    'Abilita gli strumenti artefatto. Abilitato per impostazione predefinita. Nelle sessioni interattive, non SDK, il modello può pubblicare una pagina HTML autonoma come artefatto interattivo e aprirla nel browser. Le sessioni del daemon non SDK possono utilizzare lo strumento record_artifact solo per metadati. Impostalo su false o utilizza QWEN_CODE_DISABLE_ARTIFACT=1 per disabilitarli entrambi.',
  'settings.label.experimental.emitToolUseSummaries':
    "Riepiloghi sull'utilizzo degli strumenti",
  'settings.description.experimental.emitToolUseSummaries':
    "Genera una breve etichetta basata su LLM al termine di ogni batch di strumenti. Per un gruppo di strumenti completato l'etichetta sostituisce l'intestazione generica `Tool × N`; quando il gruppo viene espanso forzatamente, appare come una linea `● <label>` attenuata sotto il gruppo di strumenti. Richiede un modello veloce da configurare; viene eseguito in parallelo con la successiva chiamata API, quindi la latenza è nascosta. Attualmente influisce solo sul rendering CLI interattivo: l'emissione SDK/non interattiva del messaggio `tool_use_summary` non è ancora cablata (la message factory viene esportata per un PR successivo). Può essere sovrascritto con QWEN_CODE_EMIT_TOOL_USE_SUMMARIES=0 o =1.",
  'settings.label.artifact': 'Artefatti',
  'settings.description.artifact':
    'Configurazione per la pubblicazione degli artefatti. Seleziona il backend di pubblicazione e, per il backend host, il comando di caricamento e il modello di URL condivisibile.',
  'settings.label.artifact.autoOpen': 'Artefatti con apertura automatica',
  'settings.description.artifact.autoOpen':
    'Aprire automaticamente gli artefatti pubblicati nel browser. Imposta su false per pubblicare senza avviare un browser. QWEN_ARTIFACT_NO_AUTO_OPEN=1 sovrascrive questa impostazione.',
  'settings.label.artifact.publisher': 'Editore di artefatti',
  'settings.description.artifact.publisher':
    'Dove vengono pubblicati gli artefatti: "local" (una pagina file:// su disco, l\'impostazione predefinita), "host" (caricamento tramite artifact.host.uploadCommand e restituzione di un collegamento condivisibile) o "oss" (caricamento Aliyun OSS nativo).',
  'settings.option.artifact.publisher.local': 'Locale (file://)',
  'settings.option.artifact.publisher.host': 'Host (link condivisibile)',
  'settings.option.artifact.publisher.oss': 'Aliyun OSS',
  'settings.label.artifact.host': "Ospite dell'artefatto",
  'settings.description.artifact.host':
    'Configurazione host-backend, utilizzata quando artifact.publisher è "host".',
  'settings.label.artifact.host.uploadCommand': 'Carica comando',
  'settings.description.artifact.host.uploadCommand':
    'Comando che carica l\'artefatto, eseguito con execFile (senza shell). {file} = percorso HTML locale, {key} = chiave dell\'oggetto remoto. per esempio. "aws s3 cp {file} s3://bucket/{key} --content-type text/html".',
  'settings.label.artifact.host.urlTemplate': 'Modello di URL',
  'settings.description.artifact.host.urlTemplate':
    'Modello URL condivisibile; {key} viene sostituito. per esempio. "https://bucket.example.com/{key}".',
  'settings.label.artifact.host.keyPrefix': 'Prefisso chiave',
  'settings.description.artifact.host.keyPrefix':
    'Prefisso chiave remota; la chiave dell\'oggetto è "{prefix}/{id}/index.html".',
  'settings.label.artifact.oss': 'OSS artefatto',
  'settings.description.artifact.oss':
    'Backend Aliyun OSS nativo, utilizzato quando artifact.publisher è "oss". Le credenziali vengono lette da OSS_ACCESS_KEY_ID / OSS_ACCESS_KEY_SECRET (o ALIBABA_CLOUD_*), mai dalle impostazioni.',
  'settings.label.artifact.oss.bucket': 'Secchio OSS',
  'settings.description.artifact.oss.bucket': 'Nome del bucket OSS.',
  'settings.label.artifact.oss.endpoint': 'Endpoint OSS',
  'settings.description.artifact.oss.endpoint':
    'Host dell\'endpoint OSS, ad es. "oss-cn-hangzhou.aliyuncs.com".',
  'settings.label.artifact.oss.keyPrefix': 'Prefisso chiave',
  'settings.description.artifact.oss.keyPrefix':
    'Prefisso chiave remota; la chiave dell\'oggetto è "{prefix}/{id}/index.html".',
  'settings.label.artifact.oss.acl': "ACL dell'oggetto",
  'settings.description.artifact.oss.acl':
    'ACL dell\'oggetto applicato al caricamento. "public-read" (impostazione predefinita) rende il collegamento condivisibile.',
  'settings.label.artifact.oss.publicBaseUrl': 'URL di base pubblica',
  'settings.description.artifact.oss.publicBaseUrl':
    'CDN facoltativo/base di dominio personalizzato per l\'URL restituito. Il caricamento passa ancora attraverso l\'endpoint. per esempio. "https://cdn.example.com".',
  'settings.label.worktree': 'Albero di lavoro',
  'settings.description.worktree':
    'Configurazione per worktree git generici creati dalla CLI (lo strumento `enter_worktree`, il parametro `agent isolation: "worktree"` e il flag di avvio `--worktree`) e per gli worktree della sessione Web Shell. NON influisce sugli worktree di Agent Arena: vedere `agents.arena.worktreeBaseDir` per quelli.',
  'settings.label.worktree.defaultForNewSessions':
    'Albero di lavoro predefinito per le nuove sessioni Web Shell',
  'settings.description.worktree.defaultForNewSessions':
    "Se true (impostazione predefinita), una nuova sessione Web Shell in uno area di lavoro Git attendibile inizia in un worktree isolato: il compositore utilizza per impostazione predefinita la modalità Worktree e l'worktree viene creato quando viene inviato il primo messaggio. Imposta invece su false per impostare automaticamente il ramo corrente. Influisce solo sull'impostazione predefinita del compositore Web Shell; la selezione della modalità esplicita e l'API del daemon rimangono invariate.",
  'settings.label.worktree.root': "Directory principale dell'worktree",
  'settings.description.worktree.root':
    "Directory relativa al repository in cui vengono creati worktree CLI di uso generale e worktree di sessione Web Shell (impostazione predefinita: `.qwen/worktrees`). Deve rimanere all'interno del repository: i percorsi assoluti, l'attraversamento `..`, `.git` e `.qwen` direttamente vengono rifiutati. NON influisce sugli worktree di Agent Arena (`agents.arena.worktreeBaseDir`).",
  'settings.label.worktree.symlinkDirectories':
    'Directory di collegamento simbolico negli worktree',
  'settings.description.worktree.symlinkDirectories':
    "Directory sotto il repository principale per collegarsi simbolicamente a ogni worktree generico durante la creazione. Utile per condividere directory di opt-in di grandi dimensioni come `node_modules` in modo che il modello possa eseguire test/build all'interno dell'worktree senza una nuova installazione. I percorsi devono essere relativi alla radice del repository; i percorsi assoluti, qualsiasi cosa contenente `..`, qualsiasi percorso all'interno di `.git` o `.qwen` e qualsiasi percorso che si sovrappone allo `worktree.root` configurato vengono rifiutati. Le directory di origine mancanti e i percorsi di destinazione esistenti vengono ignorati silenziosamente (nessuna sovrascrittura, nessun errore).",
  'settings.label.worktree.maxRetained':
    'Numero massimo di worktree della sessione conservati',
  'settings.description.worktree.maxRetained':
    "Conserva questo numero di worktree delle sessioni idonee recenti per root di gestione di proprietà univoca. Le chat live e fissate vengono conservate e non consumano tale quota. Impostare su 0 per disabilitare la scansione automatica senza disabilitare il ripristino esplicito dello snapshot. Le radici con proprietà ambigua o impostazioni illeggibili vengono preservate. Non si applica agli worktree di strumenti/agenti né all'eliminazione di snapshot orfani.",
  'settings.label.autofixPr':
    "Correzione automatica del profilo dell'orologio PR",
  'settings.description.autofixPr':
    "Impostazioni predefinite dell'operatore per i loop di controllo /autofix-pr, lettura solo da settings.json a livello utente (mai un checkout del repository PR): istruzioni del round predefinito, autocontrollo proattivo del primo round, budget push configurabile, soglia di compressione del contesto e indicatori di report di bot attendibili.",
  'settings.label.autofixPr.defaultInstructions':
    'Istruzioni predefinite per la correzione automatica delle PR',
  'settings.description.autofixPr.defaultInstructions':
    'Istruzioni di round predefinite applicate durante la pianificazione di un orologio /autofix-pr senza istruzioni esplicite.',
  'settings.label.autofixPr.auditOnStart':
    'Audit proattivo del primo round di Autofix PR',
  'settings.description.autofixPr.auditOnStart':
    'Quando è vero, un nuovo primo round senza errori CI esterni o commenti di revisione emette proactiveAuditDue.',
  'settings.label.autofixPr.maxPushes':
    'Autofix PR Numero massimo di push di correzione',
  'settings.description.autofixPr.maxPushes':
    'Il numero massimo di push di correzione che un orologio /autofix-pr può effettuare (default 20, limitato a 1..100).',
  'settings.label.autofixPr.autoCompressContextRatio':
    'Rapporto contesto correzione automatica PR correzione automatica',
  'settings.description.autofixPr.autoCompressContextRatio':
    "Soglia del rapporto di utilizzo del contesto alla quale l'inizio del round consiglia di eseguire /compress (predefinito 0,65, limitato 0,2...0,95).",
  'settings.label.autofixPr.trustedBotReportMarkers':
    'Correzione automatica degli indicatori di report sui bot attendibili PR',
  'settings.description.autofixPr.trustedBotReportMarkers':
    'Ulteriori marcatori di commenti HTML attendibili per i report issue_comment dei bot (ciascuno da 4 a 200 caratteri, fino a 32 marcatori).',
  'settings.label.omni': 'Omni multimodale',
  'settings.description.omni':
    "Esperimento multimodale omni (ramo dell'esperimento omni): distribuzione multimediale basata sul caricamento tramite il canale di caricamento temporaneo di DashScope. Richiede ffmpeg/ffprobe su PATH quando abilitato.",
  'settings.label.omni.enabled': 'Abilita consegna Omni Media',
  'settings.description.omni.enabled':
    'Abilita la pipeline omnimediale. I file multimediali (video, immagini, audio) a cui si fa riferimento con @ — e i media serviti dagli URL @https:// — vengono riconosciuti (ffprobe), archiviati con indirizzo di contenuto in .qwen/omni/objects/, caricati tramite il canale di caricamento temporaneo di DashScope e forniti come URL oss:// anziché come base64 in linea. Attivo solo per gli endpoint compatibili con DashScope. Può anche essere abilitato tramite QWEN_CODE_ENABLE_OMNI=1.',
  'settings.label.omni.processing': 'Elaborazione Omni',
  'settings.description.omni.processing':
    'Elaborazione delle policy multimediali: orchestrazione di policy fisse, protezione del trasporto, limiti di derivazione per root e sostituzioni dello strumento policy.',
  'settings.label.omni.processing.limits': 'Limiti di elaborazione Omni',
  'settings.description.omni.processing.limits':
    "Budget di derivazione per chiamata. Il superamento di un budget interrompe l'ulteriore derivazione per quella risorsa root (gli artefatti già impegnati restano).",
  'settings.label.omni.processing.limits.maxConcurrentResources':
    'Numero massimo di risorse simultanee',
  'settings.description.omni.processing.limits.maxConcurrentResources':
    "Numero di risorse multimediali elaborate dalle policy in parallelo all'interno di una richiesta.",
  'settings.label.omni.processing.limits.reservedOutputTokens':
    'Token di output riservati',
  'settings.description.omni.processing.limits.reservedOutputTokens':
    "Token riservati per l'output del modello durante il calcolo di session.availableContextTokens per le condizioni quando.",
  'settings.label.omni.processing.limits.maxLineageDepth':
    'Profondità massima del lignaggio',
  'settings.description.omni.processing.limits.maxLineageDepth':
    'Lunghezza massima della catena di derivazione da una risorsa root.',
  'settings.label.omni.processing.limits.maxPolicyRunsPerRoot':
    'La policy massima viene eseguita per root',
  'settings.description.omni.processing.limits.maxPolicyRunsPerRoot':
    "Numero massimo di chiamate di policy attribuibili a una risorsa root all'interno di una singola esecuzione dell'agente di orchestrazione.",
  'settings.label.omni.processing.limits.maxArtifactsPerRoot':
    'Numero massimo di artefatti per radice',
  'settings.description.omni.processing.limits.maxArtifactsPerRoot':
    "Numero massimo di artefatti derivati ​​attribuibili a una risorsa radice all'interno di una singola esecuzione dell'agente di orchestrazione.",
  'settings.label.omni.processing.limits.maxDerivedBytesPerRoot':
    'Numero massimo di byte derivati ​​per root',
  'settings.description.omni.processing.limits.maxDerivedBytesPerRoot':
    "Budget in byte per gli artefatti derivati ​​per risorsa radice all'interno di una singola esecuzione dell'agente di orchestrazione. Il valore predefinito è 1 GiB.",
  'settings.label.omni.processing.limits.maxTransportPasses':
    'Pass di trasporto massimi',
  'settings.description.omni.processing.limits.maxTransportPasses':
    'Passaggi massimi della politica di protezione del trasporto per risorsa prima che il supporto venga rimosso con una nota di omissione esplicita.',
  'settings.label.omni.processing.fixedPolicies': 'Politiche fisse Omni',
  'settings.description.omni.processing.fixedPolicies':
    "Policy fisse dell'utente identificate dall'ID policy. Non sono presenti policy predefinite integrate: nulla viene eseguito se non configurato qui. Negli ambiti delle impostazioni le voci si uniscono per ID (sostituzione dell'intera voce); una voce nulla rimuove definitivamente una policy da un ambito con priorità inferiore. Convalidato e normalizzato all'avvio.",
  'settings.label.omni.processing.transportGuard': 'Guardia dei trasporti Omni',
  'settings.description.omni.processing.transportGuard':
    'Applicazione dei limiti di consegna: limiti rigidi più politiche di guardia obbligatorie applicate quando il set di consegna finale supera ancora i limiti. Non può essere disabilitato.',
  'settings.label.omni.processing.transportGuard.maxUploadFileBytes':
    'Numero massimo di byte di file di caricamento',
  'settings.description.omni.processing.transportGuard.maxUploadFileBytes':
    'Tetto massimo di byte per file per caricamenti omni media. Il valore predefinito è 1 GiB, il limite massimo di caricamento temporaneo per file di DashScope (i valori superiori rappresentano un errore di configurazione di avvio). Supporti ancora al di sopra del limite dopo che le politiche di guardia non sono state chiuse con un errore esplicativo.',
  'settings.label.omni.processing.transportGuard.maxEstimatedTokens':
    'Token massimi stimati',
  'settings.description.omni.processing.transportGuard.maxEstimatedTokens':
    'Massimale di token stimato per un singolo input omni media, controllato al confine di consegna utilizzando lo stimatore di risorse grezze con versione. 0 disabilita la token guard: la formula di stima è in attesa di conferma con il provider del modello; impostare una soglia positiva per imporre il rifiuto in caso di fail-close.',
  'settings.label.omni.processing.transportGuard.maxDurationSeconds':
    'Secondi di durata massima',
  'settings.description.omni.processing.transportGuard.maxDurationSeconds':
    "Durata massima in secondi per un singolo input omni media, controllato al limite di consegna. 0 lo disabilita. I limiti di byte e token non possono esprimere un limite di durata del provider: un lungo film ridotto al di sotto del tetto di byte viene comunque rifiutato dall'API, dopo aver pagato per la transcodifica. Impostalo e la guardia lo ometterà invece onestamente.",
  'settings.label.omni.processing.transportGuard.policies':
    'Politiche di Omni Transport Guard',
  'settings.description.omni.processing.transportGuard.policies':
    "Le policy di guardia identificate dall'ID policy vengono eseguite solo quando il set di consegna finale supera i limiti di trasporto. Unito alle impostazioni predefinite del sistema tramite ID. Il set unito deve comprendere immagini, video e audio e non deve essere vuoto; ogni output della politica deve utilizzare source: omit.",
  'settings.label.omni.processing.policyTools':
    'Strumenti per le politiche Omni',
  'settings.description.omni.processing.policyTools':
    'Sostituzioni per strumento con chiave in base al nome dello strumento policy: impostazioni (argomenti predefiniti), runtime (timeoutMs) e modelAccess (abilitato, defaultArguments, bloccatoArguments, parametriSchema, output).',
  'settings.label.omni.delivery': 'Consegna Omni',
  'settings.description.omni.delivery':
    'Impostazioni di consegna del modello per omni media.',
  'settings.label.omni.delivery.upload': 'Caricamento consegna Omni',
  'settings.description.omni.delivery.upload':
    'Impostazioni di consegna del canale di caricamento.',
  'settings.label.omni.delivery.upload.baseUrl': "Carica l'URL di base",
  'settings.description.omni.delivery.upload.baseUrl':
    "Endpoint compatibile con DashScope utilizzato solo per caricamenti multimediali temporanei. Impostato insieme ad apiKeyEnv e al modello per separare i caricamenti dall'inferenza.",
  'settings.label.omni.delivery.upload.apiKeyEnv':
    'Carica la variabile di ambiente della chiave API',
  'settings.description.omni.delivery.upload.apiKeyEnv':
    'Nome della variabile di ambiente contenente la chiave API di caricamento di DashScope. La chiave stessa non è memorizzata nelle impostazioni.',
  'settings.label.omni.delivery.upload.model': 'Carica modello',
  'settings.description.omni.delivery.upload.model':
    "Identificatore del modello DashScope inviato all'endpoint della policy di caricamento temporaneo.",
  'settings.label.omni.delivery.upload.urlTtlHours': 'Carica URL TTL (ore)',
  'settings.description.omni.delivery.upload.urlTtlHours':
    "Orizzonte di validità per gli URL di caricamento oss:// memorizzati nella cache. Caricamenti temporanei DashScope in tempo reale 48 ore; l'impostazione predefinita mantiene un margine di 1 ora. 0 disabilita la cache di caricamento (ogni consegna viene ricaricata).",
  'settings.label.omni.ingestion': 'Omni ingestione',
  'settings.description.omni.ingestion':
    'Impostazioni di importazione degli input multimediali per la consegna omni.',
  'settings.label.omni.ingestion.localization':
    "Localizzazione dell'acquisizione Omni",
  'settings.description.omni.ingestion.localization':
    'Impostazioni di localizzazione del supporto remoto.',
  'settings.label.omni.ingestion.localization.url': 'Localizzazione OmniURL',
  'settings.description.omni.ingestion.localization.url':
    'Impostazioni di download dei contenuti multimediali tramite URL.',
  'settings.label.omni.ingestion.localization.url.maxFileBytes':
    'Numero massimo di byte di file di download',
  'settings.description.omni.ingestion.localization.url.maxFileBytes':
    'Limite di byte per il download di input multimediali URL. 0 o non impostato segue omni.processing.transportGuard.maxUploadFileBytes (scaricare più di quanto il canale di caricamento può fornire è inutile).',
  'settings.label.omni.storage': 'Archiviazione Omni',
  'settings.description.omni.storage':
    'Impostazioni di archiviazione gestite in .qwen/omni/.',
  'settings.label.omni.storage.retentionDays':
    'Conservazione degli oggetti (giorni)',
  'settings.description.omni.storage.retentionDays':
    'Giorni in cui un oggetto in .qwen/omni/objects/ a cui non fa riferimento alcun record di memoria sopravvive prima che la garbage collection possa rimuoverlo. Gli oggetti a cui si fa riferimento non vengono mai rimossi. Deve essere almeno 1; i valori non positivi tornano al valore predefinito.',
  'settings.label.omni.storage.maxTotalBytes':
    "Numero massimo di byte dell'archivio oggetti",
  'settings.description.omni.storage.maxTotalBytes':
    "Budget in byte soft per .qwen/omni/objects/. Oltre il budget, la garbage collection rimuove gli oggetti più vecchi senza riferimenti indipendentemente dall'età; se rimangono solo oggetti a cui si fa riferimento, avvisa e sospende le nuove derivazioni di policy invece di eliminarle. Il valore predefinito è 20 GiB.",
  'settings.label.omni.storage.quarantine': 'Omniquarantena',
  'settings.description.omni.storage.quarantine':
    'La conservazione per le invocazioni di policy non riuscite è stata spostata in .qwen/omni/quarantine/ per la diagnosi. Il contenuto in quarantena non viene mai richiamato per il riconoscimento o la consegna.',
  'settings.label.omni.storage.quarantine.retentionDays':
    'Conservazione in quarantena (giorni)',
  'settings.description.omni.storage.quarantine.retentionDays':
    "Giorni in cui viene mantenuta una directory di chiamata in quarantena prima che il ripristino all'avvio la rimuova. Deve essere almeno 1; i valori non positivi tornano al valore predefinito.",
  'settings.label.omni.storage.quarantine.maxBytes':
    'Byte massimi in quarantena',
  'settings.description.omni.storage.quarantine.maxBytes':
    "Budget in byte totale per la directory di quarantena. Il ripristino all'avvio rimuove prima le voci più vecchie finché non rientrano nel budget. Il valore predefinito è 5 GiB. Deve essere almeno 1; i valori non positivi tornano al valore predefinito.",
  'settings.label.omni.memory': 'Memoria multimediale omni',
  'settings.description.omni.memory':
    "Memoria multimediale multimodale persistente (raccolta di file riconosciuti e risultati di esecuzione delle policy, oltre al richiamo di sessioni incrociate). I valori non validi interrompono l'avvio.",
  'settings.label.omni.memory.collection': 'Collezione OmniMemory',
  'settings.description.omni.memory.collection': 'Budget lato raccolta.',
  'settings.label.omni.memory.collection.maxInlineTextBytes':
    'Numero massimo di byte di testo in linea',
  'settings.description.omni.memory.collection.maxInlineTextBytes':
    "Il limite superiore per il testo in linea persiste in una voce di memoria (trascrizioni, OCR). Il testo più lungo viene troncato nella voce; l'artefatto archiviato conserva l'intero contenuto.",
  'settings.label.omni.memory.recall': 'Richiamo della memoria Omni',
  'settings.description.omni.memory.recall':
    'Esposizione e budget sul lato del richiamo.',
  'settings.label.omni.memory.recall.mode': 'Modalità di richiamo',
  'settings.description.omni.memory.recall.mode':
    'Esposizione al richiamo che si esclude a vicenda: "attivo" registra lo strumento di richiamo per il modello; "sideQuery" esegue invece un selettore passivo prima della richiesta principale.',
  'settings.label.omni.memory.recall.maxEntries':
    'Numero massimo di voci di richiamo',
  'settings.description.omni.memory.recall.maxEntries':
    'Numero massimo di voci che un richiamo può restituire.',
  'settings.label.omni.memory.recall.maxTextChars':
    'Numero massimo di caratteri di testo di richiamo',
  'settings.description.omni.memory.recall.maxTextChars':
    'Budget totale dei caratteri in tutto il testo in un risultato di richiamo.',
  'settings.label.omni.memory.recall.kinds': 'Tipi di voci di richiamo',
  'settings.description.omni.memory.recall.kinds':
    "Potrebbero emergere richiami di tipi di voci. Sostituisce all'ingrosso quando impostato (mai unito agli elementi).",
  'settings.label.omni.memory.recall.includeHistoricalVersions':
    'Includi versioni storiche',
  'settings.description.omni.memory.recall.includeHistoricalVersions':
    'Se il richiamo può far emergere voci per versioni di file non correnti per impostazione predefinita.',
  'settings.label.omni.memory.recall.active': 'Richiamo attivo',
  'settings.description.omni.memory.recall.active':
    'Budget per lo strumento di richiamo attivo.',
  'settings.label.omni.memory.recall.active.maxFilesPerCall':
    'Numero massimo di file per chiamata',
  'settings.description.omni.memory.recall.active.maxFilesPerCall':
    'Numero massimo di file distinti che una chiamata dello strumento di richiamo può interrogare.',
  'settings.label.omni.memory.recall.sideQuery':
    'Richiamo della query laterale',
  'settings.description.omni.memory.recall.sideQuery':
    'Budget per il selettore passivo delle query laterali.',
  'settings.label.omni.memory.recall.sideQuery.model': 'Modello di selezione',
  'settings.description.omni.memory.recall.sideQuery.model':
    "Modello per il selettore passivo; unset utilizza l'impostazione predefinita della query laterale (il modello veloce configurato, che ritorna al modello di sessione).",
  'settings.label.omni.memory.recall.sideQuery.timeoutMs':
    'Timeout del selettore (ms)',
  'settings.description.omni.memory.recall.sideQuery.timeoutMs':
    'Timeout della query laterale; al timeout il turno procede con un richiamo a vuoto.',
  'settings.label.omni.memory.recall.sideQuery.maxCandidateEntries':
    'Numero massimo di voci dei candidati',
  'settings.description.omni.memory.recall.sideQuery.maxCandidateEntries':
    'Numero massimo di voci di candidati mostrate al selezionatore.',
  'settings.label.omni.memory.recall.sideQuery.maxSelectedEntries':
    'Numero massimo di voci selezionate',
  'settings.description.omni.memory.recall.sideQuery.maxSelectedEntries':
    'Numero massimo di voci che il selezionatore può selezionare. Non deve superare il valorecall.maxEntries.',
  'settings.label.omni.memory.recall.sideQuery.maxAttempts':
    'Numero massimo di tentativi di selezione',
  'settings.description.omni.memory.recall.sideQuery.maxAttempts':
    "Tentativi consentiti per la chiamata del selettore stesso (l'output non analizzabile o non valido per lo schema viene ripetuto fino a questo numero di volte). Una selezione che analizza ma nomina voci esterne al manifesto viene rifiutata senza riprovare; il turno procede poi con un richiamo a vuoto.",
};
