import HeroBanner from "@/components/HeroBanner";
import TextComponent from "@/components/TextComponent";

import { getHeroBanner } from "@/lib/getHeroBanner";
import { getTextComponent } from "@/lib/getTextComponent";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [heroData, textData] = await Promise.all([
    getHeroBanner(),
    getTextComponent(),
  ]);

  return (
    <main>
      {heroData && (
        <HeroBanner
          title={heroData.title}
          description={heroData.description}
          cta_text={heroData.cta_text}
          cta_url={heroData.cta_url}
        />
      )}
      <br/>
      <br/>
      {textData && (
        <TextComponent
          title={textData.title}
          description={textData.description}
        />
      )}
    </main>
  );
}