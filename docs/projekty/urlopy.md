---
hide:
  - navigation
  - toc
---

<div class="portfolio-project" markdown="1">

<div class="project-header" markdown="1">

![Ilustracja projektu](../assets/portfolio/urlopy.webp){ .project-thumb }

<div class="project-heading" markdown="1">

# Aplikacja urlopowa -- HR Operations Dashboard

Obsługa urlopów i analityka HR

</div>
<div class="project-header-status" markdown="1">

**Prototyp**

Analityka historyczna

</div>
</div>

<div class="project-overview" id="mapa-projektu" markdown="1">
<div class="project-nav-column">
<a class="project-nav-tile" href="#cel"><strong>Cel i wartość biznesowa</strong><span>Problem i odbiorcy rozwiązania</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rola"><strong>Moja rola i odpowiedzialność</strong><span>Decyzje, wymagania i współpraca z AI</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rezultaty"><strong>Rezultaty</strong><span>Prototyp, testy i stan realizacji</span><span class="tile-more">Rozwiń opis</span></a>
</div>
<figure class="project-map" markdown="1">

[![Mapa procesu Aplikacja urlopowa -- HR Operations Dashboard](../mapy/urlopy.png)](../mapy/urlopy.png)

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

**Obszar:** zarządzanie zasobami ludzkimi, planowanie operacyjne, analityka danych i automatyzacja procesów biznesowych.

**Status:** działający prototyp demonstracyjny z analityką historyczną i przygotowanymi danymi do prognozowania absencji.

**Charakter projektu:** indywidualny, realizowany przy wsparciu AI.

Projekt rozpocząłem od potrzeby uporządkowania procesu składania i akceptowania wniosków urlopowych oraz zapewnienia przełożonym informacji o dostępności pracowników. Rozwiązanie ewoluowało od aplikacji urlopowej do platformy wspierającej zarządzanie absencją i planowanie pracy zespołów.

Odbiorcami rozwiązania są pracownicy, przełożeni oraz dział HR. Pracownik może obsługiwać własne wnioski, przełożony podejmować decyzje urlopowe z uwzględnieniem dostępności zespołu, a HR analizować nieobecności i ich rozkład w czasie.

Oczekiwana wartość biznesowa obejmuje ograniczenie pracy administracyjnej, poprawę dostępności informacji oraz wcześniejsze identyfikowanie zagrożeń dla ciągłości operacyjnej. Efekty te nie zostały jeszcze zmierzone w rzeczywistym środowisku organizacji.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rola" markdown="1">
<summary>Moja rola i odpowiedzialność</summary>

## 2. Moja rola i odpowiedzialność
Odpowiadałem za koncepcję biznesową, wymagania funkcjonalne, projekt procesu, organizację danych, decyzje architektoniczne oraz rozwój prototypu. Definiowałem reguły obsługi wniosków, kontroli limitów i kolizji terminów, zakres informacji dostępnych poszczególnym użytkownikom oraz potrzeby analityczne przełożonych i HR.

Przy wsparciu AI projektowałem i implementowałem kolejne funkcjonalności, uruchamiałem aplikację, sprawdzałem scenariusze użytkowników oraz weryfikowałem zgodność działania z wymaganiami biznesowymi. Decyzje dotyczące zakresu i akceptacji zmian pozostawały po mojej stronie.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rezultaty" markdown="1">
<summary>Rezultaty</summary>

## 6. Rezultaty
Zrealizowałem działający prototyp obejmujący:

-   weryfikację pracownika, składanie i edycję wniosków urlopowych;
-   kontrolę limitów i kolizji oraz akceptację, odrzucenie i wymuszoną akceptację wniosku;
-   panele pracownika, przełożonego i HR;
-   wskaźniki absencji, analizę sezonowości i tygodniowej dostępności zespołu;
-   zakładkę Forecast z analizą historyczną i przygotowaniem do modelowania.

Środowisko demonstracyjne obejmowało syntetyczną organizację liczącą 136 pracowników. Przygotowany zakres historyczny obejmował okres od stycznia 2023 do czerwca 2026 roku. Ręczna weryfikacja potwierdziła działanie panelu przełożonego i nawigacji po stabilizacji aplikacji.

Problemy ze stanem sesji i nawigacją ujawniły potrzebę testowania całego przepływu użytkownika, nie tylko pojedynczych funkcji. Nie potwierdzono oszczędności czasu ani skuteczności prognoz w warunkach produkcyjnych.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="architektura" markdown="1">
<summary>Architektura i technologie</summary>

## 3. Architektura rozwiązania
Przyjąłem architekturę warstwową, oddzielając interfejs użytkownika (`app.py`), logikę biznesową (`services`), dostęp do danych (`repository`) oraz bazę SQLite (`urlopy.db`). Takie podejście miało ograniczyć powielanie reguł i ułatwić rozwój poszczególnych funkcji.

Przepływ procesu obejmuje weryfikację pracownika, złożenie wniosku, sprawdzenie warunków biznesowych, decyzję przełożonego oraz aktualizację danych wykorzystywanych w panelach operacyjnych i analizach HR.

Model danych obejmuje pracowników, ich przynależność organizacyjną, wnioski urlopowe i informacje o absencjach. Powiązanie danych z pracownikiem i okresem umożliwia analizę nieobecności według działów i czasu. SQLite wybrałem jako rozwiązanie odpowiednie dla lokalnego prototypu, bez konieczności utrzymywania osobnego serwera bazodanowego.

*Schemat logiczny procesu.*

```mermaid
flowchart TD
A[Wniosek pracownika] --> B[Walidacja reguł]
B --> C[Decyzja przełożonego]
C --> D[SQLite]
D --> E[Panele i analityka HR]
```

## 4. Technologie i wykorzystanie AI
| Technologia | Zastosowanie w projekcie |
| --- | --- |
| Python | Logika biznesowa, przetwarzanie danych i obsługa aplikacji. |
| Streamlit | Formularze, panele użytkowników, dashboardy i nawigacja. |
| SQLite / SQL | Przechowywanie i odczyt danych operacyjnych oraz historycznych. |
| Pandas | Agregacja danych, wskaźniki i przygotowanie zbiorów analitycznych. |
| Matplotlib | Wizualizacja danych i trendów absencji. |
| CSV | Dane pomocnicze i przygotowanie zbiorów do prognozowania. |
| VS Code | Implementacja i uruchamianie aplikacji. |
| Git / GitHub | Wersjonowanie kodu. |
| Trello / MkDocs | Organizacja prac i dokumentacja projektu. |
| ChatGPT | Wsparcie projektowania, implementacji, analizy błędów i dokumentowania. |

Zastosowana logika obejmuje deterministyczne reguły kontroli limitów urlopowych, kolizji terminów i obsługi decyzji oraz agregacje historycznych danych o absencji. Python integruje warstwę danych z interfejsem i analityką.

AI wykorzystywałem jako narzędzie wspierające realizację projektu. Nie potwierdzono wdrożenia modelu ML ani komponentu generatywnej AI w działającej aplikacji. Prognozowanie i AI Decision Support stanowią kierunki rozwoju.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="metodyka" markdown="1">
<summary>Metodyka i dowody kompetencji</summary>

## 5. Metodyka i kontrola jakości
Projekt rozwijałem iteracyjnie, w sprintach, przechodząc od podstawowego procesu urlopowego do funkcji zarządczych i analitycznych. Przyjąłem zasadę jednej zmiany funkcjonalnej, jej testu i oceny wpływu na pozostałe elementy systemu.

Wykorzystywałem dane syntetyczne, umożliwiające sprawdzanie scenariuszy bez ujawniania danych osobowych. Weryfikacja obejmowała ręczne uruchamianie aplikacji, sprawdzanie obsługi wniosków, decyzji przełożonego oraz nawigacji między panelami. Reguły biznesowe oparto na kodzie, a nie na odpowiedziach modelu językowego.

Dokumentację prowadziłem w MkDocs, a zmiany kodu wersjonowałem z wykorzystaniem Git. Pełny zakres testów automatycznych i formalne wyniki kontroli integralności danych wymagają uzupełnienia.

## 8. Dowody kompetencji
| Kompetencja | Konkretny dowód jej zastosowania |
| --- | --- |
| Modelowanie procesów HR | Przełożenie obiegu wniosku urlopowego na działający proces cyfrowy. |
| Projektowanie architektury aplikacji | Rozdzielenie interfejsu, logiki biznesowej i dostępu do danych. |
| Analityka operacyjna | Dashboardy absencji, sezonowości i dostępności zespołów. |
| Przygotowanie danych do DS | Zbiór historyczny absencji obejmujący trzy i pół roku. |
| Iteracyjny rozwój produktu z AI | Implementacja i ręczna weryfikacja kolejnych funkcjonalności oraz stabilizacja nawigacji. |


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rozwoj" markdown="1">
<summary>Ograniczenia i rozwój</summary>

## 7. Ograniczenia i kierunki rozwoju
Rozwiązanie pozostaje prototypem lokalnym. Pełne ograniczenie dostępu do danych według ról i działów, bezpieczeństwo uwierzytelniania oraz gotowość do pracy wieloużytkownikowej wymagają dalszej weryfikacji.

Docelowy rozwój obejmuje model prognozowania absencji, ocenę jego trafności, mechanizmy wspierania decyzji z wykorzystaniem AI oraz wdrożenie online i integrację z systemami firmowymi. Realizacja tych etapów wymaga odrębnych decyzji biznesowych i technicznych.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

</div>
