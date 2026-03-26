# 📄 AttestatiCreator

**Script Google Apps Script per inviare attestati automatici via Google Drive / Fogli / Gmail.**  
È pensato per un Open Day (o simili) e automatizza la creazione e l'invio degli attestati ai partecipanti che hanno segnato due presenze(entrata e uscita). Lo script lavora così:

1. Per ogni partecipante che abbia compilato il modulo google, verrà creato un record sul foglio google collegato
2. Lo script estrapola le informazioni per ogni riga, prendendo (in questo esempio):
   1. Nome
   2. Cognome
   3. Scuola
   4. Email
3. Avendo un file di *BASE*:
   1. Copia l'attestato base
   2. rimpiazza i placeholder
   3. lo converte in pdf
   4. elimina il file doc
   5. salva il pdf nella cartella di **DESTINAZIONE**
4. Invia l'attestato in pdf all'indirizzo email

---

## 🧩 Struttura corrente

File principale:

- script_Attestati_OpenDay.js

Questo script funziona all’interno di un foglio Google (container-bound script).

Il file "prova.txt" è solo un esempio di attestato *Base* da poter usare. Si consiglia di creare un doc google vuoto per usare senza problemi lo script.
Se si dispone di un *.docx:

1. caricarlo nel proprio drive
2. aprirlo tramite ambiente google (Documenti Google)
3. in alto a sinistra cercare il menu File
4. cercare "Salva come documento Google"
5. Usare la copia creata da Google

---

## 🧾 Colonne richieste nel foglio (header esatti)

- Nome
- Cognome
- Denominazione scuola
- Email
- Presenza Inizio
- Presenza Fine
- Attestato Inviato

> Se una colonna non viene trovata, mostra alert e interrompe.

---

## 🛠️ Variabili che bisogna cambiare (testo in MAIUSCOLO nello script)

- `ID_MODELLO_DOC` → ID del documento modello (Google Docs)
- `ID_CARTELLA_PDF` → ID cartella Drive destinazione file
- Eventuale mappatura `Scuola` se in foglio ha nome diverso
- Campi email subject/body e mittente se serve tono diverso

---

## 🧪 Requisiti

- Account Google con accesso a: Sheets, Docs, Drive, Gmail
- Autorizzazioni script con permessi di:
  - lettura/scrittura foglio
  - API Drive (file e cartella)
  - invio email

Le autorizzazioni verranno richieste dalla prima esecuzione del programma su Apps Script.

---

## 🚀 Installazione rapida

1. Apri Google Sheets
2. Estensioni > Apps Script
3. Incolla script_Attestati_OpenDay.js
4. Sostituisci:
   - `ID_MODELLO_ATTESTATO`
   - `ID_CARTELLA_DESTINAZIONE_PDF`
5. Salva e autorizza
6. Ricarica foglio e usa il menu `🎓 Gestione Certificati`
7. (Consigliato) prova su una riga campione prima di fare invii massivi
