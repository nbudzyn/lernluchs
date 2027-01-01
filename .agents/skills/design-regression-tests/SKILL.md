---
name: design-regression-tests
description: Testfälle, Grenzen und Fehlerdiagnosen bei neuen oder geänderten Tests festlegen.
---

- Vor einem neuen Test prüfen, ob sich bestehende Tests derselben Anforderung erweitern oder verallgemeinern lassen. Neue Tests für eigenständige, ungedeckte Anforderungen.
- Pro Regel alle relevanten Datensätze prüfen. Unabhängige Fälle trotz Fehlern fortsetzen. Datenkennung und verletzte Regel melden.
- Verhalten beim Besitzer prüfen, Integration über öffentliche Verträge, End-to-End nach Nutzerablauf.
- Testzustand isolieren. Persistenz über Neustarts innerhalb desselben Falls prüfen.
- Strukturregeln mit Negativbeispielen absichern.
