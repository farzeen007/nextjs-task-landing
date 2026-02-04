"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useAdmin } from "@/app/Providers/AdminContext";
import { EditContent } from "../contentUpdate/EditContent";

export function Faq({ faqData }) {
  const { isAdmin } = useAdmin();

  return (
    <section className="app-container max-w-full px-4 sm:px-6 lg:max-w-4xl lg:px-0 mx-auto py-10 sm:py-12 lg:py-15">
      <div className="max-w-full lg:max-w-120.5 mx-auto mb-6 sm:mb-8 lg:mb-10 text-center">
        <h2 className="text-primary font-semibold text-lg sm:text-2xl md:text-4xl lg:text-[48px] leading-snug sm:leading-tight lg:leading-[120%] tracking-[-0.02em] mb-3 sm:mb-4 lg:mb-5">
          Frequently Asked Questions
        </h2>
        <p className="text-base sm:text-lg lg:text-lg leading-[150%] sm:leading-[160%] tracking-[-0.012em] text-muted">
          Get answers to common questions about our AI health assistant app
        </p>
      </div>

      <Accordion type="single" collapsible defaultValue={faqData[0]?.value}>
        {faqData?.map((item, index) => (
          <AccordionItem value={item?.value} key={item?.value}>
            <AccordionTrigger className="text-base sm:text-lg md:text-xl lg:text-3xl leading-snug sm:leading-tight lg:leading-tight tracking-[-0.02em] hover:no-underline cursor-pointer text-black data-[state=open]:text-[#3772FF]">
              {item?.trigger}
              {isAdmin && (
                <EditContent
                  currentData={item.trigger}
                  title="Edit Question"
                  keyPath={`faq.${index}.trigger`}
                />
              )}
            </AccordionTrigger>

            <AccordionContent className="font-medium text-sm sm:text-base md:text-lg lg:text-2xl leading-snug sm:leading-normal lg:leading-snug tracking-[-0.012em] text-black/50">
              {item?.content}
              {isAdmin && (
                <EditContent
                  currentData={item.content}
                  title="Edit Answer"
                  keyPath={`faq.${index}.content`}
                />
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
