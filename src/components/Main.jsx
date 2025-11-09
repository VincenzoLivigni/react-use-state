import { useState } from "react";

export default function Main() {

    const [change, setChange] = useState(null);

    function cards(id) {
        setChange(change === id ? null : id)
    }

    const languages = [
        {
            id: 1,
            title: "HTML",
            description: "HTML (HyperText Markup Language) è il linguaggio standard per creare pagine e applicazioni web. Struttura il contenuto web e fornisce elementi di base come titoli, paragrafi e immagini."
        },
        {
            id: 2,
            title: "CSS",
            description: "CSS (Cascading Style Sheets) è un linguaggio di stile utilizzato per descrivere la presentazione di un documento scritto in HTML o XML. Controlla il layout, i colori, i caratteri e l'aspetto complessivo di una pagina web."
        },
        {
            id: 3,
            title: "JavaScript",
            description: "JavaScript è un linguaggio di programmazione dinamico utilizzato per lo sviluppo web, che consente contenuti interattivi come grafici animati, pulsanti cliccabili e altre funzionalità dinamiche sui siti web."
        },
        {
            id: 4,
            title: "Node.js",
            description: "Node.js è un ambiente di runtime JavaScript lato server che permette di utilizzare JavaScript anche sul backend, consentendo agli sviluppatori di usare lo stesso linguaggio sia sul client che sul server."
        },
        {
            id: 5,
            title: "Express",
            description: "Express è un framework per applicazioni web minimalista e veloce per Node.js. Fornisce strumenti robusti per creare applicazioni web e API e semplifica la gestione delle rotte e delle richieste."
        },
        {
            id: 6,
            title: "ReactJS",
            description: "ReactJS è una libreria JavaScript per costruire interfacce utente, in particolare applicazioni a pagina singola. Consente agli sviluppatori di creare componenti UI riutilizzabili e di gestire efficacemente lo stato dell'applicazione."
        }
    ];


    return (
        <main>
            <div className="container py-3">
                <div className="d-flex gap-2">
                    {
                        languages.map((item) => (
                            <button onClick={() => cards(item.id)} key={item.id} className={`btn ${change === item.id ? "btn-warning" : "btn-primary"}`}>{item.title}</button>
                        ))
                    }
                </div>


                <div className="card">
                    <div className="card-body">
                        {
                            change === null ? (
                                <p>Nessun linguaggio selezionato</p>
                            ) : (
                                languages.map((item) => (
                                    <>
                                        {change === item.id && <h3>{item.title}</h3>}
                                        {change === item.id && <p key={item.id}>{item.description}</p>}
                                    </>
                                )))
                        }
                    </div>
                </div>
            </div>
        </main>
    )
}
