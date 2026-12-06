# SMART LEARN

**Obszar:** Edukacja, projektowanie procesów uczenia się, generatywna AI, kontrola jakości informacji.

**Status:** Prototyp demonstracyjny v1.1; ograniczone próby użytkowe i dalsza walidacja w toku.

**Charakter projektu:** Indywidualny, rozwijany z wykorzystaniem AI i zewnętrznej recenzji dydaktycznej.

![Mapa procesu](../mapy/smart_learn.png)

## 1. Cel i wartość biznesowa

Projekt rozpocząłem od praktycznego problemu: uczeń przygotowujący się do sprawdzianu może korzystać z AI do uzyskiwania gotowych odpowiedzi, zamiast samodzielnie przyswajać i sprawdzać wiedzę. Chciałem opracować prosty, powtarzalny proces, który angażuje ucznia w przygotowanie materiałów, formułowanie odpowiedzi, analizowanie błędów i kolejne próby.

Odbiorcami są uczniowie szkół podstawowych i ponadpodstawowych, a pośrednio rodzice oraz nauczyciele. Oczekiwaną wartością jest uporządkowanie nauki i ułatwienie samodzielnego ćwiczenia, nie automatyczne podnoszenie ocen. Proces wspiera przygotowanie do konkretnego sprawdzianu oraz wstępne rozpoznawanie obszarów wymagających powtórki.

## 2. Moja rola i odpowiedzialność

Sam zdefiniowałem problem, cel i zasady SMART LEARN. Zaprojektowałem sześć etapów procesu, wymóg pracy na określonych źródłach, pisemne odpowiedzi ucznia i cykle ponownej weryfikacji. Zdecydowałem o wykorzystaniu gotowych narzędzi zamiast budowania osobnej aplikacji.

Kierowałem opracowaniem Notatki Startowej, instrukcji użytkownika, mapy procesu i materiałów demonstracyjnych. ChatGPT wspierał analizę założeń, redakcję, krytykę i przygotowanie dokumentacji. Wykorzystałem także niezależną, 19-stronicową recenzję dydaktyczną nauczyciela akademickiego, zamiast traktować opinię AI jako wystarczającą walidację. Samodzielnie podejmowałem decyzje o zakresie zmian.

## 3. Architektura rozwiązania

Rozwiązanie ma architekturę **procesową, bez własnego backendu i bazy danych**. Głównymi komponentami są materiały szkolne, notatnik NotebookLM, Notatka Startowa v1.1 określająca zasady rozmowy oraz uczeń wykonujący pracę samodzielnie. Opcjonalny czat Gemini służy wyłącznie wsparciu technicznemu obsługi narzędzi.

Przepływ informacji przebiega następująco: **wymagania nauczyciela i materiały → ocena zakresu oraz czytelności → wstępna diagnoza → opracowanie → samodzielne odpowiedzi → informacja zwrotna → powtórki → niezależna próba**. Uczeń może rozwiązywać zadania odręcznie, przesłać zdjęcie w obsługiwanym formacie, potwierdzić jego odczyt i otrzymać ocenę z odwołaniem do konkretnej strony lub fragmentu źródła.

Struktury danych nie są relacyjnym modelem bazy: tworzą je pliki źródłowe, zakres zagadnień, treść odpowiedzi i komunikaty oceny w środowisku narzędzia. Kluczowa decyzja architektoniczna to **ograniczenie źródeł do materiałów zatwierdzonych do nauki**, przy zachowaniu możliwości wykrywania błędów i zgłaszania sporów.

## 4. Technologie i wykorzystanie AI

| Technologia | Zastosowanie w projekcie |
|---|---|
| Google NotebookLM | Środowisko nauki na wybranych materiałach źródłowych i odwołań do tych materiałów. |
| Generatywne modele językowe (AI) | Opracowania, pytania diagnostyczne, analiza odpowiedzi, wskazówki i powtórki. |
| ChatGPT | Wsparcie projektowania procesu, przeglądu ryzyk, redakcji i dokumentacji. |
| Google Gemini (opcjonalnie) | Oddzielna pomoc techniczna przy korzystaniu z NotebookLM. |
| DOCX, PDF, grafiki | Dokumentacja procesu, instrukcje, mapa oraz materiały pokazowe. |

Nie trenowałem własnego modelu ML ani nie implementowałem algorytmu predykcyjnego. Mechanizm opiera się na instrukcjach dla AI: sześciu etapach, pięciu zadaniach jako pojedynczej rundzie, adaptowanych powtórkach oraz kontroli źródeł. Integracja odbywa się przez przekazanie materiałów i instrukcji do gotowych aplikacji; nie opracowano własnego API.

## 5. Metodyka i kontrola jakości

Pracowałem iteracyjnie: problem → projekt zasad → dokumenty → opinie użytkowników i recenzja → korekty v1.1. Sprawdzanie jakości danych obejmuje porównanie plików z wymaganiami nauczyciela, identyfikację braków, sprzeczności i nieczytelnych zapisów. Komenda `MATERIAŁY KOMPLETNE` zatwierdza rozpoczęcie nauki, nie gwarantuje kompletności.

Po recenzji doprecyzowałem uznawanie alternatywnych poprawnych metod, samodzielne wykrywanie pomyłek i status `DO WERYFIKACJI` dla ocen spornych. AI ma wskazywać rzeczywistą podstawę w źródłach; brak potwierdzenia nie może skutkować zmyślonym cytatem. Powtarzalność zapewnia ujednolicona instrukcja, ale zachowanie modelu może się różnić między sesjami. Przygotowałem syntetyczne scenariusze testowe; ich pełne wykonanie i wyniki nie są udokumentowane jako zakończone.

## 6. Rezultaty

Opracowałem działającą koncepcję procesu, Notatkę Startową v1.1, instrukcje, materiały graficzne, mapę procesu oraz pakiet demonstracyjny. Dwie osoby korzystały z rozwiązania z pozytywnymi, deklarowanymi rezultatami; nie zebrano jednak porównywalnych pomiarów efektywności, czasu nauki ani wyników przed i po zastosowaniu metody.

Uzyskałem obszerną, niezależną recenzję, która ujawniła istotne luki wcześniejszej wersji: ryzyko odrzucania nietypowych rozwiązań, utrwalania błędów źródeł i nadmiernej pewności ocen AI. Te ustalenia wpłynęły na v1.1. Opublikowałem także artykuł dyskusyjny o samodzielności uczniów i AI; publikacja nie stanowi testu skuteczności systemu.

## 7. Ograniczenia i kierunki rozwoju

Ograniczeniami są zależność od jakości materiałów i zachowania modeli, brak niezależnego egzaminatora, trudności z oceną nietypowych rozwiązań matematycznych oraz niepotwierdzona niezawodność odczytu zdjęć w konkretnym narzędziu. Nie wdrożono trwałego rejestru kompetencji ani walidowanego pomiaru postępu.

Następnym etapem jest obserwacja samodzielnego użycia przez kolejnych uczniów, testowanie przypadków spornych i porównanie wyników prób bez AI. Rozbudowę części matematycznej planuję dopiero po ocenie podstawowego procesu.

## 8. Dowody kompetencji

| Kompetencja | Konkretny dowód jej zastosowania |
|---|---|
| Projektowanie procesu | Zdefiniowanie sześciu etapów nauki oraz ról ucznia i AI. |
| Zarządzanie jakością informacji | Kontrola zakresu źródeł i obowiązek wskazywania podstaw oceny. |
| Krytyczna ocena AI | Procedura sporów, alternatywnych rozwiązań i statusu `DO WERYFIKACJI`. |
| Iteracyjne doskonalenie | Przełożenie niezależnej recenzji dydaktycznej na zmiany v1.1. |
| Projektowanie dokumentacji użytkowej | Notatka Startowa, instrukcje, mapa procesu i materiały demonstracyjne. |
| Odpowiedzialne raportowanie wyników | Rozdzielenie doświadczeń dwóch użytkowników od potwierdzonej skuteczności. |
