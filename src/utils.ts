type FaqProps = {
  question: string
  answer: string
}
export const createFaqStructureData = (faqList: Array<FaqProps>) => {
  return {
    '@context': 'https://schema.org',
    "@type": "FAQPage",
    mainEntity: faqList.map(({question, answer}, index) => {
      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer
        }
      }
    })
  }
}