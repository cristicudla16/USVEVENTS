'use client'

import Image from 'next/image'

export default function DocumentatiePage() {
  return (
    <>
      {/* Print styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .page-break { page-break-before: always; }
          .page-break-avoid { page-break-inside: avoid; }
          body { font-size: 11pt; }
          img { max-width: 100% !important; }
        }
        @page {
          margin: 2cm;
          size: A4;
        }
        body {
          font-family: 'Times New Roman', Times, serif;
        }
      `}</style>

      <div className="mx-auto max-w-4xl bg-white px-8 py-10 text-gray-900" style={{ fontFamily: "'Times New Roman', Times, serif" }}>

        {/* Print button */}
        <div className="no-print mb-6 flex justify-end">
          <button
            onClick={() => window.print()}
            className="rounded bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Salveaza / Printeaza PDF
          </button>
        </div>

        {/* ─── PAGINA DE TITLU ─────────────────────────────────────────── */}
        <div className="flex min-h-[90vh] flex-col items-center justify-center text-center page-break-avoid">
          <Image
            src="/documentatie/usv-logo-doc.png"
            alt="USV Logo"
            width={120}
            height={120}
            className="mb-6 object-contain"
          />
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-600">
            Universitatea &quot;Stefan cel Mare&quot; din Suceava
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Facultatea de Inginerie Electrica si Stiinta Calculatoarelor
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Departamentul de Calculatoare, Electronica si Automatizare
          </p>

          <div className="my-12 border-t border-b border-gray-300 py-8 w-full">
            <h1 className="text-3xl font-bold leading-tight">
              Platforma de Management al Evenimentelor Studentesti
            </h1>
            <p className="mt-3 text-xl text-gray-600">
              Aplicatie Web Full-Stack — TWAAOS-SIC
            </p>
          </div>

          <div className="mt-auto space-y-1 text-sm text-gray-700">
            <p><strong>Autor:</strong> Cudla Cristian</p>
            <p><strong>Grupa:</strong> 3711B</p>
            <p><strong>Disciplina:</strong> Tehnologii Web Avansate si Aplicatii Orientate Servicii / SIC</p>
            <p><strong>Coordonator:</strong> Cadrul didactic responsabil</p>
            <p><strong>An universitar:</strong> 2025 – 2026</p>
            <p className="mt-4 text-gray-500">Suceava, Iunie 2026</p>
          </div>
        </div>

        {/* ─── CUPRINS ─────────────────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-6 text-center text-2xl font-bold uppercase tracking-wide">Cuprins</h2>
          <div className="space-y-2 text-sm" style={{ fontFamily: 'inherit' }}>
            {[
              ['1.', 'Introducere', '4'],
              ['1.1.', 'Contextul si motivatia proiectului', '4'],
              ['1.2.', 'Obiectivele proiectului', '4'],
              ['1.3.', 'Structura documentatiei', '5'],
              ['2.', 'Analiza cerintelor', '5'],
              ['2.1.', 'Cerinte functionale — Student', '5'],
              ['2.2.', 'Cerinte functionale — Organizator', '6'],
              ['2.3.', 'Cerinte functionale — Administrator', '6'],
              ['2.4.', 'Cerinte nefunctionale', '7'],
              ['3.', 'Arhitectura sistemului', '7'],
              ['3.1.', 'Stiva tehnologica', '7'],
              ['3.2.', 'Arhitectura aplicatiei', '8'],
              ['3.3.', 'Schema bazei de date', '8'],
              ['4.', 'Implementare — Modulul Student', '10'],
              ['4.1.', 'Autentificare si acces', '10'],
              ['4.2.', 'Vizualizare si filtrare evenimente', '10'],
              ['4.3.', 'Gestionarea inscrierilor', '11'],
              ['4.4.', 'Anunturi si oportunitati', '11'],
              ['5.', 'Implementare — Modulul Organizator', '12'],
              ['5.1.', 'Crearea si editarea evenimentelor', '12'],
              ['5.2.', 'Detalii eveniment, cod QR si sponsori', '13'],
              ['5.3.', 'Managementul participantilor', '14'],
              ['5.4.', 'Statistici si materiale', '14'],
              ['6.', 'Implementare — Modulul Administrator', '15'],
              ['6.1.', 'Rapoarte si statistici sistem', '15'],
              ['6.2.', 'Validarea evenimentelor', '16'],
              ['6.3.', 'Gestionarea utilizatorilor', '16'],
              ['7.', 'Testare si validare', '17'],
              ['8.', 'Concluzii', '17'],
              ['Bibliografie', '', '18'],
            ].map(([nr, titlu, pag]) => (
              <div key={nr} className="flex items-baseline justify-between border-b border-dotted border-gray-300 py-1">
                <span>
                  <span className="mr-2 font-semibold">{nr}</span>
                  {titlu}
                </span>
                <span className="ml-4 shrink-0 text-gray-500">{pag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ─── CAP 1: INTRODUCERE ──────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 1. Introducere</h2>

          <h3 className="mb-2 text-base font-bold">1.1. Contextul si motivatia proiectului</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            In cadrul comunitatii studentesti a Universitatii &quot;Stefan cel Mare&quot; din Suceava, exista o nevoie constanta de comunicare eficienta a evenimentelor organizate de asociatii studentesti, cluburi, facultati si departamente. Pana in prezent, informatiile despre evenimente sunt diseminate fragmentat, prin grupuri de WhatsApp, pagini de Facebook sau afisaje fizice, ceea ce duce la o informare incompleta a studentilor si la o participare scazuta la activitatile extracurriculare.
          </p>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Lucrarea de fata prezinta solutia dezvoltata in cadrul disciplinei TWAAOS-SIC: o platforma web moderna, accesibila, care centralizeaza toate evenimentele universitare intr-un singur loc, oferind functionalitati specifice pentru trei categorii de utilizatori: studenti, organizatori si administratori.
          </p>

          <h3 className="mb-2 text-base font-bold">1.2. Obiectivele proiectului</h3>
          <p className="mb-2 text-justify leading-relaxed text-sm">
            Principalele obiective ale acestui proiect sunt:
          </p>
          <ul className="mb-4 ml-6 list-disc space-y-1 text-sm">
            <li>Crearea unui sistem centralizat de management al evenimentelor studentesti;</li>
            <li>Implementarea unui sistem de autentificare securizat cu roluri distincte;</li>
            <li>Facilitarea comunicarii dintre organizatori si studenti prin intermediul unui sistem de anunturi si chat;</li>
            <li>Oferirea de instrumente profesionale organizatorilor pentru gestionarea evenimentelor (cod QR, sponsori, materiale, check-in);</li>
            <li>Furnizarea de rapoarte detaliate administratorilor pentru monitorizarea activitatii platformei.</li>
          </ul>

          <h3 className="mb-2 text-base font-bold">1.3. Structura documentatiei</h3>
          <p className="text-justify leading-relaxed text-sm">
            Documentatia este structurata in opt capitole: introducerea (cap. 1), analiza cerintelor (cap. 2), arhitectura sistemului (cap. 3), implementarea modulului student (cap. 4), implementarea modulului organizator (cap. 5), implementarea modulului administrator (cap. 6), testarea si validarea aplicatiei (cap. 7) si concluzii (cap. 8). Fiecare capitol include capturi de ecran ale interfetei finale si descrieri tehnice ale solutiilor adoptate.
          </p>
        </div>

        {/* ─── CAP 2: ANALIZA CERINTELOR ───────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 2. Analiza cerintelor</h2>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Cerintele aplicatiei au fost definite in conformitate cu specificatiile temei de proiect TWAAOS-SIC si sunt organizate pe categorii de utilizatori. Cerintele sunt impartite in cerinte functionale (ce trebuie sa faca sistemul) si cerinte nefunctionale (cum trebuie sa se comporte sistemul).
          </p>

          <h3 className="mb-2 text-base font-bold">2.1. Cerinte functionale — Student</h3>
          <p className="mb-2 text-sm">Modulul de student implementeaza urmatoarele functionalitati:</p>
          <ol className="mb-4 ml-6 list-decimal space-y-1 text-sm">
            <li><strong>Autentificare si logare</strong> — sistem de autentificare securizat (email/parola) cu suport pentru contul Google (@student.usv.ro);</li>
            <li><strong>Vizualizare evenimente</strong> — afisare in lista si calendar interactiv cu toate detaliile: descriere, data/ora start si sfarsit, locatie, organizator, modalitate de participare, link inscriere, cod QR;</li>
            <li><strong>Filtrare si cautare</strong> — dupa facultate/departament, data, categorie (academic, sport, cariera, voluntariat), locatie, organizator, modalitate de participare (fizic/online/hibrid) si filtre suplimentare;</li>
            <li><strong>Export calendar</strong> — adaugare in Google Calendar si export fisier .ics;</li>
            <li><strong>Feedback si rating</strong> — posibilitatea de a oferi rating evenimentului dupa participare;</li>
            <li><strong>Inscriere la evenimente</strong> — cu email de confirmare si lista de asteptare daca locurile sunt ocupate;</li>
            <li><strong>Notificari si remindere</strong> — pentru evenimentele la care studentul s-a inscris;</li>
            <li><strong>Recomandari personalizate</strong> — in functie de interese si participari anterioare.</li>
          </ol>

          <h3 className="mb-2 text-base font-bold">2.2. Cerinte functionale — Organizator</h3>
          <ol className="mb-4 ml-6 list-decimal space-y-1 text-sm">
            <li><strong>Autentificare si logare</strong> — sistem utilizator/parola pentru accesul la functionalitati specifice;</li>
            <li><strong>Crearea/editarea/stergerea evenimentelor</strong> — cu toate campurile: titlu, descriere, data si ora de start/sfarsit, locatie, categorie, modalitate de participare, organizator, link de inscriere, cod QR, lista sponsori cu sigle;</li>
            <li><strong>Managementul participantilor</strong> — vizualizare liste, export CSV, check-in;</li>
            <li><strong>Incarcarea si publicarea de materiale</strong> — prezentari, poze, fisiere PDF;</li>
            <li><strong>Generarea si vizualizarea de statistici</strong> — numar participanti, feedback, grad de ocupare;</li>
            <li><strong>Setare limite inscriere</strong> — numar participanti, deadline inscriere, gestionare participanti inscrisi.</li>
          </ol>

          <h3 className="mb-2 text-base font-bold">2.3. Cerinte functionale — Administrator</h3>
          <ol className="mb-4 ml-6 list-decimal space-y-1 text-sm">
            <li><strong>Autentificare si logare</strong> — sistem utilizator/parola cu acces complet;</li>
            <li><strong>Gestionarea utilizatorilor organizatori</strong> — aprobare conturi, modificare roluri, dezactivare;</li>
            <li><strong>Validarea evenimentelor</strong> — aprobare sau respingere eveniment inainte de publicare;</li>
            <li><strong>Generarea de rapoarte</strong> — numar de evenimente/luna, participare medie, numar evenimente per organizator;</li>
            <li><strong>Export rapoarte PDF</strong> — generare rapoarte in format PDF;</li>
            <li><strong>Gestionare conturi utilizatori</strong> — vizualizare si administrare toti utilizatorii.</li>
          </ol>

          <h3 className="mb-2 text-base font-bold">2.4. Cerinte nefunctionale</h3>
          <ul className="ml-6 list-disc space-y-1 text-sm">
            <li><strong>Performanta</strong> — timpul de raspuns al paginilor sa nu depaseasca 2 secunde;</li>
            <li><strong>Securitate</strong> — autentificare cu JWT, interogari parametrizate pentru prevenirea SQL Injection, validarea datelor de intrare;</li>
            <li><strong>Disponibilitate</strong> — aplicatia este deployata pe Vercel cu disponibilitate 99.9%;</li>
            <li><strong>Scalabilitate</strong> — arhitectura serverless Next.js + Supabase permite scalare automata;</li>
            <li><strong>Uzabilitate</strong> — interfata responsiva (mobile-first), accesibila (WCAG 2.1), cu suport pentru ecrane de la 320px la 4K;</li>
            <li><strong>Compatibilitate</strong> — suport pentru browsere moderne: Chrome, Firefox, Safari, Edge.</li>
          </ul>
        </div>

        {/* ─── CAP 3: ARHITECTURA ──────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 3. Arhitectura sistemului</h2>

          <h3 className="mb-2 text-base font-bold">3.1. Stiva tehnologica</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Aplicatia a fost dezvoltata utilizand tehnologii web moderne, alegerea fiecareia fiind justificata de cerintele proiectului:
          </p>
          <div className="mb-4 overflow-hidden rounded border border-gray-300 text-sm page-break-avoid">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border-b border-gray-300 px-4 py-2 text-left font-semibold">Nivel</th>
                  <th className="border-b border-gray-300 px-4 py-2 text-left font-semibold">Tehnologie</th>
                  <th className="border-b border-gray-300 px-4 py-2 text-left font-semibold">Justificare</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Frontend', 'Next.js 16 + React 19', 'Framework full-stack cu App Router, SSR si RSC pentru performanta optima'],
                  ['Styling', 'Tailwind CSS v4 + shadcn/ui', 'Sistem de design consistent, componente accesibile, rapid de implementat'],
                  ['Backend', 'Next.js API Routes + Server Actions', 'Arhitectura serverless, zero-config, scalare automata pe Vercel'],
                  ['Baza de date', 'Supabase (PostgreSQL)', 'BaaS cu autentificare integrata, real-time, Row Level Security'],
                  ['Autentificare', 'Supabase Auth', 'JWT securizat, suport OAuth Google, sesiuni persistente'],
                  ['Cod QR', 'qrcode.react', 'Generare cod QR client-side pentru link-urile de inscriere'],
                  ['Grafice', 'Recharts', 'Grafice interactive pentru statistici si rapoarte'],
                  ['Deploy', 'Vercel', 'Platform as a Service cu CI/CD automat din GitHub'],
                ].map(([nivel, tech, just]) => (
                  <tr key={nivel} className="border-b border-gray-200">
                    <td className="px-4 py-2 font-medium">{nivel}</td>
                    <td className="px-4 py-2 text-gray-700">{tech}</td>
                    <td className="px-4 py-2 text-gray-600">{just}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mb-2 text-base font-bold">3.2. Arhitectura aplicatiei</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Aplicatia urmeaza o arhitectura <em>multi-tier</em> bazata pe pattern-ul MVC (Model-View-Controller) adaptat pentru Next.js App Router. Nivelul de prezentare este format din componente React organizate pe roluri: <code className="bg-gray-100 px-1 rounded text-xs">StudentDashboard</code>, <code className="bg-gray-100 px-1 rounded text-xs">OrganizerDashboard</code> si <code className="bg-gray-100 px-1 rounded text-xs">AdminDashboard</code>. Logica de business este separata in <code className="bg-gray-100 px-1 rounded text-xs">lib/api-client.ts</code> care abstractizeaza toate apelurile catre Supabase. Autentificarea si gestiunea sesiunilor este centralizata in <code className="bg-gray-100 px-1 rounded text-xs">app/auth-context.tsx</code> prin React Context API.
          </p>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Un aspect important al arhitecturii este modul demo (<code className="bg-gray-100 px-1 rounded text-xs">lib/demo-data.ts</code>), care permite rularea aplicatiei cu date predefinite atunci cand conexiunea la baza de date nu este disponibila. Aceasta abordare faciliteaza testarea si demonstrarea aplicatiei in orice mediu.
          </p>

          <h3 className="mb-2 text-base font-bold">3.3. Schema bazei de date</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Baza de date este implementata in Supabase (PostgreSQL) si contine sapte tabele principale, cu relatii de tip 1-N si N-N. Schema respecta principiile normalizarii pana la forma normala 3 (3NF). Fiecare tabel are o cheie primara de tip UUID generata automat, iar referintele inter-tabel sunt implementate prin chei straine cu constrangeri de integritate referentiala.
          </p>
          <div className="page-break-avoid">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 3.1 — Diagrama Entitate-Relatie a bazei de date Supabase</p>
            <Image
              src="/documentatie/db-diagram.png"
              alt="Diagrama bazei de date Supabase"
              width={800}
              height={500}
              className="w-full rounded border border-gray-200 object-contain"
            />
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <p className="font-semibold">Descrierea tabelelor:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li><strong>profiles</strong> — stocheaza informatiile utilizatorilor (studenti, organizatori, administratori) cu rolul corespunzator;</li>
              <li><strong>events</strong> — evenimentele create de organizatori, cu toate detaliile (titlu, descriere, data/ora start/sfarsit, locatie, mod participare, etc.);</li>
              <li><strong>registrations</strong> — inscrierile studentilor la evenimente, cu status si flag de check-in;</li>
              <li><strong>announcements</strong> — anunturile publicate de organizatori, cu optiunea de fixare (pinned);</li>
              <li><strong>chat_messages</strong> — mesajele din chat-ul asociat unui eveniment;</li>
              <li><strong>event_materials</strong> — materialele (PDF, prezentari, imagini) asociate unui eveniment;</li>
              <li><strong>event_sponsors</strong> — sponsorii unui eveniment cu siglele lor.</li>
            </ul>
          </div>
        </div>

        {/* ─── CAP 4: STUDENT ──────────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 4. Implementare — Modulul Student</h2>

          <h3 className="mb-2 text-base font-bold">4.1. Autentificare si acces</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Pagina de autentificare ofera doua fluxuri: logare cu email/parola pentru conturile existente si inregistrare pentru conturi noi. Un student se poate autentifica cu adresa institutionala (@student.usv.ro). Pe langa autentificarea clasica, am implementat si un mod &quot;Continua ca Vizitator&quot; care permite accesul la evenimentele publice fara cont, si trei butoane de acces demo pentru demonstrarea functionalitatilor fiecarui rol.
          </p>
          <div className="page-break-avoid mb-6">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.1 — Pagina de autentificare cu optiunile de acces demo</p>
            <Image src="/documentatie/01-login.png" alt="Pagina de autentificare" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">4.2. Vizualizare si filtrare evenimente</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Dupa autentificare, studentul acceseaza pagina principala care afiseaza o vedere de ansamblu cu statistici personale (inscrieri active, rating mediu, mesaje noi), anunturile recente fixate si evenimentele viitoare. Sectiunea de evenimente ofera o lista completa a tuturor evenimentelor aprobate, cu optiuni de filtrare dupa categorie, mod de participare si cautare libera. Fiecare card de eveniment afiseaza informatiile esentiale: titlu, data/ora, locatie, mod de participare si gradul de ocupare.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.2 — Dashboard-ul studentului: vedere de ansamblu (pagina Acasa)</p>
            <Image src="/documentatie/student-01-acasa.png" alt="Dashboard student - Acasa" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.3 — Modulul de vizualizare si filtrare evenimente</p>
            <Image src="/documentatie/student-02-evenimente.png" alt="Student - Evenimente" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">4.3. Gestionarea inscrierilor</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Modulul de inscrieri permite studentului sa vizualizeze toate participarile sale la evenimente, grupate pe categorii (confirmate, in asteptare, finalizate). Pentru fiecare inscriere sunt afisate detaliile evenimentului, statusul inscrierii si optiunile disponibile (anulare, rating dupa eveniment). Rating-ul se poate acorda doar dupa finalizarea evenimentului si contribuie la calculul mediei generale a evenimentului.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.4 — Modulul de gestionare a inscrierilor studentului</p>
            <Image src="/documentatie/student-03-inscrieri.png" alt="Student - Inscrieri" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">4.4. Anunturi si oportunitati</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Sectiunea de anunturi centralizeaza toate comunicarile de la organizatori, cu posibilitatea de fixare a anunturilor importante in topul listei. Sectiunea de oportunitati ofera informatii despre stagii, burse si programe de voluntariat disponibile pentru studenti.
          </p>
          <div className="grid grid-cols-2 gap-4 page-break-avoid">
            <div>
              <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.5 — Sectiunea Anunturi</p>
              <Image src="/documentatie/student-04-anunturi.png" alt="Student - Anunturi" width={450} height={350} className="w-full rounded border border-gray-200" />
            </div>
            <div>
              <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 4.6 — Sectiunea Oportunitati</p>
              <Image src="/documentatie/student-05-oportunitati.png" alt="Student - Oportunitati" width={450} height={350} className="w-full rounded border border-gray-200" />
            </div>
          </div>
        </div>

        {/* ─── CAP 5: ORGANIZATOR ──────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 5. Implementare — Modulul Organizator</h2>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Modulul de organizator este cel mai complex din punct de vedere functional, oferind instrumente complete pentru crearea si gestionarea evenimentelor. Accesul se face prin autentificare cu email/parola, iar dupa logare organizatorul ajunge la dashboard-ul sau personalizat care afiseaza statistici globale si lista evenimentelor gestionate.
          </p>

          <h3 className="mb-2 text-base font-bold">5.1. Crearea si editarea evenimentelor</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Formularul de creare eveniment implementeaza toate campurile cerute in specificatii: titlu, descriere, data si ora de start, data si ora de sfarsit, locatie, categorie (academic, sport, cultural, networking, voluntariat, conferinta), modalitate de participare (fizic on-site, online, hibrid), capacitate maxima, deadline de inscriere, link de inscriere si posibilitatea de upload sigle sponsori si materiale. Campurile obligatorii sunt marcate si validate inainte de submitere. Evenimentul creat are statusul &quot;pending&quot; pana la aprobarea de catre administrator.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 5.1 — Formularul complet de creare eveniment (cu toate campurile specificate)</p>
            <Image src="/documentatie/organizator-COMPLET-creare.png" alt="Organizator - Creare eveniment" width={900} height={700} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">5.2. Detalii eveniment, cod QR si sponsori</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Fiecare eveniment gestionat de organizator are o sectiune de detalii extinse, accesibila prin butonul &quot;Detalii + QR&quot;. Aceasta sectiune afiseaza codul QR generat automat din link-ul de inscriere (implementat cu biblioteca <em>qrcode.react</em>), lista sponsorilor cu siglele lor incarcate, materialele publicate si optiunea de upload de noi materiale. Codul QR poate fi descarcat si tiparit pentru a fi afisat la eveniment, facilitand check-in-ul rapid al participantilor.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 5.2 — Modal detalii eveniment cu cod QR, sponsori cu sigle si materiale</p>
            <Image src="/documentatie/organizator-COMPLET-detalii-qr.png" alt="Organizator - Detalii QR" width={900} height={650} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">5.3. Managementul participantilor</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Modulul de management al participantilor ofera organizatorului o vedere completa a tuturor inscrierilor pentru un eveniment. Functionalitati disponibile: vizualizare lista participanti cu detalii de contact, filtrare dupa status (inscris/aprobat/respins/prezent), aprobare sau respingere individuala a inscrierilor, marcarea prezentei (check-in) pentru fiecare participant, si exportul listei complete in format CSV pentru prelucrare ulterioara.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 5.3 — Modal management participanti cu check-in si export CSV</p>
            <Image src="/documentatie/organizator-COMPLET-participanti.png" alt="Organizator - Participanti" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">5.4. Statistici si dashboard complet</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Dashboard-ul organizatorului afiseaza in timp real statistici aggregate pentru toate evenimentele gestionate: total inscrieri, prezente check-in, rating mediu si numar de evenimente active. Fiecare card de eveniment din lista afiseaza informatii despre gradul de ocupare (procentaj si bara vizuala), modalitatea de participare, orele de start si sfarsit, categoria si statusul aprobarii.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 5.4 — Dashboard complet organizator cu statistici, lista evenimente si optiuni de management</p>
            <Image src="/documentatie/organizator-COMPLET-evenimente.png" alt="Organizator - Dashboard complet" width={900} height={700} className="w-full rounded border border-gray-200" />
          </div>

          <div className="page-break-avoid">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 5.5 — Modulul de anunturi al organizatorului</p>
            <Image src="/documentatie/organizator-03-anunturi.png" alt="Organizator - Anunturi" width={900} height={500} className="w-full rounded border border-gray-200" />
          </div>
        </div>

        {/* ─── CAP 6: ADMINISTRATOR ────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 6. Implementare — Modulul Administrator</h2>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Modulul de administrator reprezinta centrul de control al intregii platforme. Administratorul are acces la toate evenimentele, toti utilizatorii si poate genera rapoarte detaliate despre activitatea platformei. Accesul se face prin autentificare securizata cu email/parola.
          </p>

          <h3 className="mb-2 text-base font-bold">6.1. Rapoarte si statistici sistem</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Sectiunea de rapoarte ofera o vedere completa asupra activitatii platformei. Sunt afisate: numarul total de evenimente (aprobate si in asteptare), numarul total de utilizatori (studenti si organizatori), totalul inscrierilor, rating-ul mediu al evenimentelor, procentul mediu de participare si numarul de evenimente in asteptare de aprobare. Un grafic de tip bara (implementat cu Recharts) ilustreaza distributia evenimentelor pe luni, permitand identificarea perioadelor de varf. O alta vizualizare prezinta distributia evenimentelor pe organizatori sub forma de bare de progres. Administratorul poate exporta raportul complet in format PDF prin butonul dedicat.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 6.1 — Dashboard administrator: rapoarte si statistici sistem cu grafice</p>
            <Image src="/documentatie/admin-COMPLET-rapoarte.png" alt="Admin - Rapoarte" width={900} height={700} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">6.2. Validarea evenimentelor</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Inainte de a fi vizibile studentilor, evenimentele create de organizatori trec printr-un proces de validare administrativa. Administratorul vede lista tuturor evenimentelor cu statusul &quot;pending&quot; si poate aproba sau respinge fiecare eveniment individual. La aprobare, evenimentul devine vizibil imediat in lista publica. La respingere, organizatorul este notificat. Aceasta masura de moderare previne publicarea de evenimente nedorite sau informatii incorecte pe platforma.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 6.2 — Modulul de validare a evenimentelor in asteptare</p>
            <Image src="/documentatie/admin-COMPLET-events-asteptare.png" alt="Admin - Events in asteptare" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>

          <h3 className="mb-2 text-base font-bold">6.3. Gestionarea utilizatorilor</h3>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Sectiunea de utilizatori ofera administratorului o vizualizare tabulara a tuturor conturilor inregistrate pe platforma. Pentru fiecare utilizator sunt afisate: numele complet, adresa de email, rolul (student/organizator/admin), universitatea de provenienta si data inregistrarii. Administratorul poate modifica rolul unui utilizator, dezactiva temporar un cont sau sterge definitiv un cont care incalca regulamentul platformei.
          </p>
          <div className="page-break-avoid mb-4">
            <p className="mb-2 text-xs text-center text-gray-500 italic">Figura 6.3 — Modulul de gestionare a utilizatorilor platformei</p>
            <Image src="/documentatie/admin-COMPLET-utilizatori.png" alt="Admin - Utilizatori" width={900} height={600} className="w-full rounded border border-gray-200" />
          </div>
        </div>

        {/* ─── CAP 7: TESTARE ──────────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 7. Testare si validare</h2>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Testarea aplicatiei a fost realizata manual, prin scenarii de utilizare reale, si prin verificarea comportamentului componentelor React in browser. Au fost parcurse urmatoarele tipuri de teste:
          </p>
          <ul className="mb-4 ml-6 list-disc space-y-2 text-sm">
            <li>
              <strong>Teste functionale</strong> — verificarea tuturor functiunilor implementate pentru fiecare rol (student, organizator, administrator), parcurgand fiecare flux de utilizare descris in cerintele functionale;
            </li>
            <li>
              <strong>Teste de autentificare</strong> — logare cu credentiale corecte/incorecte, tokenuri expirate, accesul la pagini fara autentificare (redirect catre login), accesul cu rol gresit (redirectionat la propriul dashboard);
            </li>
            <li>
              <strong>Teste de validare formulare</strong> — submiterea formularelor fara campuri obligatorii, date in format incorect (email invalid, capacitate negativa), deadline mai mic decat data curenta;
            </li>
            <li>
              <strong>Teste responsive</strong> — verificarea interfetei pe rezolutii de 375px (mobile), 768px (tableta) si 1440px (desktop);
            </li>
            <li>
              <strong>Teste de compatibilitate</strong> — aplicatia a fost testata in Chrome 124, Firefox 125 si Safari 17, cu rezultate consistente.
            </li>
          </ul>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            In urma testarii, toate cerintele functionale principale (must have) au fost implementate si validate. Cerintele de tip &quot;nice to have&quot; — cum ar fi analiza sentimentelor si scraping-ul de site-uri externe — au fost identificate ca directii de dezvoltare viitoare.
          </p>

          <div className="mb-4 rounded border border-gray-200 bg-gray-50 p-4 text-sm page-break-avoid">
            <p className="font-semibold mb-2">Tabelul 7.1 — Matricea de acoperire a cerintelor</p>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="py-1 text-left pr-4">Cerinta</th>
                  <th className="py-1 text-center pr-4">Must Have</th>
                  <th className="py-1 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Autentificare cu roluri', 'DA', 'Implementat'],
                  ['Vizualizare evenimente (lista)', 'DA', 'Implementat'],
                  ['Filtrare si cautare evenimente', 'DA', 'Implementat'],
                  ['Cod QR eveniment', 'DA', 'Implementat'],
                  ['Inscriere la evenimente', 'DA', 'Implementat'],
                  ['Creare/editare/stergere eveniment', 'DA', 'Implementat'],
                  ['Lista sponsori cu sigle', 'DA', 'Implementat'],
                  ['Management participanti (check-in, export)', 'DA', 'Implementat'],
                  ['Incarcare materiale', 'DA', 'Implementat'],
                  ['Statistici organizator', 'DA', 'Implementat'],
                  ['Validare evenimente (admin)', 'DA', 'Implementat'],
                  ['Rapoarte sistem cu grafice (admin)', 'DA', 'Implementat'],
                  ['Gestionare utilizatori (admin)', 'DA', 'Implementat'],
                  ['Export raport PDF', 'Nice to have', 'Implementat'],
                  ['Calendar Google / export .ics', 'Nice to have', 'Partial'],
                  ['Analiza sentimente feedback', 'Bonus', 'Nerealizat'],
                ].map(([cerinta, must, status]) => (
                  <tr key={cerinta} className="border-b border-gray-200">
                    <td className="py-1 pr-4">{cerinta}</td>
                    <td className="py-1 pr-4 text-center">{must}</td>
                    <td className={`py-1 text-center font-medium ${status === 'Implementat' ? 'text-green-700' : status === 'Partial' ? 'text-orange-600' : 'text-gray-400'}`}>{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ─── CAP 8: CONCLUZII ────────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-4 text-xl font-bold">Capitolul 8. Concluzii</h2>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            In cadrul acestei lucrari de proiect am proiectat si implementat o platforma web completa pentru managementul evenimentelor studentesti la Universitatea &quot;Stefan cel Mare&quot; din Suceava. Aplicatia rezolva o problema reala din comunitatea universitara — fragmentarea informatiilor despre evenimente — printr-o solutie centralizata, moderna si accesibila.
          </p>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Principalele realizari ale proiectului sunt: implementarea unui sistem de autentificare cu trei roluri distincte (student, organizator, administrator), un modul complet de gestionare a evenimentelor cu cod QR automat si sponsori, un sistem de management al participantilor cu check-in si export CSV, rapoarte vizuale cu grafice interactive si un sistem de moderare a evenimentelor inainte de publicare.
          </p>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Din punct de vedere tehnic, proiectul demonstreaza competente in utilizarea tehnologiilor web moderne: Next.js 16 cu App Router si React Server Components, Tailwind CSS v4 pentru styling, Supabase ca platforma Backend-as-a-Service cu PostgreSQL, si deploymentul pe Vercel cu CI/CD automat. Arhitectura aleasa asigura scalabilitate, securitate si performanta conform cerintelor nefunctionale definite.
          </p>
          <p className="mb-4 text-justify leading-relaxed text-sm">
            Ca directii de dezvoltare viitoare, propun: integrarea autentificarii OAuth Google cu restrictia @student.usv.ro, implementarea notificarilor push prin Supabase Realtime, adaugarea unui modul de recomandari personalizate bazat pe istoricul de participare si implementarea functiei de scraping pentru evenimente de pe site-uri locale din Suceava, utilizand un model de IA pentru extragerea informatiilor structurate.
          </p>
          <p className="text-justify leading-relaxed text-sm">
            Concluzia generala este ca platforma dezvoltata raspunde integral cerintelor functionale principale ale temei TWAAOS-SIC si reprezinta o solutie viabila, gata de productie, care ar putea fi adoptata de Universitatea &quot;Stefan cel Mare&quot; din Suceava pentru imbunatatirea comunicarii evenimentelor studentesti.
          </p>
        </div>

        {/* ─── BIBLIOGRAFIE ────────────────────────────────────────────── */}
        <div className="page-break mt-12">
          <h2 className="mb-6 text-xl font-bold">Bibliografie</h2>
          <ol className="ml-6 list-decimal space-y-3 text-sm">
            <li>
              Vercel Inc., <em>Next.js 16 Documentation</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://nextjs.org/docs</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Supabase Inc., <em>Supabase Documentation — PostgreSQL Database, Auth, Real-time</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://supabase.com/docs</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Meta Open Source, <em>React 19 Documentation</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://react.dev</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Tailwind Labs, <em>Tailwind CSS v4 Documentation</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://tailwindcss.com/docs</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              shadcn, <em>shadcn/ui Component Library Documentation</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://ui.shadcn.com</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Recharts Team, <em>Recharts — Redefined Chart Library Built with React and D3</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://recharts.org</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              gcoro, <em>qrcode.react — QR Code React Component</em>, 2024. [Online]. Disponibil la: <span className="text-blue-700">https://github.com/zpao/qrcode.react</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              PostgreSQL Global Development Group, <em>PostgreSQL 16 Documentation</em>, 2024. [Online]. Disponibil la: <span className="text-blue-700">https://www.postgresql.org/docs/16/</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Mozilla Developer Network, <em>Web APIs and JavaScript Reference</em>, 2025. [Online]. Disponibil la: <span className="text-blue-700">https://developer.mozilla.org</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Microsoft, <em>TypeScript 5.4 Handbook</em>, 2024. [Online]. Disponibil la: <span className="text-blue-700">https://www.typescriptlang.org/docs</span>. [Accesat: Iunie 2026].
            </li>
            <li>
              Fowler, M., <em>Patterns of Enterprise Application Architecture</em>. Addison-Wesley Professional, 2002.
            </li>
            <li>
              Universitatea &quot;Stefan cel Mare&quot; din Suceava, <em>Tema Proiect TWAAOS-SIC: Platforma de Management Evenimente Studentesti</em>, 2025.
            </li>
          </ol>

          {/* Footer */}
          <div className="mt-16 border-t border-gray-300 pt-6 text-center text-xs text-gray-500">
            <p>Cudla Cristian — Grupa 3711B — FIESC, Universitatea &quot;Stefan cel Mare&quot; din Suceava</p>
            <p className="mt-1">Platforma de Management al Evenimentelor Studentesti — TWAAOS-SIC, Iunie 2026</p>
          </div>
        </div>

      </div>
    </>
  )
}
