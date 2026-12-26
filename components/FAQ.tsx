import { useTranslations } from "next-intl";
import MarkdownText from "@/components/MarkdownText";
import Image from "next/image";
import { images } from "@/app/assets/images";
import { IMAGE_QUALITY } from "@/lib/constants";
import { FAQAccordion } from "@/components/FAQAccordion";

interface FAQProps {
  className?: string;
}

export function FAQ({}: FAQProps) {
  const t = useTranslations("component.faq");
  const alt = useTranslations("imageAlt");

  const items = t.raw("items") as Array<{
    question: string;
    answer: string;
  }>;

  return (
    <section id="FAQ">
      <div className="container">
        <Image
          src={images.peopleImage}
          alt={alt("peopleImage")}
          className="w-full h-full object-cover aspect-[3/2] lg:aspect-[3/1] mb-8 lg:mb-16"
          quality={IMAGE_QUALITY}
          sizes="(min-width: 1540px) 1440px, calc(100vw - 3rem)"
        />
      </div>
      <div className="container grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2">
        <div>
          <div className="mb-4 md:mb-8 max-w-[400px]">
            <MarkdownText>{t("title")}</MarkdownText>
          </div>
          <MarkdownText className="content p-base max-w-xl">
            {t("description")}
          </MarkdownText>
        </div>
        <div>
          <div className="max-w-3xl">
            <FAQAccordion
              items={items.map((item) => ({
                question: item.question,
                answer: (
                  <MarkdownText className="pb-8 pl-6 md:pl-12 p-base">
                    {item.answer}
                  </MarkdownText>
                ),
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
