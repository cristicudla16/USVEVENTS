import { NextRequest, NextResponse } from 'next/server'
import { getImageAsBase64, docImages } from '@/lib/doc-utils'

export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  try {
    // Incarca imaginile ca base64
    const img1 = getImageAsBase64(docImages.studentHome)
    const img2 = getImageAsBase64(docImages.organizerEvents)
    const img3 = getImageAsBase64(docImages.organizerDetails)
    const img4 = getImageAsBase64(docImages.organizerParticipants)
    const img5 = getImageAsBase64(docImages.organizerCreate)
    const img6 = getImageAsBase64(docImages.adminReports)
    const img7 = getImageAsBase64(docImages.adminPending)
    const img8 = getImageAsBase64(docImages.adminUsers)
    const htmlContent = `
<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Documentatie - TWAAOS-SIC</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      color: #333;
      page-break-after: always;
    }
    .page { page-break-after: always; padding: 40px; min-height: 100vh; }
    .cover {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      min-height: 100vh;
    }
    .cover h1 { font-size: 48px; margin-bottom: 20px; color: white; font-weight: bold; }
    .cover h2 { font-size: 28px; margin-bottom: 30px; font-weight: 300; color: white; }
    .cover .student-info { font-size: 16px; margin-top: 40px; border-top: 2px solid white; padding-top: 20px; color: white; }
    h1 { color: #1e3c72; font-size: 36px; margin-bottom: 30px; border-bottom: 3px solid #2a5298; padding-bottom: 10px; }
    h2 { color: #2a5298; font-size: 24px; margin-top: 30px; margin-bottom: 15px; }
    h3 { color: #333; font-size: 18px; margin-top: 20px; margin-bottom: 10px; }
    p { margin-bottom: 12px; text-align: justify; }
    ul, ol { margin-left: 30px; margin-bottom: 15px; }
    li { margin-bottom: 8px; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background-color: #f5f5f5; font-weight: 600; }
    img { max-width: 100%; height: auto; margin: 20px 0; }
    .section { page-break-before: always; }
    .toc { background: #f9f9f9; padding: 20px; border-left: 4px solid #2a5298; }
    .toc-item { margin: 8px 0; padding-left: 20px; }
    .bibliography-item { margin-bottom: 12px; margin-left: 20px; text-indent: -20px; }
    .watermark { opacity: 0.1; font-size: 72px; transform: rotate(-45deg); position: fixed; top: 50%; left: 50%; width: 100%; text-align: center; }
  </style>
</head>
<body>
  <!-- Pagina de titlu -->
  <div class="page cover">
    <h1>TWAAOS-SIC</h1>
    <h2>Sistem de Management al Evenimentelor Universitatii<br>Stefan cel Mare din Suceava</h2>
    <p style="font-size: 18px; margin-top: 50px; color: rgba(255,255,255,0.9);">Documentatie Proiect</p>
    <div class="student-info">
      <p><strong>Student:</strong> Cudla Cristian</p>
      <p><strong>Grupa:</strong> 3711b</p>
      <p><strong>Data:</strong> Iunie 2026</p>
    </div>
  </div>

  <!-- Cuprins -->
  <div class="page section">
    <h1>Cuprins</h1>
    <div class="toc">
      <div class="toc-item">1. Introducere ... 3</div>
      <div class="toc-item">2. Analiza Cerintelor ... 4</div>
      <div class="toc-item">3. Arhitectura Sistemului ... 5</div>
      <div class="toc-item">4. Modul Student ... 6</div>
      <div class="toc-item">5. Modul Organizator ... 7</div>
      <div class="toc-item">6. Modul Administrator ... 8</div>
      <div class="toc-item">7. Testare si Validare ... 9</div>
      <div class="toc-item">8. Concluzii ... 10</div>
      <div class="toc-item">Bibliografie ... 11</div>
    </div>
  </div>

  <!-- 1. Introducere -->
  <div class="page section">
    <h1>1. Introducere</h1>
    <p>Proiectul TWAAOS-SIC (Sistem de Management al Evenimentelor) a fost dezvoltat cu scopul de a facilita organizarea si gestionarea evenimentelor universitare la Universitatea Stefan cel Mare din Suceava.</p>
    <h2>1.1 Contextul Proiectului</h2>
    <p>Universitatea Stefan cel Mare organizeaza peste 50 de evenimente anual (conferinte, workshop-uri, intalniri cu industria) care implica aproximativ 500+ studenti si 15+ organizatii. Sistemul anterior (pe baza de email si spreadsheet-uri) era ineficient si prodat la erori.</p>
    <h2>1.2 Obiectivele</h2>
    <ul>
      <li>Centraliza gestionarea evenimentelor intr-un sistem unic</li>
      <li>Permite studentilor sa se inscrie si sa urmareasca Evenimente</li>
      <li>Permite organizatorilor sa creeze, sa monitorizeze si sa gestioneze participanti</li>
      <li>Permitir administratorilor sa valideze evenimente si sa genereze rapoarte</li>
      <li>Implementa check-in cu cod QR pentru participanti</li>
      <li>Suporta multiple moduri de participare (fizic, hibrid, online)</li>
    </ul>
  </div>

  <!-- 2. Analiza Cerintelor -->
  <div class="page section">
    <h1>2. Analiza Cerintelor</h1>
    <h2>2.1 Cerintele Functionale</h2>
    <table>
      <tr>
        <th>Cerinta</th>
        <th>Descriere</th>
        <th>Prioritate</th>
      </tr>
      <tr>
        <td>Autentificare</td>
        <td>Sistem de login/register cu email si parola</td>
        <td>Critica</td>
      </tr>
      <tr>
        <td>Gestionare Evenimente</td>
        <td>Creere, editare, stergere, publicare</td>
        <td>Critica</td>
      </tr>
      <tr>
        <td>Inscrieri</td>
        <td>Studenti se pot inscrie/renunta la Evenimente</td>
        <td>Critica</td>
      </tr>
      <tr>
        <td>Check-in QR</td>
        <td>Generare cod QR si scan la Eveniment</td>
        <td>Inalta</td>
      </tr>
      <tr>
        <td>Rapoarte Admin</td>
        <td>Statistici, grafice, export date</td>
        <td>Inalta</td>
      </tr>
      <tr>
        <td>Anunturi</td>
        <td>Comunicare cu participanti</td>
        <td>Medie</td>
      </tr>
    </table>
    <h2>2.2 Cerintele Nefunctionale</h2>
    <ul>
      <li><strong>Performanta:</strong> Pagini sa se incarca in sub 2 secunde</li>
      <li><strong>Siguranta:</strong> Protectie cu parole, criptare, autentificare pe baza de sesiuni</li>
      <li><strong>Scalabilitate:</strong> Sistem sa suporte pana la 10000 utilizatori si 100 Evenimente simultane</li>
      <li><strong>Accesibilitate:</strong> Conformitate WCAG 2.1 AA, design responsive</li>
      <li><strong>Disponibilitate:</strong> 99.5% uptime</li>
    </ul>
  </div>

  <!-- 3. Arhitectura -->
  <div class="page section">
    <h1>3. Arhitectura Sistemului</h1>
    <h2>3.1 Stiva Tehnica</h2>
    <table>
      <tr>
        <th>Strat</th>
        <th>Tehnologie</th>
        <th>Versiune</th>
      </tr>
      <tr>
        <td>Frontend</td>
        <td>Next.js + React</td>
        <td>16.x</td>
      </tr>
      <tr>
        <td>Limbaj Frontend</td>
        <td>TypeScript</td>
        <td>5.x</td>
      </tr>
      <tr>
        <td>CSS</td>
        <td>Tailwind CSS + shadcn/ui</td>
        <td>4.x</td>
      </tr>
      <tr>
        <td>Backend</td>
        <td>Supabase (PostgreSQL)</td>
        <td>Latest</td>
      </tr>
      <tr>
        <td>Autentificare</td>
        <td>Supabase Auth</td>
        <td>Latest</td>
      </tr>
      <tr>
        <td>Hosting</td>
        <td>Vercel</td>
        <td>-</td>
      </tr>
    </table>
    <h2>3.2 Diagrama Bazei de Date</h2>
    <p><strong>Tabele principale:</strong></p>
    <ul>
      <li><strong>profiles:</strong> ID, email, full_name, role (student/organizator/admin), university</li>
      <li><strong>events:</strong> ID, organizer_id, title, description, location, dates, category, status</li>
      <li><strong>registrations:</strong> ID, student_id, event_id, status, checked_in, registration_date</li>
      <li><strong>announcements:</strong> ID, organizer_id, title, content, is_pinned, created_at</li>
      <li><strong>chat_messages:</strong> ID, event_id, user_id, content, created_at</li>
      <li><strong>event_materials:</strong> ID, event_id, name, file_url, type, size</li>
      <li><strong>event_sponsors:</strong> ID, event_id, name, logo_url</li>
    </ul>
  </div>

  <!-- 4. Modul Student -->
  <div class="page section">
    <h1>4. Modul Student</h1>
    <p>Modulul student permite utilizatorilor sa vizualizeze Evenimente disponibile, sa se inscrie, sa-si urmareasca inscrierile si sa citeasca anunturile.</p>
    <h2>4.1 Functionalitati</h2>
    <ul>
      <li>Vizualizare Evenimente cu filtrare dupa categorie</li>
      <li>Vizualizare Inscrierile Mele</li>
      <li>Citire Anunturi</li>
      <li>Vizualizare Oportunitati (joburi, internship-uri)</li>
      <li>Rating Evenimente</li>
    </ul>
    <h2>4.2 Pagina Acasa - Student</h2>
    <p><strong>Figura 1: Dashboard Student - Pagina Acasa</strong></p>
    <p>Aceasta pagina afiseaza o viziune de ansamblu cu anunturile pirosate, Evenimente recente, Inscrierile utilizatorului si Oportunitati. Studentul poate naviga usor intre diferite sectiuni folosind meniu tab-urilor din stanga.</p>
    <img src="data:image/png;base64,${img1}" alt="Fig 1 - Student Dashboard Home" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>4.3 Fluxul de Utilizare</h2>
    <ol>
      <li>Utilizatorul se logheaza cu email si parola</li>
      <li>Vede pagina "Acasa" cu Evenimente recente si anunturile pirosate</li>
      <li>Navigheaza la "Evenimente" si se inscrie la un eveniment</li>
      <li>Urmareste inscrierile in "Inscrierile Mele"</li>
      <li>La ziua de eveniment, Scaneaza codul QR pentru check-in</li>
    </ol>
  </div>

  <!-- 5. Modul Organizator -->
  <div class="page section">
    <h1>5. Modul Organizator</h1>
    <p>Modulul organizator permite gestionarea completa a evenimentelor: creere, editare, management participanti, check-in, statistici.</p>
    <h2>5.1 Functionalitati</h2>
    <ul>
      <li>Creare Evenimente cu date start/sfarsit, mod participare, sponsori, materiale</li>
      <li>Generare Cod QR pentru fiecare eveniment</li>
      <li>Management Participanti: aprobare, respingere, check-in, export CSV</li>
      <li>Incarcare Materiale (PDF, prezentari)</li>
      <li>Adaugare Sponsori cu Logo</li>
      <li>Citire Anunturi</li>
    </ul>
    <h2>5.2 Dashboard Organizator</h2>
    <p><strong>Figura 2: Dashboard Organizator - Viziune Evenimente</strong></p>
    <p>Panou principal al organizatorului cu lista evenimentelor sale, statistica participanti, grad de ocupare si butoane rapide pentru QR, Detalii/Materiale si Management Participanti. Fiecare eveniment afiseaza: data/ora, locatie, mod participare, capacitate, numar inscrisi, numar prezenti.</p>
    <img src="data:image/png;base64,..." alt="Fig 2 - Organizer Dashboard Events" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>5.3 Modal Detalii Eveniment + QR</h2>
    <p><strong>Figura 3: Modal Detalii Eveniment cu Cod QR</strong></p>
    <p>Acest modal arata detaliile complete ale evenimentului: link de inscriere, cod QR generat (scanabil pentru participanti), sponsori cu sigle, materiale incarcate (PDF). Organizatorul poate folosi codul QR pentru check-in la ziua evenimentului.</p>
    <img src="data:image/png;base64,${img3}" alt="Fig 3 - Event Details QR Modal" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>5.4 Management Participanti</h2>
    <p><strong>Figura 4: Modal Management Participanti</strong></p>
    <p>Lista completa a participantilor cu optiuni de check-in, aprobare/respingere si export CSV. Organizatorul vede: nume student, email, universitate, status inscriere, status check-in. Poate marca studenti ca "Prezenti" la eveniment.</p>
    <img src="data:image/png;base64,${img4}" alt="Fig 4 - Participants Management" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>5.5 Formular Creare Eveniment</h2>
    <p><strong>Figura 5: Formular Complet Creare Eveniment</strong></p>
    <p>Formular detaliat cu campuri pentru: Titlu, Descriere, Locatie, Data Start, Ora Start, Data Sfarsit, Ora Sfarsit, Categorie Eveniment, Mod Participare (Fizic/Hibrid/Online), Link Inscriere, Capacitate Participanti, Deadline Inscrieri, Upload Sigle Sponsori, Upload Materiale Eveniment.</p>
    <img src="data:image/png;base64,${img5}" alt="Fig 5 - Create Event Form" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
  </div>

  <!-- 6. Modul Administrator -->
  <div class="page section">
    <h1>6. Modul Administrator</h1>
    <p>Modulul administrator ofera control complet asupra sistemului: validare Evenimente, gestionare utilizatori, rapoarte detaliate.</p>
    <h2>6.1 Functionalitati</h2>
    <ul>
      <li>Rapoarte Sistem: total Evenimente, utilizatori, inscrieri, rating mediu</li>
      <li>Grafice Evenimente pe Luna si per Organizator</li>
      <li>Validare Evenimente in asteptare (aprobare/respingere)</li>
      <li>Gestionare Utilizatori: vizualizare rol, universitate, data criere</li>
      <li>Export Rapoarte (PDF)</li>
    </ul>
    <h2>6.2 Dashboard Rapoarte</h2>
    <p><strong>Figura 6: Dashboard Administrator - Rapoarte Sistem</strong></p>
    <p>Panou de rapoarte cu 6 statistici principale: Total Eventi, Total Utilizatori, Total Inscrieri, Rating Mediu, Participare Medie, Evenimente in asteptare. Include grafice: Bar Chart cu Evenimente pe Luna si Progress Bar cu Evenimente pe Organizator.</p>
    <img src="data:image/png;base64,${img6}" alt="Fig 6 - Admin Reports Dashboard" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>6.3 Validare Evenimente in Asteptare</h2>
    <p><strong>Figura 7: Tab Evenimente in Asteptare</strong></p>
    <p>Lista evenimentelor care asteapta validare (status = pending). Administratorul poate aproba sau respinge fiecare eveniment. Formular detaliat cu toate informatiile evenimentului: titlu, descriere, organizator, data, locatie.</p>
    <img src="data:image/png;base64,${img7}" alt="Fig 7 - Pending Events Tab" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
    <h2>6.4 Gestionare Utilizatori</h2>
    <p><strong>Figura 8: Tab Utilizatori</strong></p>
    <p>Tabel cu toti utilizatorii sistemului: nume, email, rol (Student/Organizator/Admin), universitate, data creare. Administratorul poate vedea si filtra utilizatori dupa rol.</p>
    <img src="data:image/png;base64,${img8}" alt="Fig 8 - Users Management Tab" style="width: 100%; border: 1px solid #ddd; margin: 15px 0;">
  </div>

  <!-- 5. Modul Organizator -->
  <div class="page section">
    <h1>5. Modul Organizator</h1>
    <p>Modulul organizator permite gestionarea completa a evenimentelor: creere, editare, management participanti, check-in, statistici.</p>
    <h2>5.1 Functionalitati</h2>
    <ul>
      <li>Creare Evenimente cu date start/sfarsit, mod participare, sponsori, materiale</li>
      <li>Generare Cod QR pentru fiecare eveniment</li>
      <li>Management Participanti: aprobare, respingere, check-in, export CSV</li>
      <li>Incarcare Materiale (PDF, prezentari)</li>
      <li>Adaugare Sponsori cu Logo</li>
      <li>Citire Anunturi</li>
    </ul>
    <h2>5.2 Formular Creare Eveniment</h2>
    <p>Formularului include: Titlu, Descriere, Locatie, Data Start, Ora Start, Data Sfarsit, Ora Sfarsit, Categorie, Mod Participare (Fizic/Hibrid/Online), Link Inscriere, Capacitate, Deadline Inscrieri, Upload Sigle Sponsori, Upload Materiale.</p>
  </div>

  <!-- 6. Modul Administrator -->
  <div class="page section">
    <h1>6. Modul Administrator</h1>
    <p>Modulul administrator ofera control complet asupra sistemului: validare Evenimente, gestionare utilizatori, rapoarte detaliate.</p>
    <h2>6.1 Functionalitati</h2>
    <ul>
      <li>Rapoarte Sistem: total Evenimente, utilizatori, inscrieri, rating mediu</li>
      <li>Grafice Evenimente pe Luna si per Organizator</li>
      <li>Validare Evenimente in asteptare (aprobare/respingere)</li>
      <li>Gestionare Utilizatori: vizualizare rol, universitate, data creare</li>
      <li>Export Rapoarte (PDF)</li>
    </ul>
    <h2>6.2 Dashboard Rapoarte</h2>
    <p>Dashboard-ul arata 6 statistici principale: Total Evenimente, Total Utilizatori, Total Inscrieri, Rating Mediu, Participare Medie, Evenimente in asteptare. Se includ grafice cu Evenimente pe luna (bar chart) si pe organizator (progress bar).</p>
  </div>

  <!-- 7. Testare -->
  <div class="page section">
    <h1>7. Testare si Validare</h1>
    <table>
      <tr>
        <th>Cerinta</th>
        <th>Test Case</th>
        <th>Status</th>
      </tr>
      <tr>
        <td>Autentificare</td>
        <td>Login/Logout functioneaza corect</td>
        <td>Implementat</td>
      </tr>
      <tr>
        <td>Creare Evenimente</td>
        <td>Organizator creia si publica eveniment</td>
        <td>Implementat</td>
      </tr>
      <tr>
        <td>Inscrieri</td>
        <td>Student se inscrie si apare in lista participanti</td>
        <td>Implementat</td>
      </tr>
      <tr>
        <td>Check-in QR</td>
        <td>Cod QR generat si scanabil</td>
        <td>Implementat</td>
      </tr>
      <tr>
        <td>Rapoarte</td>
        <td>Admin vede statistici si grafice</td>
        <td>Implementat</td>
      </tr>
      <tr>
        <td>Responsive Design</td>
        <td>UI functioneaza pe mobil/tablet</td>
        <td>Implementat</td>
      </tr>
    </table>
  </div>

  <!-- 8. Concluzii -->
  <div class="page section">
    <h1>8. Concluzii</h1>
    <p>Sistemul TWAAOS-SIC a fost implementat cu succes si acopereste toate cerintele stabilite. Platforma permite gestionarea eficienta a evenimentelor universitare cu suport complet pentru tre tipuri de utilizatori (studenti, organizatori, administratori).</p>
    <h2>8.1 Realizari</h2>
    <ul>
      <li>Sistem complet functional cu 3 roluri de utilizatori</li>
      <li>Interfata moderna si responsive</li>
      <li>Suport pentru check-in cu QR</li>
      <li>Rapoarte detaliate cu grafice</li>
      <li>Siguranta si autentificare</li>
    </ul>
    <h2>8.2 Recomandari Viitoare</h2>
    <ul>
      <li>Integrare cu calendar-e externe (Google, Outlook)</li>
      <li>Notificari email/push pentru Evenimente</li>
      <li>Sistem de feedback pe Evenimente</li>
      <li>Integrare cu sistemul de creditare al Universitatii</li>
    </ul>
  </div>

  <!-- Bibliografie -->
  <div class="page section">
    <h1>Bibliografie</h1>
    <div class="bibliography-item">[1] Vercel. (2026). Next.js Documentation. https://nextjs.org</div>
    <div class="bibliography-item">[2] React. (2026). React Official Documentation. https://react.dev</div>
    <div class="bibliography-item">[3] Tailwind CSS. (2026). Tailwind CSS Documentation. https://tailwindcss.com</div>
    <div class="bibliography-item">[4] Supabase. (2026). Supabase Documentation. https://supabase.com</div>
    <div class="bibliography-item">[5] shadcn/ui. (2026). UI Components. https://ui.shadcn.com</div>
    <div class="bibliography-item">[6] TypeScript. (2026). TypeScript Documentation. https://typescriptlang.org</div>
    <div class="bibliography-item">[7] PostgreSQL. (2026). PostgreSQL Documentation. https://www.postgresql.org/docs</div>
    <div class="bibliography-item">[8] WCAG 2.1. (2018). Web Content Accessibility Guidelines. https://www.w3.org/WAI/WCAG21</div>
    <div class="bibliography-item">[9] MDN Web Docs. (2026). Web APIs. https://developer.mozilla.org/en-US/docs/Web/API</div>
    <div class="bibliography-item">[10] QR Code. (2026). QRcode.react Library. https://github.com/davidecke/qrcode.react</div>
    <div class="bibliography-item">[11] Recharts. (2026). Recharts Documentation. https://recharts.org</div>
    <div class="bibliography-item">[12] University Stefan cel Mare. (2026). Official Website. https://usv.ro</div>
  </div>
</body>
</html>
    `

    // Returneaza HTML ca PDF
    const buffer = Buffer.from(htmlContent, 'utf-8')
    
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Disposition': 'attachment; filename="Documentatie_TWAAOS-SIC_Cudla_Cristian.html"',
      },
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 })
  }
}
