import { ArticleHero } from "@/components/blog/article-hero";
import { ArticleImage } from "@/components/blog/article-image";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ArticleEnd } from "@/components/v2/blog/article-end";
import { H2, P, Strong } from "@/components/blog/prose";
import { getArticle } from "@/lib/blog";

// French edition of the article. Same structure, ids and images as the English
// one so anchors and layout match.
const article = getArticle("ai-generated-design-isnt-a-brand-strategy", "fr")!;

export function ArticleViewFr() {
  return (
    <div data-v2 className="bg-canvas text-fg">
      <ReadingProgress targetId="article-body" />

      <ArticleHero article={article}>
        Vous utilisez encore l&apos;<span className="text-brand-display">IA</span> pour générer vos visuels ?
      </ArticleHero>

      <div className="mx-auto max-w-[760px] px-4 pt-12 sm:px-6">
        <article id="article-body">
          <P>
            On vous comprend. Il vous faut une publication pour les réseaux sociaux avant midi, un flyer pour une offre
            qui commence demain, ou simplement quelque chose, n&apos;importe quoi, qui rende le carré vide d&apos;Instagram
            moins vide. Alors vous ouvrez un outil d&apos;IA, vous tapez &laquo;&nbsp;rends ça professionnel&nbsp;&raquo; et
            vous choisissez la proposition la moins étrange.
          </P>
          <P>
            Cela semble efficace. C&apos;est aussi le moment où vous avez discrètement confié une partie de votre entreprise
            à quelque chose qui ne sait pas ce que vous vendez, qui vous essayez d&apos;atteindre, ni pourquoi quelqu&apos;un
            vous choisirait plutôt que l&apos;entreprise deux portes plus loin.
          </P>
          <P>
            L&apos;IA peut créer une image en quelques secondes. Elle ne peut pas prendre les décisions dont votre marque a
            besoin. Une publication léchée n&apos;est pas la même chose qu&apos;un design réfléchi, et ce n&apos;est
            certainement pas une marque.
          </P>

          <H2 id="the-same-layout-problem">Le problème de la mise en page identique</H2>
          <P>
            Demandez à un outil d&apos;IA une promotion pour un restaurant, une campagne beauté ou un flyer d&apos;entreprise,
            et vous obtiendrez souvent la même recette familière : du texte surdimensionné, des couleurs criardes, des
            images façon banque d&apos;images et une mise en page qui pourrait appartenir à presque n&apos;importe qui. Parce
            que, d&apos;une certaine façon, c&apos;est le cas.
          </P>
          <P>
            Cela peut sembler correct quand vous le regardez seul sur votre téléphone. Mais placez-le à côté de dix autres
            entreprises qui font exactement la même chose, et il n&apos;a rien à dire sur la raison pour laquelle quelqu&apos;un
            devrait choisir <Strong>vous</Strong>. La reconnaissance ne vient pas du résultat le plus chargé visuellement.
            Elle vient de bons choix, faits de manière cohérente.
          </P>

          <ArticleImage
            src="https://assets.gacksconsulting.com/blogs/aug-02/aiposters.png"
            alt="Exemples d’affiches promotionnelles génériques et criardes générées par IA, qui utilisent des mises en page et un langage visuel similaires"
            width={1100}
            height={530}
            wide
            priority
            chrome={false}
            frame={false}
          />

          <H2 id="context-is-the-work">Le contexte, c&apos;est le travail</H2>
          <P>
            Un prompt ne sait pas que vos clients demandent toujours le prix avant toute autre chose. Il ne sait pas que
            votre meilleur atout est en réalité votre service après-vente, ou que ce qui vous distingue paraît ennuyeux
            tant que personne ne l&apos;explique correctement. Il ne connaît ni vos objectifs commerciaux, ni votre public
            cible, ni la raison pour laquelle vos meilleurs clients reviennent.
          </P>
          <P>
            Et non, on ne devrait pas attendre de vous que vous sachiez traduire tout cela en mise en page. C&apos;est
            précisément le travail que vous refilez à l&apos;IA quand vous lui demandez de &laquo;&nbsp;faire une
            publication&nbsp;&raquo; au lieu de laisser quelqu&apos;un comprendre d&apos;abord l&apos;entreprise. Ces détails
            ne sont pas des finitions. Ils sont le fondement d&apos;un design utile.
          </P>

          <ArticleImage
            src="/design/brand-identity-flatlay.png"
            alt="Supports d’identité de marque GACKS : cartes imprimées, papeterie et emballages"
            width={1440}
            height={960}
            frame={false}
            caption="Une identité visuelle forte se construit à partir de décisions qui fonctionnent ensemble, pas d’une seule image générée."
          />

          <H2 id="design-needs-judgment">Le design demande du jugement</H2>
          <P>
            Le design n&apos;est pas de la décoration ajoutée une fois le vrai travail terminé. C&apos;est ce qui rend le vrai
            travail clair. La typographie doit créer une hiérarchie. La couleur doit soutenir le message. L&apos;espacement
            doit faciliter la compréhension. La mise en page doit conduire le client vers la prochaine action utile au
            lieu de lui faire fournir un effort.
          </P>
          <P>
            L&apos;IA a déjà vu ces conventions, elle peut donc en copier la forme. Mais elle ne sait pas quand simplifier,
            quand enfreindre une règle ni ce qui compte le plus pour votre public. Cela relève du jugement humain. C&apos;est
            lui qui transforme un assemblage d&apos;éléments séduisants en communication claire, et qui fait fonctionner une
            marque sur votre site web, vos réseaux sociaux, vos documents et dans ces petits moments où les clients
            décident si vous paraissez crédible.
          </P>

          <H2 id="use-ai-with-purpose">Utilisez l&apos;IA avec discernement</H2>
          <P>
            Nous ne sommes pas contre l&apos;IA. Elle peut aider pour la recherche, les premiers concepts et pour accélérer
            certaines parties d&apos;un flux de travail. Utilisez-la pour sortir d&apos;une impasse, explorer ou réduire les
            tâches répétitives. Mais ne l&apos;utilisez pas comme excuse pour faire l&apos;impasse sur la réflexion qui
            sous-tend votre marque.
          </P>
          <P>
            Votre entreprise mérite mieux que ce qu&apos;un prompt a produit en trente secondes. Elle mérite une identité
            visuelle construite autour de vos objectifs, de votre public et de la différence que seule votre entreprise
            peut offrir.
          </P>
        </article>
      </div>

      <ArticleEnd slug="ai-generated-design-isnt-a-brand-strategy" />
    </div>
  );
}
