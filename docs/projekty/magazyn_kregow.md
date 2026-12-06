# MAK – Magazyn Kręgów Automatycznych

**Obszar:** logistyka przemysłowa, analiza danych, modelowanie procesów magazynowych, systemy wspomagania decyzji (DSS), agentowe AI.

**Status:** działający prototyp analityczny; symulacja rozmieszczenia i warstwa agentowa wymagają dalszej walidacji.

**Charakter projektu:** indywidualny, realizowany z wykorzystaniem AI i wiedzy operacyjnej.

![Mapa procesu](../mapy/magazyn_kregow.png)

## 1. Cel i wartość biznesowa

Projekt zainicjowałem w odpowiedzi na problem efektywnego wykorzystania przestrzeni automatycznego magazynu kręgów stalowych. Nominalna liczba lokalizacji nie odzwierciedla rzeczywistych możliwości składowania, ponieważ dostępność miejsc zależy od geometrii magazynu, parametrów materiału oraz sposobu budowania piramid.

Celem było stworzenie narzędzia wspierającego kierownictwo operacyjne i pracowników magazynu w ocenie pojemności, identyfikacji niezgodności oraz planowaniu rozmieszczenia materiału. Istotnym zagadnieniem było określenie możliwości stopniowego włączenia do systemu MFC kręgów znajdujących się poza jego ewidencją.

Oczekiwana wartość biznesowa obejmuje lepsze wykorzystanie infrastruktury, wsparcie FIFO, zwiększenie bezpieczeństwa produktowego, usprawnienie inwentaryzacji oraz kontrolę przepływu materiału i rozliczenia produkcji. Osiągnięcie tych korzyści zależy od aktualności danych i prawidłowej rejestracji operacji magazynowych.

## 2. Moja rola i odpowiedzialność

Odpowiadałem za zdefiniowanie problemu biznesowego, zakres funkcjonalny, reguły składowania, architekturę danych oraz interpretację wyników. Przekładałem doświadczenie operacyjne na wymagania możliwe do zapisania w algorytmach.

Projektowałem zależności między poziomami składowania, określałem ograniczenia wymiarowe i wagowe oraz rozróżniałem pojemność nominalną od operacyjnej. Podejmowałem decyzje dotyczące podziału rozwiązania na moduły i rezygnacji z nieskutecznych podejść analitycznych.

Implementację rozwijałem iteracyjnie w Pythonie, korzystając z AI podczas projektowania, generowania kodu, diagnostyki błędów i dokumentowania zmian. Weryfikowałem wyniki pod kątem rzeczywistych warunków magazynowych. Odpowiedzialność za akceptację reguł i rekomendacji operacyjnych pozostawała po stronie człowieka.

## 3. Architektura rozwiązania

Rozwiązanie zaprojektowałem jako zestaw modułów analitycznych z oddzielonymi danymi źródłowymi, logiką biznesową i raportowaniem.

Przepływ danych obejmuje następujące warstwy:

- **Dane źródłowe:** stany magazynowe MK, lokalizacje MFC, struktura magazynu oraz dane dotyczące przyjęć i wydań, dostępne w plikach Excel i CSV.
- **Przygotowanie danych:** wczytywanie, normalizacja parametrów, kontrola identyfikatorów oraz łączenie rekordów MK i MFC według numeru kręgu.
- **Cyfrowy model magazynu:** generowanie lokalizacji P1, P2 i P3 z uwzględnieniem geometrii, statusu aktywności, zakresów średnic, szerokości i nośności.
- **Silnik analityczny:** analiza pojemności, zajętości, zgodności systemów, kręgów odstających oraz eksperymentalna symulacja rozmieszczenia.
- **Warstwa agentowa:** prototyp audytora AI uruchamiającego narzędzia Python i interpretującego ich wyniki.
- **Raportowanie:** zestawienia Excel oraz raporty opisowe wspierające decyzje operacyjne.

Kluczową decyzją było oddzielenie modelu lokalizacji od aktualnego zapasu. Umożliwia to porównywanie wariantów struktury bez zmiany kodu obliczeniowego. Model uwzględnia zależność P1 → P2 → P3: dostępność wyższego poziomu wymaga odpowiedniej podstawy na poziomie niższym.

## 4. Technologie i wykorzystanie AI

| Technologia | Zastosowanie w projekcie |
| ----------- | ------------------------ |
| Python | Logika biznesowa, walidacja, analizy i symulacje |
| Pandas | Przetwarzanie, agregacja i łączenie danych |
| Excel / CSV | Dane źródłowe, modele pośrednie i raporty |
| OpenPyXL | Generowanie i formatowanie raportów Excel |
| CrewAI | Orkiestracja prototypu agenta audytora |
| OpenAI API / GPT-4o-mini | Model językowy wykorzystywany przez agenta |
| Python-dotenv | Konfiguracja środowiska i dostępu do API |
| VS Code | Implementacja i diagnostyka kodu |
| MkDocs | Dokumentacja projektu, sprintów i wersji |
| ChatGPT | Wsparcie analizy, projektowania i implementacji |

Zastosowałem algorytmy deterministyczne: łączenie zbiorów, agregację pojemności, walidację parametrów, porównywanie sąsiednich kręgów oraz eksperymentalne heurystyki rozmieszczania, w tym podejście Best-Fit.

AI jako komponent rozwiązania wykorzystałem w prototypie agenta CrewAI. Agent korzysta z GPT-4o-mini oraz narzędzi Python przeznaczonych do audytu składowania i identyfikacji kandydatów do relokacji. Jego zadaniem jest koordynowanie analiz i przygotowanie podsumowania zarządczego, a nie zastępowanie obliczeń magazynowych.

AI jako narzędzie realizacji projektu wspierało tworzenie kodu, analizę architektury, diagnozowanie błędów i interpretację wyników. Nie potwierdzono zastosowania trenowanych klasycznych modeli Machine Learning.

## 5. Metodyka i kontrola jakości

Projekt realizowałem etapami, od poznania danych i pierwszych raportów po cyfrowy model magazynu i symulację. Kolejne zmiany wynikały z obserwowanych ograniczeń oraz weryfikacji wyników z perspektywy operacyjnej.

Kontrolowałem kompletność wymaganych kolumn, typy danych, jednostki miary, unikalność identyfikatorów oraz zgodność liczebności zbiorów po połączeniu. Oddzielałem dane niepoprawne od kręgów, dla których algorytm nie znalazł lokalizacji.

Powtarzalność analiz zapewniałem przez wydzielone skrypty, parametry konfiguracyjne i raporty wynikowe. Dokumentację sprintów oraz historię wersji prowadziłem w MkDocs. Zakres stosowania Git i automatycznych testów regresyjnych wymaga uzupełnienia.

Nieudane uruchomienia traktowałem jako informację o ograniczeniach rozwiązania. Raporty walidacyjne ujawniły między innymi problemy z nazwami kolumn i wywołaniem funkcji przez agenta. Pełna ocena niezawodności odpowiedzi LLM pozostaje zadaniem rozwojowym.

## 6. Rezultaty

Zrealizowałem cyfrowy model lokalizacji, raporty pojemności i wykorzystania stref, porównanie MK z MFC, analizę kręgów odstających oraz pierwsze mechanizmy symulacji rozmieszczenia i kwalifikacji do relokacji.

W jednym ze zweryfikowanych raportów ponad **97% rekordów MFC** miało odpowiednik w MK. Klucz wynikowy nie zawierał pustych wartości ani duplikatów. Raport pozwolił wyodrębnić rozbieżności wymagające interpretacji operacyjnej.

Analiza pojemności umożliwiła przygotowanie rekomendacji stopniowego przenoszenia materiału do MFC z zachowaniem rezerwy operacyjnej. Nie potwierdzono jeszcze efektów fizycznej realizacji tych rekomendacji.

Eksperymentalna symulacja wykazała, że zachłanne zapełnianie P1 ogranicza późniejszą budowę P2 i P3. Wynik ten uzasadnił zmianę podejścia: zamiast optymalizować pojedyncze lokalizacje, należy projektować kompatybilne piramidy. Nie stanowił dowodu niedostatecznej pojemności magazynu.

## 7. Ograniczenia i kierunki rozwoju

Obecny raport potencjału P2 i P3 opiera się na zagregowanej zajętości niższych poziomów. Nie potwierdza jeszcze dostępności konkretnych par sąsiadujących podpór ani bezpieczeństwa każdej proponowanej konfiguracji.

Docelowy silnik powinien uwzględniać geometrię podpór, zgodność średnic, szerokość, masę, nośność i rezerwę operacyjną poszczególnych stref. Preferencja kierowania lekkich kręgów na P3 nie może zastępować pełnej walidacji bezpieczeństwa.

Dalszy rozwój obejmuje dokładniejszą symulację, porównywanie scenariuszy, automatyzację aktualizacji danych, wizualizację w Streamlit oraz testy regresyjne. Prototyp agenta wymaga potwierdzenia poprawnego działania całej ścieżki narzędziowej. Nie jest to system sterowania automatyką magazynową ani potwierdzone wdrożenie produkcyjne.

## 8. Dowody kompetencji

| Kompetencja | Konkretny dowód jej zastosowania |
| ----------- | -------------------------------- |
| Modelowanie procesów przemysłowych | Odwzorowanie geometrii magazynu i zależności P1–P3 |
| Integracja i kontrola jakości danych | Połączenie MK i MFC, kontrola kluczy oraz klasyfikacja rozbieżności |
| Projektowanie architektury analitycznej | Oddzielenie modelu lokalizacji, zapasu, obliczeń i raportowania |
| Projektowanie algorytmów decyzyjnych | Symulacja rozmieszczenia i identyfikacja ograniczeń heurystyki zachłannej |
| Integracja agentowego AI | Prototyp CrewAI z modelem LLM i narzędziami deterministycznymi Python |
| Przekładanie analiz na decyzje operacyjne | Rekomendacja etapowego przenoszenia materiału i ponownej oceny pojemności |
