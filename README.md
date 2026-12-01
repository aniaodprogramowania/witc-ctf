# Warsztat „Złam i napraw kod od AI”: przygotowanie

Na warsztacie będziecie szukać luk bezpieczeństwa w aplikacji uruchomionej
na Waszym laptopie. Żeby nie tracić czasu na sali, przygotuj komputer
**przed warsztatem**. Zajmie to około 15 minut, najdłużej trwa pobieranie.

Kod aplikacji jest w tej paczce zaszyfrowany. Odblokujemy go razem na początku
warsztatu hasłem, które poda prowadząca. Dziś sprawdzasz tylko, czy wszystko działa.

## Przed warsztatem (w domu, na dobrym internecie)

### 1. Zainstaluj Docker Desktop
- Pobierz go ze strony https://www.docker.com/products/docker-desktop/ i zainstaluj.
- **Windows:** jeśli instalator zapyta o WSL 2, zgódź się. Może być potrzebny restart komputera.
- Uruchom Docker Desktop i poczekaj, aż w okienku pojawi się zielony napis *Engine running*.

### 2. Pobierz paczkę
Jeśli paczka jest na GitHubie, kliknij zielony przycisk **Code**, a potem **Download ZIP**.
Rozpakuj zip w łatwym do znalezienia miejscu, na przykład na Pulpicie.
Wszystkie kolejne kroki robisz w tym rozpakowanym folderze.

### 3. Otwórz terminal w tym folderze
- **Windows:** otwórz folder w Eksploratorze, kliknij pasek adresu, wpisz `powershell` i naciśnij Enter.
- **macOS:** kliknij folder prawym przyciskiem i wybierz *Usługi*, a potem *Nowy terminal w folderze*.
  Możesz też otworzyć Terminal, wpisać `cd `, przeciągnąć folder do okna i nacisnąć Enter.

### 4. Zbuduj i uruchom test
W terminalu wpisz:
```
docker compose up --build
```
Za pierwszym razem potrwa to kilka minut. Gdy zobaczysz `OK - otwórz http://localhost:3000`,
otwórz w przeglądarce dwa adresy:

- http://localhost:3000, gdzie powinien być napis **„Docker działa! Port 3000 OK.”**
- http://localhost:5055, gdzie powinien być napis **„Serwis raportów działa! Port 5055 OK.”**

Oba działają? To wszystko, jesteś gotowa. Zatrzymaj test w terminalu skrótem `Ctrl + C`.

### 5. Nie usuwaj niczego do warsztatu
Nie kasuj folderu i nie czyść Dockera (żadnego „Clean up” ani `docker system prune`).
To, co się pobrało, przyda się na sali.

## Coś nie działa?

- **`docker: command not found` albo „nie rozpoznano”:** Docker Desktop nie jest
  uruchomiony albo trzeba zamknąć i ponownie otworzyć terminal po instalacji.
- **`CERTIFICATE_VERIFY_FAILED`, `SSL` albo `npm error Exit handler never called!` podczas budowania:**
  antywirus (na przykład Norton, Avast, ESET, Kaspersky) albo firmowy serwer proxy
  sprawdza ruch HTTPS i Docker mu nie ufa. Na czas budowania wyłącz w antywirusie
  skanowanie ruchu szyfrowanego (SSL) albo całą ochronę sieci na 15 minut.
  Potem uruchom `docker compose up --build` jeszcze raz i włącz ochronę z powrotem.
  Po udanym zbudowaniu na warsztacie nie trzeba już niczego pobierać.
  **Jeśli to nie pomoże, napisz do prowadzącej przed warsztatem.** Przy niektórych
  antywirusach, na przykład Nortonie, samo wyłączenie z ikony nie wystarcza, ale da się to obejść.
- **„ports are not available” albo „port is already allocated”:** port 3000 lub 5055
  zajmuje inny program. Zamknij inne programy dla programistów albo napisz do prowadzącej.
- **Laptop służbowy blokuje instalację:** weź na warsztat inny komputer albo
  daj znać prowadzącej z wyprzedzeniem.

Jeśli utkniesz, napisz do prowadzącej **przed** warsztatem. Razem to ogarniemy.

## Na warsztacie

Prowadząca poda hasło. W terminalu, w tym samym folderze, wpisz:
```
docker compose run --rm odblokuj HASŁO
docker compose up --build
```
Potem otwórz http://localhost:3000. Po odblokowaniu ten plik `README.md` zmieni się
w opis gry z zasadami i wyzwaniami.
