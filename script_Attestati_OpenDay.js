// TASTO SU FOGLI
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('🎓 Gestione Certificati')
    .addItem('Invia attestati a chi ha completato', 'inviaCertificati')
    .addToUi();
}

// FUNZIONE CREA-INVIA ATTESTATI
function inviaCertificati() {
  const foglio = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const dati = foglio.getDataRange().getValues(); 
  
  if (dati.length <= 1) return; 
  
  const intestazioni = dati[0];
  const colNome = intestazioni.indexOf('Nome');
  const colCognome = intestazioni.indexOf('Cognome'); 
  const colScuola = intestazioni.indexOf('Denominazione scuola');// Da adattare
  const colEmail = intestazioni.indexOf('Email'); // Da adattare
  const colPresenza1 = intestazioni.indexOf('Presenza Inizio'); // DA AGGIUNGERE
  const colPresenza2 = intestazioni.indexOf('Presenza Fine'); // DA AGGIUNGERE
  const colInviato = intestazioni.indexOf('Attestato Inviato'); // DA AGGIUNGERE

  if (colPresenza1 === -1 || colPresenza2 === -1 || colInviato === -1) {
    SpreadsheetApp.getUi().alert('COLONNE PRESENZE NON TROVATE');
    return;
  }

  // CODICI AUTORIZZAZIONE
  const ID_MODELLO_DOC = 'ID_MODELLO_ATTESTATO'; // DA CAMBIARE
  const ID_CARTELLA_PDF = 'ID_CARTELLA_DESTINAZIONE_PDF'; // DA CAMBIARE
  const cartellaDestinazione = DriveApp.getFolderById(ID_CARTELLA_PDF);
  const fileModello = DriveApp.getFileById(ID_MODELLO_DOC);

  let contatore = 0;

  for (let i = 1; i < dati.length; i++) {
    let presenza1 = dati[i][colPresenza1];
    let presenza2 = dati[i][colPresenza2];
    let statoInvio = dati[i][colInviato];

    if (presenza1 === true && presenza2 === true && statoInvio !== 'Inviato') {
      
      let nome = dati[i][colNome];
      let cognome = dati[i][colCognome];
      let scuola = dati[i][colScuola];
      let email = dati[i][colEmail];
      let nomeFileFinal = 'Attestato - ' + nome + ' ' + cognome;
      
      let fileTemp = null;
      let filePDF = null;
      
      try {
        // CREAZIONE ATTESTATO (DOC)
        fileTemp = fileModello.makeCopy('Temp ' + nomeFileFinal, cartellaDestinazione);
        let docTemp = DocumentApp.openById(fileTemp.getId());
        let corpo = docTemp.getBody();
        
        corpo.replaceText('{{Nome}}', nome);
        corpo.replaceText('{{Cognome}}', cognome);
        corpo.replaceText('{{Scuola}}', scuola); // DA ADATTARE
        docTemp.saveAndClose();
        
        // CREAZIONE ATTESTATO (PDF)
        let blobPDF = fileTemp.getAs(MimeType.PDF).setName(nomeFileFinal + '.pdf');
        filePDF = cartellaDestinazione.createFile(blobPDF);
        
        // VERIFICA EMAIL E INVIO
        if (email && email.toString().trim() !== '') {
          GmailApp.sendEmail(email, 'Il tuo attestato di partecipazione all’Open day del DMI', 
            'Ciao ' + nome + ',\n\nIn allegato trovi il tuo attestato in formato PDF.\n\nUn cordiale saluto.', {
            attachments: [blobPDF],
            name: 'Dipartimento di Matematica e Informatica - Unipa' 
          });
          foglio.getRange(i + 1, colInviato + 1).setValue('Inviato');
          SpreadsheetApp.flush();
          contatore++;
        } else {
          foglio.getRange(i + 1, colInviato + 1).setValue('Errore: Email mancante');
          if (filePDF) filePDF.setTrashed(true);
        }
      } catch (errore) {
        foglio.getRange(i + 1, colInviato + 1).setValue(errore.toString());
        if (filePDF) filePDF.setTrashed(true);
      } finally {
        if (fileTemp) fileTemp.setTrashed(true);
      }
      Utilities.sleep(800); 
    }
  }
  
  // fine messaggio
  SpreadsheetApp.getUi().alert('Sono stati inviati con successo ' + contatore + ' attestati.');
}