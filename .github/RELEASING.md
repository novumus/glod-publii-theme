# Ge ut Glöd

1. Ange versionen som X.Y.Z.0 i `glod/config.json`. Kör `python3 tests/check-config.py` och `python3 scripts/package.py`.
2. Spara ändringarna i Git och skicka dem till main.
3. Tagga den testade versionen med `git tag vX.Y.Z` och kör `git push origin vX.Y.Z`. Ersätt X.Y.Z med versionsnumret.
4. Kontrollera [Actions](https://github.com/novumus/glod-publii-theme/actions) och [Releases](https://github.com/novumus/glod-publii-theme/releases).

GitHub avbryter om taggen och temaversionen skiljer sig. Installera glod-X.Y.Z.zip i Publii. Källkodspaketet och SHA256SUMS.txt är separata filer. Endast personer med läsåtkomst till det privata arkivet kan hämta filerna.
