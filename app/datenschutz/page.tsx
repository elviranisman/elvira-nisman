import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung von Elvira Nisman Photography: Website, Online-Shop, Zahlungsanbieter und Meta Pixel.",
  path: "/datenschutz",
});

function External({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {href.replace(/^https:\/\/(www\.)?/, "")}
    </a>
  );
}

const email = (
  <a href="mailto:hello@elviranisman.com">hello@elviranisman.com</a>
);

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz" updated="23.11.2026">
      <section>
        <h2>Verantwortliche Stelle</h2>
        <p>
          Elvira Nisman Photography
          <br />
          Pflugstraße 11
          <br />
          10115 Berlin
          <br />
          Telefon: <a href="tel:+4917682457924">+49 176 82457924</a>
          <br />
          E-Mail: {email}
        </p>
        <p>
          Diese Datenschutzerklärung informiert dich darüber, welche
          personenbezogenen Daten wir beim Besuch unserer Website und beim
          Einkauf in unserem Online-Shop verarbeiten, und über die Nutzung von
          Meta-Werbung (Meta Pixel).
        </p>
      </section>

      <section>
        <h2>Rechtsgrundlagen</h2>
        <p>
          Wir verarbeiten personenbezogene Daten auf Grundlage der
          Datenschutz-Grundverordnung (DSGVO) und des
          Telekommunikation-Digitale-Dienste-Datenschutz-Gesetzes (TDDDG):
        </p>
        <ul>
          <li>
            <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs.
            1 TDDDG), z. B. für Meta Pixel und den Newsletter.
          </li>
          <li>
            <strong>Vertragserfüllung</strong> (Art. 6 Abs. 1 lit. b DSGVO), z.
            B. für die Abwicklung von Bestellungen.
          </li>
          <li>
            <strong>Rechtliche Verpflichtung</strong> (Art. 6 Abs. 1 lit. c
            DSGVO), z. B. steuer- und handelsrechtliche Aufbewahrungspflichten.
          </li>
          <li>
            <strong>Berechtigtes Interesse</strong> (Art. 6 Abs. 1 lit. f
            DSGVO), z. B. für den sicheren und stabilen Betrieb der Website.
          </li>
        </ul>
      </section>

      <section>
        <h2>Hosting und Shop-System: Shopify</h2>
        <p>
          Unsere Website und unser Online-Shop werden mit dem Shop-System
          Shopify betrieben. Anbieter für Kundinnen und Kunden in der EU ist
          Shopify International Limited, Victoria Buildings, 1-2 Haddington
          Road, Dublin 4, D04 XN32, Irland. Muttergesellschaft ist Shopify Inc.,
          151 O’Connor Street, Ground floor, Ottawa, Ontario, K2P 2L8, Kanada.
          Dadurch können Daten auch in Länder außerhalb der EU (Kanada, USA)
          übermittelt werden.
        </p>
        <p>
          <strong>Verarbeitete Daten:</strong> IP-Adresse, Datum und Uhrzeit des
          Zugriffs, aufgerufene Seiten, Browser- und Geräteinformationen,
          Referrer-URL sowie die Daten, die du im Shop oder im Checkout eingibst
          (Name, Adresse, E-Mail-Adresse, Bestelldaten).
        </p>
        <p>
          <strong>Zweck und Rechtsgrundlage:</strong> Bereitstellung der Website
          und des Shops, Gewährleistung von Sicherheit und Stabilität sowie
          Abwicklung von Bestellungen. Rechtsgrundlage sind Art. 6 Abs. 1 lit. f
          DSGVO (technischer Betrieb) und Art. 6 Abs. 1 lit. b DSGVO
          (Bestellabwicklung).
        </p>
        <p>
          <strong>Drittlandübermittlung:</strong> Die Übermittlung in
          Drittländer stützt sich auf Standardvertragsklauseln der
          EU-Kommission und, soweit anwendbar, auf eine Zertifizierung nach dem
          EU-US Data Privacy Framework bzw. einen Angemessenheitsbeschluss der
          EU-Kommission.
        </p>
        <p>
          Mit Shopify besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28
          DSGVO.
        </p>
        <p>
          Weitere Informationen:{" "}
          <External href="https://www.shopify.com/de/legal/datenschutz" />
        </p>
        <h3>Server-Logdateien</h3>
        <p>
          Bei jedem Aufruf der Website werden automatisch Informationen in
          Server-Logdateien gespeichert, die dein Browser übermittelt:
          IP-Adresse, Browsertyp und -version, Hostname, Zeitpunkt des Zugriffs,
          Referrer-URL, aufgerufene Seite und übertragene Datenmenge. Wir
          verarbeiten diese Daten, um die Website auszuliefern, ihren sicheren
          Betrieb zu gewährleisten sowie Angriffe und Missbrauch zu erkennen
          (Art. 6 Abs. 1 lit. f DSGVO). Eine Zuordnung zu einer Person erfolgt
          nur, wenn dies zur Aufklärung eines Angriffs oder einer Störung
          erforderlich ist. Die Logdateien werden gelöscht, sobald sie dafür
          nicht mehr benötigt werden.
        </p>
      </section>

      <section>
        <h2>Cookies und ähnliche Technologien</h2>
        <p>
          Unsere Website verwendet <strong>technisch notwendige Cookies</strong>
          , z. B. für den Warenkorb, den Checkout und die Sicherheit. Dafür ist
          keine Einwilligung erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
        </p>
        <p>
          <strong>Marketing-Cookies</strong> (Meta Pixel) setzen wir
          ausschließlich ein, wenn du im Cookie-Banner aktiv eingewilligt hast.
          Ohne Einwilligung wird der Meta Pixel nicht geladen.
        </p>
        <p>
          Deine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft
          widerrufen, indem du die Cookie-Einstellungen erneut aufrufst und
          deine Auswahl änderst:
        </p>
        <p>
          <CookieSettingsButton />
        </p>
        <p>Du kannst Cookies außerdem in deinem Browser blockieren oder löschen:</p>
        <ul>
          <li>
            Chrome:{" "}
            <External href="https://support.google.com/chrome/answer/95647?hl=de" />
          </li>
          <li>
            Safari:{" "}
            <External href="https://support.apple.com/de-de/guide/safari/sfri11471/mac" />
          </li>
          <li>
            Firefox:{" "}
            <External href="https://support.mozilla.org/de/kb/cookies-und-website-daten-in-firefox-loschen" />
          </li>
          <li>
            Edge:{" "}
            <External href="https://support.microsoft.com/de-de/edge/manage-cookies-in-microsoft-edge-view-allow-block-delete-and-use" />
          </li>
        </ul>
      </section>

      <section>
        <h2>Bestellung und Kundenkonto</h2>
        <p>
          <strong>Bestellung:</strong> Bei einer Bestellung verarbeiten wir die
          Daten, die du im Checkout angibst: E-Mail-Adresse, Name, Liefer- und
          Rechnungsadresse, bestellte Produkte und Zahlungsinformationen.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Ohne diese Angaben
          können wir keinen Vertrag mit dir abschließen.
        </p>
        <p>
          <strong>Kundenkonto:</strong> Wenn du dich im Shop anmeldest bzw. ein
          Konto anlegst, speichern wir deine Kontodaten und Bestellhistorie,
          damit du künftige Bestellungen schneller abwickeln kannst (Art. 6 Abs.
          1 lit. b DSGVO).
        </p>
        <p>
          <strong>Versand:</strong> Zur Lieferung geben wir Name und
          Lieferadresse (ggf. E-Mail-Adresse oder Telefonnummer für
          Sendungsinformationen) an das von uns beauftragte
          Versandunternehmen weiter.
        </p>
        <p>
          <strong>Steuer und Buchhaltung:</strong> Rechnungs- und Bestelldaten
          bewahren wir entsprechend den gesetzlichen handels- und
          steuerrechtlichen Aufbewahrungspflichten auf (Art. 6 Abs. 1 lit. c
          DSGVO).
        </p>
      </section>

      <section>
        <h2>Zahlungsdienstleister</h2>
        <p>
          Im Checkout bieten wir folgende Zahlungsarten an. Dabei werden die für
          die Zahlung erforderlichen Daten (Name, Adresse, E-Mail-Adresse,
          Bestellbetrag, Zahlungsdaten) an den jeweiligen Anbieter übermittelt.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
        </p>
        <ul>
          <li>
            <strong>PayPal:</strong> PayPal (Europe) S.à r.l. et Cie, S.C.A.,
            22-24 Boulevard Royal, L-2449 Luxemburg. Datenschutzerklärung:{" "}
            <External href="https://www.paypal.com/de/legalhub/privacy-full" />
          </li>
          <li>
            <strong>Shop Pay (Shopify):</strong> Shop Pay ist ein Zahlungs- und
            Checkout-Dienst von Shopify. Bei Nutzung werden deine Kontakt-,
            Liefer- und Zahlungsdaten durch Shopify verarbeitet und können für
            künftige Bestellungen gespeichert werden. Datenschutzerklärung:{" "}
            <External href="https://shop.app/legal/privacy-policy" />
          </li>
          <li>
            <strong>Google Pay:</strong> Google Ireland Limited, Gordon House,
            Barrow Street, Dublin 4, Irland. Datenschutzerklärung:{" "}
            <External href="https://policies.google.com/privacy" />
          </li>
        </ul>
        <p>
          Bei Anbietern mit Sitz oder Muttergesellschaft außerhalb der EU
          erfolgt die Übermittlung auf Grundlage von Standardvertragsklauseln
          und/oder einer Zertifizierung nach dem EU-US Data Privacy Framework.
        </p>
      </section>

      <section>
        <h2>Kontaktaufnahme</h2>
        <p>
          Wenn du uns per E-Mail, Telefon oder auf anderem elektronischem Weg
          kontaktierst, verarbeiten wir deine Angaben (z. B. Name,
          Kontaktdaten, Inhalt der Anfrage) zur Bearbeitung deiner Anfrage.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn die Anfrage mit
          einem Vertrag zusammenhängt, sonst Art. 6 Abs. 1 lit. f DSGVO
          (effektive Kommunikation). Die Daten werden gelöscht, sobald die
          Anfrage erledigt ist und keine Aufbewahrungspflichten
          entgegenstehen.
        </p>
      </section>

      <section>
        <h2>Newsletter und E-Mail-Werbung</h2>
        <p>
          Im Checkout kannst du ein Kästchen aktivieren, um Neuigkeiten und
          Angebote per E-Mail zu erhalten. Nur wenn du es aktivierst, verwenden
          wir deine E-Mail-Adresse für Werbe-E-Mails. Rechtsgrundlage ist deine
          Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du kannst sie jederzeit
          widerrufen, z. B. über den Abmeldelink in jeder E-Mail oder per
          Nachricht an {email}.
        </p>
      </section>

      <section>
        <h2>Meta Pixel (Facebook- und Instagram-Werbung)</h2>
        <p>
          Wenn du im Cookie-Banner eingewilligt hast, verwenden wir den Meta
          Pixel der Meta Platforms Ireland Limited, Merrion Road, Dublin 4, D04
          X2K5, Irland („Meta“).
        </p>
        <p>
          <strong>Zweck:</strong> Wir messen damit den Erfolg unserer Anzeigen
          auf Facebook und Instagram (Conversion-Messung), zeigen Besucherinnen
          und Besuchern unserer Website gezielt Werbung an (Remarketing) und
          erstellen Zielgruppen für Werbung („Custom Audiences“, „Lookalike
          Audiences“).
        </p>
        <p>
          <strong>Verarbeitete Daten:</strong> Meta Pixel setzt Cookies und
          übermittelt Informationen über dein Verhalten auf unserer Website, z.
          B. aufgerufene Seiten, Produktansichten, Warenkorb- und
          Kaufvorgänge, Browser- und Geräteinformationen, IP-Adresse sowie
          Cookie-Kennungen. Meta kann diese Daten mit deinem Facebook- oder
          Instagram-Konto verknüpfen, wenn du dort angemeldet bist, und für
          eigene Zwecke verwenden. Wir erhalten von Meta nur aggregierte
          Auswertungen und können daraus keine einzelnen Personen erkennen.
        </p>
        <p>
          <strong>Rechtsgrundlage:</strong> Ausschließlich deine Einwilligung
          (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Ohne Einwilligung
          wird der Meta Pixel nicht aktiviert.
        </p>
        <p>
          <strong>Gemeinsame Verantwortlichkeit:</strong> Für die Erhebung und
          Übermittlung der Daten an Meta über den Pixel sind wir und Meta
          gemeinsam verantwortlich (Art. 26 DSGVO). Die Vereinbarung findest du
          hier:{" "}
          <External href="https://www.facebook.com/legal/controller_addendum" />
          . Für die anschließende Verarbeitung durch Meta ist Meta allein
          verantwortlich. Betroffenenrechte kannst du bei uns oder direkt bei
          Meta geltend machen; Informationen dazu findest du in der
          Datenrichtlinie von Meta:{" "}
          <External href="https://www.facebook.com/privacy/policy" />
        </p>
        <p>
          <strong>Drittlandübermittlung:</strong> Meta kann Daten in die USA
          übermitteln. Dies erfolgt auf Grundlage von Standardvertragsklauseln
          und der Zertifizierung von Meta nach dem EU-US Data Privacy
          Framework.
        </p>
        <p>
          <strong>Widerruf und Einstellungen:</strong> Du kannst deine
          Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem
          du die Cookie-Einstellungen auf unserer Website aufrufst und die
          Auswahl änderst. Die Rechtmäßigkeit der bis dahin erfolgten
          Verarbeitung bleibt unberührt. Zusätzlich kannst du in deinem Konto
          die Werbeeinstellungen anpassen (
          <External href="https://www.facebook.com/adpreferences" />) oder über
          die European Interactive Digital Advertising Alliance Werbung abwählen
          (<External href="https://www.youronlinechoices.eu" />
          ).
        </p>
        <p>
          Wenn du jünger als 16 Jahre bist, ist deine Einwilligung nur mit
          Zustimmung der Erziehungsberechtigten wirksam.
        </p>
      </section>

      <section>
        <h2>Weitergabe von Daten</h2>
        <p>
          Wir geben deine Daten nur weiter, wenn dies für die Vertragserfüllung
          erforderlich ist (z. B. an Zahlungs- und Versanddienstleister), du
          eingewilligt hast, wir gesetzlich dazu verpflichtet sind oder ein
          berechtigtes Interesse besteht. Dienstleister, die in unserem Auftrag
          Daten verarbeiten (z. B. Shopify), sind durch
          Auftragsverarbeitungsverträge gebunden.
        </p>
      </section>

      <section>
        <h2>Speicherdauer</h2>
        <p>
          Wir speichern personenbezogene Daten nur so lange, wie es der
          jeweilige Zweck erfordert. Bestell- und Rechnungsdaten bewahren wir
          für die Dauer der gesetzlichen Aufbewahrungsfristen auf (nach
          Handels- und Steuerrecht bis zu zehn Jahre). Daten, die auf deiner
          Einwilligung beruhen, speichern wir bis zum Widerruf. Deine Auswahl
          im Cookie-Banner wird im lokalen Speicher deines Browsers gespeichert,
          bis du sie änderst oder die Websitedaten in deinem Browser löschst.
        </p>
      </section>

      <section>
        <h2>Deine Rechte</h2>
        <p>Du hast nach der DSGVO folgende Rechte:</p>
        <ul>
          <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>
            Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Art.
            7 Abs. 3 DSGVO)
          </li>
          <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO)</li>
        </ul>
        <p>
          <strong>Widerspruchsrecht:</strong> Soweit wir Daten auf Grundlage
          berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten,
          kannst du aus Gründen, die sich aus deiner besonderen Situation
          ergeben, jederzeit Widerspruch einlegen. Wir verarbeiten die Daten
          dann nicht mehr, es sei denn, wir können zwingende schutzwürdige
          Gründe nachweisen oder die Verarbeitung dient der Geltendmachung,
          Ausübung oder Verteidigung von Rechtsansprüchen. Der Verwendung
          deiner Daten für Direktwerbung kannst du jederzeit widersprechen.
        </p>
        <p>Zur Ausübung deiner Rechte schreibe uns an {email}.</p>
        <p>
          <strong>Zuständige Aufsichtsbehörde:</strong> Berliner Beauftragte
          für Datenschutz und Informationsfreiheit, Alt-Moabit 59-61, 10555
          Berlin, <External href="https://www.datenschutz-berlin.de" />
        </p>
      </section>

      <section>
        <h2>Datensicherheit</h2>
        <p>
          Unsere Website nutzt eine verschlüsselte Übertragung (SSL/TLS). Du
          erkennst sie am Schloss-Symbol im Browser und daran, dass die Adresse
          mit „https“ beginnt.
        </p>
      </section>

      <section>
        <h2>Änderungen dieser Datenschutzerklärung</h2>
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich unsere
          Verarbeitungen oder die Rechtslage ändern. Es gilt die jeweils
          aktuelle Fassung auf dieser Seite.
        </p>
      </section>
    </LegalPage>
  );
}
