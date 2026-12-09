---
hide:
  - navigation
  - toc
---

<div class="portfolio-project" markdown="1">

<div class="project-header" markdown="1">

![Ilustracja projektu](../assets/portfolio/halfmarathon.webp){ .project-thumb }

<div class="project-heading" markdown="1">

# Half Marathon Predictor

Predykcja wyniku sportowego z interfejsem językowym

</div>
<div class="project-header-status" markdown="1">

**Projekt kursowy**

Prototyp wdrożony online

</div>
</div>

<div class="project-overview" id="mapa-projektu" markdown="1">
<div class="project-nav-column">
<a class="project-nav-tile" href="#cel"><strong>Cel i wartość biznesowa</strong><span>Problem i odbiorcy rozwiązania</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rola"><strong>Moja rola i odpowiedzialność</strong><span>Decyzje, wymagania i współpraca z AI</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rezultaty"><strong>Rezultaty</strong><span>Prototyp, testy i stan realizacji</span><span class="tile-more">Rozwiń opis</span></a>
</div>
<figure class="project-map" markdown="1">

[![Mapa procesu Half Marathon Predictor](../mapy/halfmarathon.png)](../mapy/halfmarathon.png)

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

**Obszar:** analityka sportowa, Machine Learning, generatywna AI, aplikacje webowe.

**Status:** działający prototyp indywidualny, wdrożony online i przetestowany lokalnie; zgłoszony jako końcowe zadanie kursowe.

**Charakter projektu:** indywidualny.

Celem projektu było stworzenie aplikacji szacującej czas ukończenia półmaratonu na podstawie płci, wieku i wyniku biegu na dystansie 5 km. Problem obejmował zarówno przygotowanie modelu predykcyjnego, jak i uproszczenie sposobu przekazywania danych przez użytkownika.

Odbiorcami rozwiązania są biegacze amatorzy zainteresowani oszacowaniem potencjalnego wyniku sportowego. Zamiast wypełniać formularz, użytkownik opisuje siebie w języku naturalnym. Aplikacja przetwarza wypowiedź i przedstawia prognozę czasu.

Rozwiązanie może wspierać wyznaczanie celów treningowych. Jego dodatkową wartością jest demonstracja integracji klasycznego uczenia maszynowego z generatywną AI. Prognoza nie stanowi gwarancji osiągnięcia wyniku.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rola" markdown="1">
<summary>Moja rola i odpowiedzialność</summary>

## 2. Moja rola i odpowiedzialność
Odpowiadałem za realizację projektu od przygotowania danych i trenowania modelu po integrację komponentów, testowanie oraz wdrożenie aplikacji. Podejmowałem decyzje dotyczące organizacji środowiska, sposobu komunikacji z użytkownikiem i wyboru infrastruktury wdrożeniowej.

Pracowałem iteracyjnie, wykorzystując AI jako partnera technicznego przy przygotowywaniu kodu, analizie błędów i integracji bibliotek. Samodzielnie uruchamiałem kolejne etapy, sprawdzałem wyniki i podejmowałem decyzje o dalszych zmianach.

Ze względu na koszty rozważanego hostingu DigitalOcean App Platform zdecydowałem się na wdrożenie aplikacji w Streamlit Community Cloud, zachowując DigitalOcean Spaces jako magazyn danych i modelu.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rezultaty" markdown="1">
<summary>Rezultaty</summary>

## 6. Rezultaty
- Uruchomiłem działającą aplikację lokalnie oraz w Streamlit Community Cloud.
- Zintegrowałem ekstrakcję danych przez OpenAI z modelem regresyjnym PyCaret.
- Potwierdziłem rejestrowanie zdarzeń LLM w Langfuse podczas testów lokalnych.
- Dla kobiety w wieku 35 lat, biegającej 5 km w 25 minut, aplikacja zwróciła prognozę **01:49:06**.
- W kolejnym teście dla kobiety w wieku 42 lat i czasu 34 minut uzyskałem **02:30:47**.
- Testy braku wieku i czasu na 5 km potwierdziły zatrzymanie predykcji.

Wyniki te potwierdzają działanie procesu aplikacyjnego, nie stanowią jednak pomiaru trafności prognoz względem rzeczywistych wyników sportowych.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="architektura" markdown="1">
<summary>Architektura i technologie</summary>

## 3. Architektura rozwiązania
Rozwiązanie składa się z dwóch głównych procesów: przygotowania modelu oraz wykonywania predykcji.

**Proces treningowy:** dane historyczne z lat 2023–2024 w formacie CSV → DigitalOcean Spaces → notebook treningowy → przygotowanie danych → trenowanie modelu regresyjnego → zapis modelu lokalnie i w magazynie obiektowym.

**Proces aplikacyjny:** wypowiedź użytkownika → OpenAI API → dane ustrukturyzowane JSON → walidacja kompletności → model ML → prezentacja przewidywanego czasu.

Dane wejściowe modelu obejmują płeć, wiek oraz czas biegu na 5 km. W przypadku brakujących informacji aplikacja zatrzymuje predykcję i wyświetla komunikat. Langfuse umożliwia rejestrowanie wejścia i wyjścia komponentu LLM.

Rozdzieliłem odpowiedzialność warstwy językowej od obliczeniowej: LLM interpretuje tekst, natomiast wytrenowany model odpowiada za prognozę. Kod i model wykorzystywany przez aplikację znajdują się w repozytorium GitHub, stanowiącym podstawę wdrożenia.

*Schemat logiczny procesu.*

```mermaid
flowchart TD
A[Wypowiedź użytkownika] --> B[OpenAI API]
B --> C[JSON i walidacja]
C --> D[Model ML]
D --> E[Przewidywany czas]
```

## 4. Technologie i wykorzystanie AI
| Technologia | Zastosowanie w projekcie |
|---|---|
| Python, Pandas, NumPy | Przygotowanie danych i logika aplikacji |
| Jupyter Notebook | Proces treningowy modelu |
| PyCaret, Scikit-learn | Regresja, trenowanie i predykcja |
| OpenAI API – GPT-4.1-mini | Ekstrakcja informacji z języka naturalnego |
| JSON | Przekazywanie ustrukturyzowanych danych |
| Langfuse | Rejestrowanie interakcji z LLM |
| DigitalOcean Spaces, Boto3 | Przechowywanie i obsługa danych oraz modelu |
| Streamlit, Streamlit Community Cloud | Interfejs i hosting aplikacji |
| VS Code, Conda | Środowisko programistyczne |
| Git, GitHub | Wersjonowanie i dystrybucja kodu |

AI pełni dwie odrębne funkcje: komponentu rozwiązania (LLM i model regresyjny) oraz narzędzia wspierającego projektowanie, implementację i diagnostykę. Nazwa końcowego algorytmu regresyjnego oraz wartości metryk jakości wymagają uzupełnienia na podstawie notebooka treningowego.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="metodyka" markdown="1">
<summary>Metodyka i dowody kompetencji</summary>

## 5. Metodyka i kontrola jakości
Realizowałem projekt etapami: przygotowanie danych, trenowanie modelu, budowa aplikacji, integracja LLM i monitoringu, wdrożenie oraz testy. Oddzieliłem notebook treningowy od kodu aplikacji, dzięki czemu wykonywanie predykcji nie wymaga ponownego trenowania modelu.

Sprawdzałem działanie aplikacji dla kompletnych i niekompletnych danych wejściowych. Rejestrowanie interakcji w Langfuse umożliwiło wgląd w działanie ekstrakcji danych. Klucze API przechowywałem poza wersjonowanym kodem, wykorzystując zmienne środowiskowe i mechanizm Secrets w Streamlit.

Podczas wdrożenia rozwiązałem problem zależności środowiskowych w `requirements.txt`. Przy późniejszej diagnostyce lokalnej zidentyfikowałem blokady bibliotek przez politykę integralności kodu Windows, korzystając z niezależnych testów importu i dziennika systemowego.

## 8. Dowody kompetencji
| Kompetencja | Konkretny dowód jej zastosowania |
|---|---|
| Budowa rozwiązania ML | Notebook treningowy i zapisany model regresyjny |
| Integracja LLM z ML | Przekazywanie danych z OpenAI do modelu predykcyjnego |
| Walidacja danych | Zatrzymanie predykcji przy brakujących informacjach |
| Integracja usług chmurowych | DigitalOcean Spaces i wdrożenie Streamlit Cloud |
| Monitoring AI | Rejestrowanie interakcji LLM w Langfuse |
| Diagnostyka techniczna | Identyfikacja blokad bibliotek w dzienniku Windows |


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rozwoj" markdown="1">
<summary>Ograniczenia i rozwój</summary>

## 7. Ograniczenia i kierunki rozwoju
Model wykorzystuje ograniczony zestaw cech i nie uwzględnia bezpośrednio warunków biegu ani historii treningowej. Ilościowa ocena skuteczności ekstrakcji LLM, pełne metryki regresji oraz monitoring wdrożenia chmurowego wymagają udokumentowania. Nierozwiązane pozostaje ryzyko sporadycznych blokad bibliotek przez Windows. Wdrożenie na DigitalOcean App Platform nie zostało zrealizowane.

Dalszy rozwój mógłby obejmować rozszerzenie testów walidacyjnych, ocenę błędów predykcji oraz jednoznaczną interpretację zapisu czasu.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

</div>
