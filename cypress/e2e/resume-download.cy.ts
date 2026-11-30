const RESUME_DOWNLOADS = [
  { locale: "en", theme: "light", path: "/pdf/morteza-vahdati-en.pdf" },
  { locale: "en", theme: "dark", path: "/pdf/morteza-vahdati-en-dark.pdf" },
  { locale: "fa", theme: "light", path: "/pdf/morteza-vahdati-fa.pdf" },
  { locale: "fa", theme: "dark", path: "/pdf/morteza-vahdati-fa-dark.pdf" },
] as const

describe("Theme- and locale-aware resume downloads", () => {
  RESUME_DOWNLOADS.forEach(({ locale, theme, path }) => {
    it(`uses the ${theme} ${locale} resume from both download buttons`, () => {
      cy.visitLocale(locale, "", { theme })

      if (theme === "dark") {
        cy.get("html").should("have.class", "dark")
      } else {
        cy.get("html").should("not.have.class", "dark")
      }

      cy.get("#hero a[download]")
        .should("have.attr", "href", path)
        .and("have.attr", "download")
      cy.get("#about a[download]")
        .should("have.attr", "href", path)
        .and("have.attr", "download")

      cy.request({ url: path, encoding: "binary" }).then(({ status, headers, body }) => {
        expect(status).to.eq(200)
        expect(headers["content-type"]).to.include("application/pdf")
        expect(body.slice(0, 5)).to.eq("%PDF-")
      })
    })
  })
})
