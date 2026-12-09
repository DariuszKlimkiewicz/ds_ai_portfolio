---
hide:
  - navigation
  - toc
---

<div class="portfolio-project" markdown="1">

<div class="project-header" markdown="1">

![Ilustracja projektu](../assets/portfolio/hse.webp){ .project-thumb }

<div class="project-heading" markdown="1">

# HSE Care Ecosystem

Raportowanie opieki wspierane przez AI

</div>
<div class="project-header-status" markdown="1">

**Prototyp · projekt zatrzymany**

Moduł pierwszej tury analizy

</div>
</div>

<div class="project-overview" id="mapa-projektu" markdown="1">
<div class="project-nav-column">
<a class="project-nav-tile" href="#cel"><strong>Cel i wartość biznesowa</strong><span>Problem i odbiorcy rozwiązania</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rola"><strong>Moja rola i odpowiedzialność</strong><span>Decyzje, wymagania i współpraca z AI</span><span class="tile-more">Rozwiń opis</span></a>
<a class="project-nav-tile" href="#rezultaty"><strong>Rezultaty</strong><span>Prototyp, testy i stan realizacji</span><span class="tile-more">Rozwiń opis</span></a>
</div>
<figure class="project-map" markdown="1">

[![Mapa procesu HSE Care Ecosystem](../mapy/hse.png)](../mapy/hse.png)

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

**Obszar:** opieka domowa, projektowanie procesów i przepływu danych, prototypowanie rozwiązań wykorzystujących modele językowe.

**Status:** zakończyłem udział w projekcie i przekazałem pakiet dokumentacji, kodu oraz wyników prób. AI Layer osiągnął etap prototypu pierwszej tury analizy. Nie potwierdzono poprawności końcowych prób merytorycznych ani integracji całej platformy. Stan opisu: 6 grudnia 2026 r.

**Charakter projektu:** zespołowy; mój wkład obejmował koordynację, analizę funkcjonalną, organizację dokumentacji i przygotowanie prototypu AI Layer ze wsparciem narzędzi AI.

Projekt powstał z potrzeby połączenia planowania opieki domowej, realizacji wizyt i przekazywania aktualnych informacji pomiędzy uczestnikami procesu. Rozproszone plany, opisy czynności i raporty utrudniają ocenę, czy dokumentacja wizyty odpowiada wymaganiom oraz czy kolejna osoba otrzymała potrzebny kontekst.

Odbiorcami rozwiązania mieli być opiekunowie, koordynatorzy oraz organizacje świadczące opiekę. Docelową wartością było ograniczenie luk informacyjnych, ułatwienie raportowania i poprawa ciągłości przekazania informacji. Nie zmierzono oszczędności czasu ani efektów klinicznych.

Skoncentrowałem swoją część na pytaniu: jak porównać relację opiekuna z planem wizyty, rozpoznać brakujące informacje i uzyskać doprecyzowanie bez dopisywania faktów? AI miało wspierać dokumentowanie procesu, przy zachowaniu odpowiedzialności człowieka za zatwierdzenie raportu.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rola" markdown="1">
<summary>Moja rola i odpowiedzialność</summary>

## 2. Moja rola i odpowiedzialność
Pełniłem rolę PM/Delivery oraz uczestniczyłem w analizie procesów i wymagań funkcjonalnych. Przygotowywałem mapy procesu, materiały wprowadzające, inwentaryzację zasobów i propozycje podziału odpowiedzialności. Łączyłem perspektywę użytkownika z zależnościami pomiędzy aplikacją, bazą danych i AI Layer.

Zabiegałem o sprawdzanie jednej wizyty jako wspólnego przypadku dla wszystkich komponentów. Wskazywałem konieczność ustalenia, skąd AI otrzyma dane, gdzie zwróci wynik i który komponent zapisze zatwierdzony raport. Oddzielałem te ustalenia od samego tworzenia interfejsu.

W końcowej części przygotowałem ze wsparciem Codex moduł Pythona, adapter modelu, testy i dokumentację prób. ChatGPT pomagał mi analizować wymagania i wyniki, a Codex implementował uzgodnione zmiany. Odpowiadałem za kierunek prac i ocenę rezultatów. Reguły opieki pochodziły od osoby odpowiedzialnej produktowo; bazę SQL i wyciąg referencyjnej wizyty przygotował inny uczestnik zespołu.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rezultaty" markdown="1">
<summary>Rezultaty</summary>

## 6. Rezultaty
Przygotowałem dokumentację procesu i zależności, inwentaryzację oraz prototyp analizy pierwszej tury dla dwóch wizyt. Powstał mechanizm wczytania wejścia, wywołania modelu, sprawdzenia formatu i zapisania wyniku do późniejszej oceny.

Pakiet przekazania zawierał **80 plików**: program, testy, instrukcje, wejścia, kryteria, historię wyników, metadane i podsumowanie ograniczeń. Według końcowego raportu wykonania **25/25 testów technicznych przeszło z rozpakowanej kopii finalnego archiwum**, bez sieci. Pakiet nie zawierał kluczy ani pliku z poświadczeniami.

Końcowe rzeczywiste próby obu wizyt pozostały **niezaliczone merytorycznie**. W jednej pominięto rozbieżność dotyczącą wsparcia przy leku i przegląd koordynatora; w drugiej wystąpiły pominięcia oraz błędna interpretacja dostępnej informacji.

Wyniki uzasadniły pozostawienie statusu prototypu. Osiągnięciem było także wskazanie granic rozwiązania: poprawny JSON i zaliczone testy techniczne nie dowodzą kompletności analizy. Nie deklaruję wdrożenia ani potwierdzonych korzyści operacyjnych.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="architektura" markdown="1">
<summary>Architektura i technologie</summary>

## 3. Architektura rozwiązania
Docelowa architektura zakładała trzy współpracujące obszary: **Carer’s App**, **Shared Core** i **AI Layer**. Aplikacja miała obsługiwać pracę opiekuna, Core przechowywać wspólne dane, a AI analizować relację w kontekście planu.

Przepływ docelowy obejmował pobranie kontekstu wizyty, opis wykonanych czynności, wykrycie braków, pytania uzupełniające, propozycję raportu, akceptację użytkownika i zapis w Core. Obsługa głosu oraz tłumaczenie należały do szerszej wizji; wykonane próby korzystały z gotowego tekstu transkrypcji.

Powiązania opierały się na identyfikatorach pacjenta, wizyty, opiekuna, planu i zadań. Pracowałem nad spójnością opisów funkcjonalnych i przypadków wzorcowych z tymi zależnościami, nie przypisując sobie autorstwa całego modelu bazy.

W prototypie oddzielono odczyt JSON, walidację, wywołanie modelu i zapis wyników. Adapter pozwalał rozróżnić odpowiedź testową od rzeczywistego wywołania API. Był to samodzielny moduł uruchamiany lokalnie; nie wykonano połączenia aplikacja–AI–Core.

*Schemat logiczny procesu.*

```mermaid
flowchart TD
A[Kontekst wizyty JSON] --> B[Walidacja]
B --> C[Adapter modelu]
C --> D[Analiza AI]
D --> E[Zapis wyników]
```

## 4. Technologie i wykorzystanie AI
| Technologia | Zastosowanie w projekcie |
| --- | --- |
| Python | Moduł pierwszej tury, walidacja wejścia i odpowiedzi, uruchamianie prób. |
| OpenAI API / Responses API | Wywołania modeli językowych i odbiór odpowiedzi JSON. |
| JSON | Przekazywanie planu, kontekstu i transkrypcji oraz strukturyzacja wyników. |
| PostgreSQL 16, SQL, CSV | Zespołowa warstwa danych i materiały źródłowe; próby AI korzystały z wyciągów. |
| VS Code, ChatGPT, Codex | Analiza, implementacja, przegląd zmian i wspomaganie dokumentacji. |
| Git/GitHub, Trello, Markdown | Dokumentacja zespołowa, zadania i organizacja wersji materiałów. |

Nie trenowałem własnego modelu ML. Wykorzystałem gotowe modele językowe, w tym wariant mini i model GPT-5.4, do analizy zgodności relacji z dostarczonym kontekstem.

AI jako komponent miało zwracać braki, rozbieżności, dowody w postaci cytatów, jedno pytanie i wskazanie do przeglądu koordynatora. AI jako narzędzie realizacji pomagało tworzyć kod, testy i opisy. Te zastosowania oceniałem oddzielnie: poprawne działanie narzędzia programistycznego nie potwierdzało jakości odpowiedzi modelu w procesie opieki.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="metodyka" markdown="1">
<summary>Metodyka i dowody kompetencji</summary>

## 5. Metodyka i kontrola jakości
Prace porządkowałem od celu i przebiegu wizyty do danych, logiki i interfejsu. Inwentaryzacja ujawniła różnice pomiędzy dostawami danych, bazą SQL i wzorcami. Wprowadziłem rozróżnienie materiałów aktualnych, historycznych oraz oczekujących na uporządkowanie, a także zasady pracy lokalnego agenta.

Próby oparto na oznaczonych danych syntetycznych. Oryginały zachowywano, a niezmienność wybranych wejść kontrolowano sumami SHA-256. Dwa formaty wejściowe jawnie rozróżniały wyciąg Core/App i materiał referencyjny osoby produktowej; nie uzupełniano braków fikcyjnymi rekordami.

Kryteria oceny przechowywano osobno i nie przekazywano ich modelowi jako odpowiedzi wzorcowej. Zapisywano wersję instrukcji, model, metadane, surową odpowiedź i ocenę. Rozdzielałem błędy implementacji, błędy treści i nierozstrzygnięte wymagania domenowe.

Testy automatyczne obejmowały strukturę danych, identyfikatory, odwołania do cytatów, obsługę błędów i adapter API z symulowanym HTTP. Ocena merytoryczna wymagała osobnego porównania z kryteriami. Rejestrowanie parametrów umożliwiało odtworzenie warunków próby, ale nie gwarantowało identycznej odpowiedzi modelu.

## 8. Dowody kompetencji
| Kompetencja | Konkretny dowód jej zastosowania |
| --- | --- |
| Projektowanie procesu między komponentami | Mapy T01/T02 i określenie przepływu plan–relacja–AI–akceptacja–Core. |
| Zarządzanie zależnościami i dokumentacją | Inwentaryzacja, indeks aktualnych materiałów i rozdzielenie wersji danych od stanu SQL. |
| Przekładanie wymagań na próby | Dwa przypadki wizyt, osobne kryteria i udokumentowane oczekiwania. |
| Prototypowanie z AI | Moduł Pythona i adapter API przygotowane z Codex pod moim kierunkiem. |
| Krytyczna ocena jakości modeli | Rozdzielenie testów technicznych od oceny treści oraz ujawnienie końcowych niepowodzeń. |
| Odpowiedzialne przekazanie pracy | Archiwum programu i dowodów, instrukcja uruchomienia, ograniczenia i lista otwartych kwestii. |


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

<details class="project-detail" id="rozwoj" markdown="1">
<summary>Ograniczenia i rozwój</summary>

## 7. Ograniczenia i kierunki rozwoju
Nie sprawdzono stabilności na reprezentatywnej liczbie przypadków, kolejnych tur dialogu, przygotowania i zatwierdzenia końcowego raportu ani odczytu i zapisu do Core. Część kontekstu zawierała identyfikatory instrukcji bez ich pełnej treści. Nie wszystkie kryteria domenowe były jednoznaczne.

Brak alertu był wymuszony kodem, dlatego nie traktowałem go jako potwierdzonej umiejętności modelu. Ryzykiem pozostawały pominięcia, nadinterpretacje i pytania powtarzające znane fakty.

Zarekomendowałem doprecyzowanie pełnej pętli: **plan → wsparcie i prewencja → reakcja pacjenta → działanie opiekuna → wynik → przekazanie**. Zalecenie pozostało niewdrożone i nietestowane. Dalszy rozwój wymaga uzgodnionych reguł, kompletnych wejść, szerszej oceny oraz kontraktów integracji. Mój udział zakończył się przekazaniem materiałów.


[Powrót do mapy projektu](#mapa-projektu){ .project-return }

</details>

</div>
