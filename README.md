
# Sofia – Assistente conversazionale del DISES (Federico II)
 
Sofia è un assistente conversazionale pensato per supportare studenti e futuri iscritti al Dipartimento di Scienze Economiche e Statistiche (DISES) dell’Università Federico II. Il progetto combina un frontend web interattivo con un backend Python integrato con servizi di ricerca e modelli LLM (Azure OpenAI/OpenAI), offrendo una chat con recupero di conoscenza (RAG) su documenti istituzionali.
 
-> [!IMPORTANT]
-> As of November 15, 2023, Azure Cognitive Search has been renamed to Azure AI Search.
## Funzionalità principali
 
- Chat con risposte contestualizzate e citazioni da documenti indicizzati.
- Interfaccia web reattiva con esperienza conversazionale e contenuti informativi su “Sofia”.
- Integrazione con Azure AI Search per indicizzazione e recupero contenuti.
- Supporto per modelli LLM Azure OpenAI/OpenAI con modalità chat e Q&A.
 
## Architettura (high level)
 
- **Frontend**: React + TypeScript con Vite (`app/frontend`).
- **Backend**: Quart (Python) con orchestrazione RAG (`app/backend`).
- **Servizi cloud**: Azure AI Search, Azure OpenAI/OpenAI, Azure Storage per documenti.
 
## Prerequisiti
 
- **Python** 3.9+ (consigliato 3.10/3.11).
- **Node.js** 14+.
- **Azure Developer CLI (azd)** per configurare l’ambiente e le variabili.
- Accesso a **Azure OpenAI/OpenAI** e **Azure AI Search** se si desidera eseguire il flusso completo.
 
## Avvio locale (sviluppo)
 
La modalità consigliata è usare gli script di avvio che:
1. Caricano le variabili da `azd`.
2. Creano il virtualenv backend.
3. Installano dipendenze backend/frontend.
4. Compilano il frontend e avviano il backend.
 
### macOS/Linux
 
```powershell
cd app
./start.psh
```
### Windows (PowerShell)
```powershell
cd app
./start.ps1
```
 
## Configurazione delle variabili
 
Lo script `start.sh` legge le variabili da `azd env get-values`. È quindi necessario:
 
1. Eseguire `azd auth login`.
2. Configurare un environment `azd` (ad esempio `azd init` + `azd env set`), includendo i parametri per Azure OpenAI e Azure AI Search.
 
## Struttura del repository
 
- `app/backend`: API Quart, orchestrazione RAG, integrazione con Azure/OpenAI.
- `app/frontend`: interfaccia React + Vite.
- `data`: documenti indicizzati e contenuti usati dal retriever.
- `infra`: template e configurazione Azure (Bicep).
- `docs`: documentazione di supporto.
 
## Note su .gitignore
 
Il progetto ignora virtualenv locali, build del frontend e file temporanei. Se aggiungi nuovi tool o output di build, estendi `.gitignore` per evitare commit accidentali.
 
## Licenza
 
Consulta `LICENSE` e `LICENSE.md` per i dettagli.
