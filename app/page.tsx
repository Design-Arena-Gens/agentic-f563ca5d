/* eslint-disable react/no-unescaped-entities */
const today = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric"
}).format(new Date());

const achievements = [
  "Pilotage réussi du projet de modernisation de la plateforme client, livré trois semaines avant la date prévue tout en respectant le budget.",
  "Augmentation de 18 % du taux de satisfaction client sur les six derniers mois grâce aux initiatives de suivi et de formation mises en place.",
  "Participation active au rayonnement de l'entreprise en représentant l'équipe lors de conférences sectorielles et en publiant deux articles de référence."
];

export default function Page() {
  return (
    <main>
      <header>
        <p>{today}</p>
        <div className="address-block">
          <span>Monsieur le Directeur Général,</span>
          <span>[Nom de l'entreprise]</span>
          <span>[Adresse de l'entreprise]</span>
        </div>
        <h1>Demande d'entretien pour révision salariale</h1>
      </header>
      <section className="letter-body">
        <p>
          Salarié(e) au sein de {"[Nom du département]"} depuis {"[X]"} ans, je souhaite vous
          faire part de mon désir d'échanger autour de l'évolution de ma rémunération. Les
          résultats obtenus ces derniers mois confirment l'engagement que je mets à servir la
          stratégie de l'entreprise et à faire progresser nos indicateurs clés.
        </p>
        <div className="highlights">
          <h2>Contributions marquantes</h2>
          <ul>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <p>
          Cette progression durable de la performance est le fruit d'investissements personnels
          constants, tant sur le plan opérationnel que dans le développement de nouvelles
          compétences. Elle a généré un impact mesurable, notamment sur {"[Indicateur chiffré]"}.
        </p>
        <p>
          Conformément aux standards du marché pour un poste équivalent et aux responsabilités
          supplémentaires assumées, une revalorisation salariale me paraîtrait cohérente. Elle
          renforcerait ma motivation à porter des projets transverses structurants pour
          l'entreprise dans les prochains mois.
        </p>
        <p>
          Je serais honoré(e) de pouvoir convenir avec vous d'un entretien afin de détailler ces
          propositions et d'envisager ensemble la modalité la plus adaptée.
        </p>
      </section>
      <section className="signature">
        <p>Je vous prie d'agréer, Monsieur le Directeur Général, l'expression de ma considération distinguée.</p>
        <p>[Votre nom]</p>
        <p>[Votre poste]</p>
      </section>
      <p className="footer-note">
        Personnalisez les champs entre crochets avec vos informations pour obtenir une lettre prête à être envoyée.
      </p>
    </main>
  );
}
