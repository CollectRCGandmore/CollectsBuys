# CollectsBuys — startpakket

Dit is een eerste versie van de CollectsBuys-website in de huisstijlkleuren van CollectsTCGandMore.

## Wat werkt in deze versie
- Mobielvriendelijke verkooppagina.
- Live berekening per categorie en totaal.
- Tijdelijke voorbeeldprijzen die je via het beheerdersgedeelte kunt wijzigen.
- Aanvraagformulier.
- Cloudflare Pages Functions-backend met Cloudflare D1 voor het opslaan van aanvragen en prijzen.
- Beheerdersgedeelte beveiligd met een geheime `ADMIN_TOKEN`.

## Categorieën en tijdelijke prijzen
- Common / Uncommon — € 0,02
- Rare / Holo — € 0,05
- Reverse Holo — € 0,10
- EX — € 0,15
- GX — € 0,20
- V / VMAX / VSTAR — € 0,25

Dit zijn uitsluitend voorbeeldprijzen.

## Gratis publiceren met Cloudflare Pages
1. Maak een gratis account op Cloudflare.
2. Maak een nieuwe Pages-app door deze map als GitHub-repository te koppelen (of upload via de beschikbare Pages-methode).
3. Stel de build-instellingen in: framework preset `None`, build command leeg, output directory `/`.
4. Maak in Cloudflare D1 een database, bijvoorbeeld `collectsbuys-db`.
5. Koppel die database aan je Pages-project met bindingnaam `DB`.
6. Voer de inhoud van `schema.sql` uit in de D1-console.
7. Stel bij Pages > Settings > Variables and Secrets een geheime variabele `ADMIN_TOKEN` in met een lang, uniek wachtwoord. Gebruik nooit een wachtwoord dat je elders gebruikt.
8. Deploy opnieuw.

Na publicatie werken `/api/prices`, `/api/submit` en de afgeschermde `/api/admin/...` endpoints.

## Belangrijke grenzen van deze eerste versie
- De frontend en calculator zijn klaar, maar de aanvraagverzending en het beheer werken pas nadat de Cloudflare-backend en D1 volgens bovenstaande stappen zijn gekoppeld.
- Foto-upload, e-mailmeldingen, klantbevestigingen, statuswijzigingen en definitieve biedingen per aanvraag zijn nog niet gebouwd.
- De site toont uitdrukkelijk een geschatte prijs; de definitieve prijs wordt na controle door jou vastgesteld.
- Een gratis subdomein van Cloudflare kan worden gebruikt. Een eigen domeinnaam kost doorgaans geld. Je bestaande Shopify-domein koppelen aan een aparte host vereist DNS-aanpassingen en kan invloed hebben op je bestaande webshop. Doe dat niet zonder eerst een subdomein te kiezen of je DNS-instellingen te controleren.
