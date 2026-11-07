import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleEnd } from "@/components/v2/blog/article-end";
import { H2, P, Strong } from "@/components/blog/prose";
import { getArticle } from "@/lib/blog";

// French edition of the article. Same structure, ids and images as the English
// one so anchors and layout match.
const ASSETS = "https://assets.gacksconsulting.com/blogs/aug-01";

const article = getArticle("your-business-shouldnt-adapt-to-its-software", "fr")!;

export function ArticleViewFr() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <ReadingProgress targetId="article-body" />

      <ArticleHero article={article}>
        Votre entreprise ne devrait pas avoir à s&apos;adapter à{" "}
        <span className="text-brand-display">son logiciel</span>
      </ArticleHero>

      <div className="mx-auto max-w-[760px] px-4 pt-12 sm:px-6">
        <article id="article-body">
          <H2 id="the-tool-pile-up">L&apos;empilement d&apos;outils</H2>
          <P>
            La plupart des entreprises que nous rencontrons ne manquent pas de logiciels. Elles en sont submergées. Un
            tableur pour le stock que seule une personne comprend vraiment, et que tous les autres ont peur de toucher
            depuis qu&apos;une formule a cassé il y a six mois. Un CRM dans lequel la moitié de l&apos;équipe a
            discrètement cessé de se connecter, si bien que la moitié de l&apos;historique des clients vit en réalité dans
            la boîte mail de quelqu&apos;un. Un outil de facturation qui n&apos;a jamais communiqué avec aucun des deux, si
            bien que quelqu&apos;un ressaisit la même commande à la main avant qu&apos;elle ne soit enfin facturée. Un
            dossier de documents que personne ne retrouve deux fois, surtout pas le jour où la personne qui l&apos;a
            enregistré est en congé. Vous connaissez la chanson : remonter dans WhatsApp pour retrouver un devis envoyé il
            y a deux mois, ou demander autour de soi au bureau parce que plus personne n&apos;est sûr du bon chiffre.
          </P>
          <P>
            Rien n&apos;est connecté : chaque nouveau client oblige donc à saisir les mêmes informations à trois endroits
            différents, et &laquo;&nbsp;quels sont nos chiffres ce mois-ci&nbsp;&raquo; dépend entièrement de la personne à
            qui vous posez la question et de l&apos;onglet qu&apos;elle a ouvert.
          </P>
          <P>
            Ce n&apos;est pas un problème de discipline. C&apos;est ce qui arrive quand une entreprise grandit plus vite que
            les outils qui la tiennent ensemble.
          </P>

          <H2 id="what-we-build-instead">Ce que nous construisons à la place</H2>

          <ArticleImage
            src={`${ASSETS}/software.png`}
            alt="Tableau de bord de logiciel sur mesure réunissant gestion des clients, stock, devis et outils internes sur une seule plateforme"
            width={1014}
            height={608}
            frame={false}
            caption="Tableaux de bord, gestion des clients, stock, devis et outils internes : une seule plateforme au lieu de cinq."
          />

          <P>
            Un logiciel sur mesure ne consiste pas à réinventer la roue. Il s&apos;agit de réunir vos{" "}
            <Strong>tableaux de bord, la gestion des clients, le stock, les devis</Strong> et vos outils internes au même
            endroit, conçus autour du fonctionnement réel de votre entreprise, et non autour de ce qu&apos;un modèle avait
            supposé.
          </P>

          <ArticleImage
            src={`${ASSETS}/connected%20processes.png`}
            alt="Schéma montrant le CRM, la facturation, le stock et les outils de paiement connectés autour d’un même ensemble de données d’entreprise"
            width={1098}
            height={423}
            frame={false}
            caption="Des outils qui se parlent enfin, au lieu que chacun garde sa propre copie des données."
          />

          <P>
            Des données cloisonnées deviennent une source de vérité partagée. La saisie répétée devient un seul formulaire
            qui met tout à jour. Les étapes supplémentaires avec lesquelles vous avez fini par composer disparaissent,
            parce que personne ne les avait conçues exprès : c&apos;est simplement ce qui arrive quand cinq outils
            différents tentent de faire fonctionner une seule entreprise.
          </P>

          <H2 id="the-part-we-cant-automate">Ce que nous ne pouvons pas automatiser</H2>
          <P>
            Nous ne pouvons pas vous dire comment votre entreprise doit fonctionner. Vous le savez déjà mieux que nous ne
            le saurons jamais. Ce que nous pouvons faire, c&apos;est construire la technologie autour de votre activité,
            plutôt que de vous demander d&apos;organiser votre activité autour de la technologie.
          </P>
          <P>
            Si vous passez plus de temps à déplacer des informations d&apos;un outil à l&apos;autre qu&apos;à vous en
            servir, c&apos;est généralement le signe qu&apos;il est temps d&apos;en parler.
          </P>
        </article>
      </div>

      <ArticleEnd slug="your-business-shouldnt-adapt-to-its-software" />
    </div>
  );
}
