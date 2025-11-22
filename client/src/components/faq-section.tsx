import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is the price negotiable?",
    answer: "Yes, chat directly with verified seller – no commission.",
    keyword: "negotiable used cars"
  },
  {
    question: "What does 'AI-verified' mean?",
    answer: "42-point multi-LLM check + RTO API → fraud probability < 2%.",
    keyword: "AI verification car"
  },
  {
    question: "Can I get the car delivered home?",
    answer: "Available in Hyderabad; Delhi-NCR launching soon. Book during chat.",
    keyword: "home delivery car"
  },
  {
    question: "Do you provide loan/EMI?",
    answer: "We show live EMI quotes from 5 NBFCs; you choose.",
    keyword: "used car EMI"
  },
  {
    question: "What if the car has an accident history?",
    answer: "We flag 'Major Accident' in card; minor ones drop price 8-12%.",
    keyword: "accident history check"
  },
  {
    question: "Is there a return window?",
    answer: "7-day / 1,000 km no-questions return (Hyderabad).",
    keyword: "return used car"
  },
  {
    question: "Who handles RC transfer?",
    answer: "We do it online; takes 8 working days.",
    keyword: "RC transfer online"
  },
  {
    question: "Are prices inclusive of taxes?",
    answer: "Listed price is ex-showroom; RTO + insurance extra.",
    keyword: "on-road price used car"
  }
];

export function FAQSection() {
  return (
    <section id="faq" className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Everything you need to know about CarArth
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 sm:px-6 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200"
              data-testid={`faq-item-${index}`}
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-semibold hover:no-underline py-4 sm:py-5 text-gray-900 dark:text-white">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 dark:text-gray-300 text-sm sm:text-base pb-4 sm:pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:connect@cararth.com"
            className="inline-flex items-center justify-center px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-colors min-h-[44px] shadow-md hover:shadow-lg"
            data-testid="button-contact-faq"
          >
            📧 Contact us at connect@cararth.com
          </a>
        </div>
      </div>
    </section>
  );
}
