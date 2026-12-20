/** Matches the scroll-padding-top pair in globals.css. */
const OFFSET = { mobile: 48, desktop: 64 };

/** The nav lands a section under the fixed bar, not flush with the viewport top. */
function assertLandedUnderNavbar(id: string, offset: number) {
  cy.get(`#${id}`, { timeout: 10000 }).should(($el) => {
    const top = $el[0].getBoundingClientRect().top;
    expect(top, `#${id} sits just under the navbar`).to.be.closeTo(offset, 4);
  });
}

describe("Section navigation", () => {
  beforeEach(() => {
    cy.visitLocale("en");
  });

  it("scrolls to a section and records the hash", () => {
    cy.contains("nav button", "Projects").click();
    cy.hash().should("eq", "#projects");
    cy.get("#projects").should("be.visible");
  });

  it("moves through intermediate positions when navigating to a section", () => {
    cy.window().then((win) => {
      cy.spy(win, "scrollTo").as("scrollTo");
    });
    cy.contains("nav button", "Education").click();
    cy.get("@scrollTo").should((spy) => {
      expect(spy.callCount).to.be.greaterThan(2);
    });
    cy.hash().should("eq", "#education");
  });

  it("navigates immediately when reduced motion is requested", () => {
    cy.visit("/en", {
      onBeforeLoad(win) {
        win.sessionStorage.setItem("intro-shown", "1");
        const matchMedia = win.matchMedia.bind(win);
        cy.stub(win, "matchMedia").callsFake((query: string) => {
          const result = matchMedia(query);
          if (query === "(prefers-reduced-motion: reduce)") {
            Object.defineProperty(result, "matches", { value: true });
          }
          return result;
        });
      },
    });
    cy.window().then((win) => cy.spy(win, "scrollTo").as("scrollTo"));
    cy.contains("nav button", "Education").click();
    cy.hash().should("eq", "#education");
    cy.get("@scrollTo").should("have.been.calledOnce");
  });

  it("lands the section below the fixed navbar", () => {
    cy.contains("nav button", "About").click();
    // The scroll is animated; wait for it to settle before measuring.
    cy.wait(1200);
    assertLandedUnderNavbar("about", OFFSET.desktop);
  });

  it("returns to the top from the brand button", () => {
    cy.contains("nav button", "Contact").click();
    cy.wait(1200);
    cy.window().its("scrollY").should("be.greaterThan", 100);

    cy.get("nav button").first().click();
    cy.wait(1200);
    cy.window().its("scrollY").should("be.lessThan", 5);
  });

  it("honours a hash in the visited URL", () => {
    cy.visitLocale("en", "#experience");
    cy.wait(1200);
    assertLandedUnderNavbar("experience", OFFSET.desktop);
  });
});

describe("Education navigation", () => {
  const locales = [
    { locale: "en" as const, label: "Education", menu: "Open or close menu" },
    { locale: "fa" as const, label: "تحصیلات", menu: "باز و بسته کردن منو" },
  ];

  locales.forEach(({ locale, label, menu }) => {
    it(`opens education from the desktop menu in ${locale}`, () => {
      cy.viewport(1280, 800);
      cy.visitLocale(locale);
      cy.contains("nav button", label).click();
      cy.hash().should("eq", "#education");
      cy.contains("nav button", label).should("have.attr", "aria-current", "location");
      cy.wait(1200);
      assertLandedUnderNavbar("education", OFFSET.desktop);
    });

    it(`opens education and closes the mobile menu in ${locale}`, () => {
      cy.viewport(375, 667);
      cy.visitLocale(locale);
      cy.get(`[aria-label="${menu}"]`).click();
      cy.get('[data-testid="mobile-menu"]').contains("button", label).click();
      cy.get('[data-testid="mobile-menu"]').should("not.exist");
      cy.hash().should("eq", "#education");
      cy.wait(1200);
      assertLandedUnderNavbar("education", OFFSET.mobile);
    });
  });
});

describe("Smooth section navigation", () => {
  const sections = [
    ["about", "About", "درباره من"],
    ["skills", "Skills", "مهارت‌ها"],
    ["experience", "Experience", "تجربه کاری"],
    ["education", "Education", "تحصیلات"],
    ["projects", "Projects", "پروژه‌ها"],
    ["contact", "Contact", "ارتباط"],
  ];

  (["en", "fa"] as const).forEach((locale) => {
    it(`lands on every section in ${locale}`, () => {
      cy.viewport(1280, 800);
      cy.visitLocale(locale);
      sections.forEach(([id, en, fa]) => {
        cy.contains("nav button", locale === "fa" ? fa : en).click();
        cy.hash().should("eq", `#${id}`);
        cy.get(`#${id}`, { timeout: 10000 }).should(($section) => {
          const el = $section[0];
          const win = el.ownerDocument.defaultView!;
          const maxY = el.ownerDocument.documentElement.scrollHeight - win.innerHeight;
          const targetY = Math.min(maxY, Math.max(0, el.getBoundingClientRect().top + win.scrollY - OFFSET.desktop));
          expect(win.scrollY).to.be.closeTo(targetY, 4);
        });
      });
    });
  });
});

describe("Section navigation (mobile)", () => {
  beforeEach(() => {
    cy.viewport(375, 667);
    cy.visitLocale("en");
  });

  it("uses the tighter mobile offset", () => {
    cy.get('[aria-label="Open or close menu"]').click();
    cy.get('[data-testid="mobile-menu"]').contains("About").click();
    cy.wait(1200);
    assertLandedUnderNavbar("about", OFFSET.mobile);
  });

  it("keeps the hero scroll indicator centered at the bottom", () => {
    cy.get('#hero button[aria-label="Explore the about section"]')
      .should("be.visible")
      .then(($button) => {
        const heroElement = $button[0].closest("#hero");
        expect(heroElement, "scroll indicator belongs to the hero").to.not.be.null;
        const heroRect = heroElement!.getBoundingClientRect();
        const buttonRect = $button[0].getBoundingClientRect();
        const viewportCenter = $button[0].ownerDocument.documentElement.clientWidth / 2;

        expect(buttonRect.left + buttonRect.width / 2).to.be.closeTo(viewportCenter, 2);
        expect(buttonRect.bottom).to.be.closeTo(heroRect.bottom - 32, 2);
    });
  });

  it("opens and closes the hamburger menu", () => {
    cy.get('[aria-label="Open or close menu"]')
      .should("be.visible")
      .and("have.attr", "aria-expanded", "false");

    cy.get('[aria-label="Open or close menu"]').click();
    cy.get('[data-testid="mobile-menu"]').should("be.visible");
    cy.get('[aria-label="Open or close menu"]').should(
      "have.attr",
      "aria-expanded",
      "true",
    );

    cy.get('[aria-label="Open or close menu"]').click();
    cy.get('[data-testid="mobile-menu"]').should("not.exist");
  });

  it("closes the menu after picking a section", () => {
    cy.get('[aria-label="Open or close menu"]').click();
    cy.get('[data-testid="mobile-menu"]').contains("Contact").click();
    cy.get('[data-testid="mobile-menu"]').should("not.exist");
    cy.hash().should("eq", "#contact");
  });

  it("closes the menu when clicking outside it", () => {
    cy.get('[aria-label="Open or close menu"]').click();
    cy.get('[data-testid="mobile-menu"]').should("be.visible");
    cy.get("body").click(20, 650);
    cy.get('[data-testid="mobile-menu"]').should("not.exist");
  });

  it("opens the project modal without an animated scale jump", () => {
    cy.get("#projects").scrollIntoView();
    cy.get('#projects [role="button"]').last().click();
    cy.get('[data-testid="project-modal"]').should("be.visible");
    cy.get('[data-testid="project-modal"] img').first().should("be.visible");
    cy.get('[data-testid="project-links"] a').should("have.length", 2).then(($links) => {
      const firstTop = $links.eq(0)[0].getBoundingClientRect().top;
      const secondTop = $links.eq(1)[0].getBoundingClientRect().top;
      expect(Math.abs(firstTop - secondTop), "project links share a row").to.be.lessThan(2);
    });
  });

  it("closes the project modal with the browser back button", () => {
    cy.get("#projects").scrollIntoView();
    cy.get('#projects [role="button"]').last().click();
    cy.get('[data-testid="project-modal"]').should("be.visible");

    cy.go("back");

    cy.get('[data-testid="project-modal"]').should("not.exist");
    cy.location("pathname").should("eq", "/en");
  });
});

describe("404 navigation", () => {
  /** cy.visit treats a 404 status as a failure unless told otherwise. */
  const notFound = { failOnStatusCode: false };

  it("goes home from the 404 page", () => {
    cy.visitLocale("en", "/no-such-page", notFound);
    cy.contains("a", "Back to the homepage").click();
    cy.location("pathname").should("eq", "/en");
    cy.get("#hero").should("exist");
  });

  it("reaches the contact section from the 404 page", () => {
    cy.visitLocale("en", "/no-such-page", notFound);
    cy.contains("a", "Start a conversation").click();
    cy.location("pathname").should("eq", "/en");
    cy.get("#contact").should("exist");
  });
});
