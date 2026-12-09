---
hide:
  - navigation
  - toc
---

<div class="portfolio-project" markdown="1">

<div class="project-header" markdown="1">

![Ilustracja projektu](../assets/portfolio/forecast.webp){ .project-thumb }

<div class="project-heading" markdown="1">

# Forecast & Sprzedaż (F&S)

System wspomagania decyzji operacyjnych (DSS)

</div>
<div class="project-header-status" markdown="1">

**Częściowo wykorzystywany w praktyce**

Prototyp demonstracyjny · 02.12.2026

</div>
</div>

<div class="project-overview" id="mapa-projektu" markdown="1">
<div class="project-nav-column">
<a class="project-nav-tile" href="#cel"><strong>Cel i wartość biznesowa</strong><span>Problem i odbiorcy rozwiązania</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rola"><strong>Moja rola i odpowiedzialność</strong><span>Decyzje, wymagania i współpraca z AI</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rezultaty"><strong>Rezultaty</strong><span>Prototyp, testy i stan realizacji</span><span class="tile-more">Rozwiń opis</span></a>
</div>
<figure class="project-map" markdown="1">

[![Mapa procesu Forecast i Sprzedaż](../mapy/forecast_sprzedaz.png)](../mapy/forecast_sprzedaz.png)

<figcaption>Mapa koncepcji procesu · kliknij, aby powiększyć</figcaption>
</figure>
<div class="project-nav-column">
<a class="project-nav-tile" href="#architektura"><strong>Architektura i technologie</strong><span>Dane, przepływ i zastosowanie AI</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#metodyka"><strong>Metodyka i dowody kompetencji</strong><span>Walidacja, testy i konkretne dowody</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rozwoj"><strong>Ograniczenia i rozwój</strong><span>Ryzyka i kolejne etapy</span><span class="tile-more">Rozwiń opis</span></a>
</div>
</div>

## Szczegóły projektu

<details class="project-detail" id="cel" markdown="1">
<summary>Cel i wartość biznesowa</summary>

## 1. Cel i wartość biznesowa

**Obszar:** analityka danych, planowanie sprzedaży, zakupów i produkcji, systemy wspomagania decyzji (DSS).

**Status:** działający prototyp demonstracyjny; rozwój i stabilizacja mechanizmów planowania kroczącego. Stan udokumentowany na 02.12.2026. Nie jest to wdrożony system przedsiębiorstwa.

**Charakter projektu:** indywidualny, realizowany z wykorzystaniem AI i konsultowany z przedstawicielami obszarów biznesowych.

Projekt zainicjowałem w odpowiedzi na problem rozproszonych danych oraz niewystarczającej koordynacji sprzedaży, zakupów, magazynu i produkcji. Sezonowe wahania popytu utrudniają odpowiednio wczesne zabezpieczenie surowców, przygotowanie zapasów i dostosowanie zasobów produkcyjnych.

Moim celem jest stworzenie systemu, który na podstawie prognozy i zaakceptowanego planu sprzedaży pozwoli ocenić gotowość operacyjną przedsiębiorstwa z kilkumiesięcznym wyprzedzeniem. Odbiorcami rozwiązania są osoby odpowiedzialne za sprzedaż, zakupy, produkcję, magazyn, obsługę klienta i controlling.

Pilotaż obejmuje blachę płaską. Docelowo system ma wspierać zarówno produkcję na magazyn (MTS), jak i produkcję pod zamówienia klientów (MTO). Powinien identyfikować potencjalne niedobory surowców, przeciążenia maszyn, niedobory pracowników oraz możliwości selektywnego budowania zapasów przed sezonem. Nadrzędną wartością jest poprawa współpracy działów i wyniku ekonomicznego całego przedsiębiorstwa, a nie maksymalizacja efektywności pojedynczego obszaru.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rola" markdown="1">
<summary>Moja rola i odpowiedzialność</summary>

## 2. Moja rola i odpowiedzialność

Jako inicjator i właściciel biznesowy projektu odpowiadam za określenie problemu, zakres pilotażu, reguły operacyjne, priorytety rozwoju oraz akceptację zmian. Wykorzystuję doświadczenie zarządcze i produkcyjne do identyfikacji zależności między sprzedażą, zapasami materiałowymi i wykorzystaniem zasobów.

Projektowałem przepływ informacji DS–DZ–DP, zasady mapowania wyrobów na surowce, sposób prezentacji wyników oraz mechanizmy korekt biznesowych. Ustaliłem rozdzielenie prognozy systemowej od zatwierdzonego planu i zaproponowałem stabilizację pierwszych trzech miesięcy horyzontu z uwagi na czas dostaw surowców.

W realizacji technicznej korzystam z ChatGPT jako partnera analitycznego i projektowego, a z Codex jako narzędzia implementacji i testowania uzgodnionych zmian. Definiuję wymagania, oceniam raporty testowe i wykonuję odbiór użytkowy. Nie przypisuję sobie samodzielnego napisania całego kodu. Pozyskałem również opinię z perspektywy controllingu, uwzględniającą trafność prognoz, jakość danych i ekonomiczne konsekwencje planowania.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rezultaty" markdown="1">
<summary>Rezultaty</summary>

## 6. Rezultaty

**Wykorzystanie w praktyce:** część produkcyjna wspiera planowanie cięcia i weryfikację stanów magazynowych.

**47 miesięcy historii · 5 miesięcy prognozy · model planowania 3+2**

Zrealizowano demonstracyjny przepływ analiz DS, DZ i DP oraz raport Power BI. Rozbudowano historię sprzedaży do 47 miesięcy, przygotowano powtarzalny importer, dynamiczny pięciomiesięczny horyzont i zapis dwóch wersji forecastu w SQLite.

Mechanizm miesięcznego planu DS w modelu 3+2 przeszedł testy na kopiach bazy. W bazie roboczej zapisano pierwszą propozycję, a użytkownik otrzymał arkusz umożliwiający miesięczne korekty i uzasadnienia. Propozycja pozostaje niezatwierdzona; nowy mechanizm nie zasila jeszcze DZ, DP ani Power BI.

Raporty Codex potwierdziły zaliczenie 6 testów importera, 8 testów okresów forecastu, 10 testów wersjonowania prognoz i 13 testów planu DS po zmianie jego układu. Są to wyniki raportowane w kolejnych etapach, nie niezależny audyt ani potwierdzenie pełnej poprawności procesu.

Wykryta niespójność korekt między DS i DZ doprowadziła do decyzji o oddzieleniu forecastu od obowiązującego planu. Nie potwierdzono jeszcze jej usunięcia. Poprawiony arkusz DS przeszedł odbiór użytkowy. Nie wykazano dotąd mierzalnych oszczędności finansowych ani poprawy terminowości dostaw.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="architektura" markdown="1">
<summary>Architektura i technologie</summary>

## 3. Architektura rozwiązania

Architektura obejmuje dane źródłowe, warstwę obliczeniową, bazę SQLite, arkusze obsługujące decyzje oraz raporty Power BI. Przepływ biznesowy przedstawia się następująco:

*Schemat logiczny procesu – nie oznacza pełnej integracji systemowej.*

```mermaid
flowchart TD
    A[Historia sprzedaży] --> B[Forecast]
    B --> C[DS: propozycja i decyzja]
    C -.-> D[DZ: potrzeby materiałowe]
    C -.-> E[DP: potrzeby produkcyjne]
    D --> F[Power BI: analiza]
    E --> F
```

DS oznacza obszar sprzedaży, DZ zakupów, a DP produkcji. W prototypie zakupowym prognoza jest agregowana do grup materiałowych i porównywana ze stanem kręgów. Produkcja wykorzystuje dane o wyrobach, zapasach, przypisaniu maszyn, rodzaju folii i parametrach cięcia. Nie wszystkie zależności są jeszcze automatycznie zintegrowane.

Historia sprzedaży jest przechowywana według klucza rok–miesiąc–indeks–jednostka miary. Słownik indeksów i mapowanie umożliwiają powiązanie wyrobów z materiałem. Jednostki pozostają rozdzielone, a przeliczenia powierzchni na masę wykorzystują parametry fizyczne materiału.

Rozbudowa SQLite objęła identyfikatory cykli prognoz, miesięczne wartości forecastu oraz wersjonowane plany DS na poziomie grup i powiązanych wyrobów. Model 3+2 oddziela trzy miesiące stabilne od dwóch elastycznych. Nowa prognoza nie powinna automatycznie nadpisywać zatwierdzonego planu. Zmiana decyzji tworzy kolejną wersję, zachowując możliwość odtworzenia wcześniejszych ustaleń.

Docelowo wspólna baza ma być źródłem obowiązujących informacji, aplikacja ma obsługiwać decyzje, a Power BI pozostać warstwą analityczną. Obecnie interfejsem pracy jest Excel.

## 4. Technologie i wykorzystanie AI

| Technologia | Zastosowanie w projekcie |
| --- | --- |
| Python | Import, walidacja, prognozowanie i obliczenia biznesowe. |
| pandas, openpyxl | Przetwarzanie tabel, odczyt i generowanie arkuszy Excel. |
| SQL, SQLite | Historia sprzedaży, słowniki, wersje prognoz i plany miesięczne. |
| Excel, CSV | Dane wejściowe, raporty robocze, korekty i wymiana danych. |
| Power BI | Wizualizacja prognoz, potrzeb materiałowych i obciążenia produkcji. |
| VS Code, Conda | Środowisko realizacji i uruchamiania kodu. |
| JSON, SHA-256 | Konfiguracja okresów, metadane oraz kontrola niezmienności plików. |
| Markdown, MkDocs | Dokumentacja procesu, reguł i ograniczeń projektu. |
| ChatGPT, Codex | Analiza, projektowanie, implementacja i testowanie wspomagane przez AI. |

Zastosowany forecast wykorzystuje sezonowy punkt odniesienia: sprzedaż analogicznego miesiąca poprzedniego roku skorygowaną trendem. Przy braku dodatniej podstawy stosowana jest średnia z ostatnich sześciu miesięcy dla aktywnych produktów. Trend ograniczono roboczo do przedziału 0,75–1,25. Nie jest to wytrenowany model ML ani metoda o potwierdzonej przewadze prognostycznej.

AI obecnie wspiera tworzenie rozwiązania, lecz nie wykonuje obliczeń operacyjnych jako jego komponent. Planowana warstwa AI ma wyjaśniać wyniki, wskazywać dowody i ograniczenia na podstawie kontekstu JSON, bez samodzielnego zatwierdzania decyzji. Jej implementacja i ocena jakości pozostają przyszłymi zadaniami.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="metodyka" markdown="1">
<summary>Metodyka i dowody kompetencji</summary>

## 5. Metodyka i kontrola jakości

Pracuję iteracyjnie według zasady: jeden problem, jedna zmiana, jeden test i decyzja o dalszym działaniu. Zadania dla Codex określają zakres, kryteria odbioru oraz operacje niedozwolone. Reguły współpracy zapisano w AGENTS.md.

Wprowadziłem rozdzielenie danych źródłowych, pomocniczych i wynikowych. Aktualizacja historii wykorzystuje tryb kontrolny bez zapisu, jawne zatwierdzenie importu, kopię bezpieczeństwa i transakcję SQLite. Kontrole obejmują duplikaty, konflikty kluczy, zgodność jednostek i ochronę wcześniejszych rekordów. Sumy SHA-256 służą sprawdzeniu niezmienności chronionych plików.

Zmiany testowane są na kopiach bazy. Testy regresji sprawdzają zachowanie wcześniejszych wyników po zmianie obsługi okresów. Testy wersjonowania obejmują ochronę zatwierdzonych wartości, przesuwanie miesięcy kalendarzowych, zgodność sum grup z wyrobami i odrzucanie nieaktualnych arkuszy.

Odbiór użytkowy traktuję jako odrębne kryterium jakości. Nowy raport DS początkowo był nieczytelny, a kolejna wersja nie otwierała się w Excelu. Zleciłem poprawę generatora i przywrócenie ergonomii wcześniejszego wzorca. Dokumentacja MkDocs wymaga jeszcze synchronizacji z aktualnym stanem implementacji.

## 8. Dowody kompetencji

| Kompetencja | Konkretny dowód jej zastosowania |
| --- | --- |
| Projektowanie procesów decyzyjnych | Zdefiniowanie zależności DS–DZ–DP i modelu planowania 3+2. |
| Modelowanie danych i architektura | Rozdzielenie historii sprzedaży, prognoz i wersjonowanych planów. |
| Analityka operacyjna | Powiązanie potrzeb sprzedażowych z materiałem i czasem pracy maszyn. |
| Kontrola jakości danych | Uzgodnienie reguł importu, ochrony historii i kryteriów regresji. |
| Zarządzanie realizacją wspomaganą przez AI | Definiowanie zadań Codex, ocena testów i akceptacja zmian. |
| Projektowanie użytecznych narzędzi | Odbiór użytkowy i korekta układu raportu DS z zachowaniem logiki. |


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rozwoj" markdown="1">
<summary>Ograniczenia i rozwój</summary>

## 7. Ograniczenia i kierunki rozwoju

Najważniejsze ograniczenia to niepełne mapowanie materiałowe, brak pełnej integracji zamówień i dostaw w drodze oraz brak zwalidowanego bilansu dostępnych mocy i obsady. Obecna metoda prognozowania traktuje brak rekordu jako zero, co wymaga uporządkowania. Prognoza sprzedaży historycznej nie musi odzwierciedlać rzeczywistego popytu w okresach braków.

Kolejne etapy obejmują niezależny przypadek referencyjny całego procesu, walidację historyczną prognoz względem prostego punktu odniesienia, rozszerzenie słownika materiałowego i integrację odbiorców jednej wersji planu DS.

Docelowo planuję bilans zapasów w czasie, ocenę potrzeb kadrowych, identyfikację wąskich gardeł i porównanie scenariuszy produkcji wyprzedzającej dla szybko rotujących indeksów. Model musi respektować dostępność surowca, kompetencje pracowników oraz ograniczenia jakościowe związane z czasem magazynowania foliowanych wyrobów. Analiza ekonomiczna z controllingiem i warstwa AI pozostają kierunkami rozwoju, nie osiągniętymi rezultatami.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

</div>
