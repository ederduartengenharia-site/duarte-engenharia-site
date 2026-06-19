import Hero from "@/components/home/Hero";
import Diferenciais from "@/components/home/Diferenciais";
import AreasAtuacao from "@/components/home/AreasAtuacao";
import SegurancaDestaque from "@/components/home/SegurancaDestaque";
import ResponsavelTecnico from "@/components/home/ResponsavelTecnico";
import Setores from "@/components/home/Setores";
import Metodologia from "@/components/home/Metodologia";
import Tecnologias from "@/components/home/Tecnologias";
import ProdutosDigitais from "@/components/home/ProdutosDigitais";
import Depoimentos from "@/components/home/Depoimentos";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Diferenciais />
      <AreasAtuacao />
      <SegurancaDestaque />
      <ResponsavelTecnico />
      <Setores />
      <Metodologia />
      <Tecnologias />
      <ProdutosDigitais />
      <Depoimentos />
      <CTA />
    </>
  );
}
