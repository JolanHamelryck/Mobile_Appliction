describe("Campus tour screens", () => {
  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("shows the welcome screen and opens the campus tour", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 500,
      body: { message: "Use dummy tour stops in the screen test." },
    });
    cy.visit("/");

    cy.contains("Welcome to UCLL").should("be.visible");
    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled");
    cy.get('[data-testid="scan-open-button"]').should("not.exist");
    cy.get('[data-testid="book-open-button"]').should("exist");
    cy.get('[data-testid="start-tour-button"]').click();
    cy.contains("Campus tour").should("be.visible");
    cy.get('[role="tab"][aria-selected="true"]').should("contain", "Tour");
    cy.contains("Entrance").should("be.visible");
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Library").should("be.visible");
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Find your study spot").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Library").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Entrance").should("be.visible");
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Welcome to UCLL").should("be.visible");
    cy.get('[data-testid="start-tour-button"]').should("contain", "Continue the tour");
  });

  it("shows the profile in guest mode", () => {
    cy.visit("/profile");

    cy.contains("Hello, explorer").should("be.visible");
    cy.contains("You’re exploring in guest mode.").should("be.visible");
    cy.get('[data-testid="profile-login-button"]').should("be.visible");
    cy.get('[data-testid="dark-mode-switch"]').should("exist");
  });

  it("resumes the same stop after reload and remembers leaving the tour", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 500,
      body: { message: "Use dummy tour stops in the screen test." },
    });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.window().then((browserWindow) => {
      browserWindow.localStorage.setItem(
        "ucll-tour-state",
        JSON.stringify({
          state: {
            visitedStopIds: ["entrance"],
            favouriteStopIds: [],
            selectedFloor: 0,
            currentStopId: null,
            isTourCompleted: false,
          },
          version: 0,
        }),
      );
    });
    cy.reload();

    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled").click();
    cy.get('[data-testid="tour-next-button"]').click();
    cy.contains("Find your study spot").should("be.visible");
    cy.contains("Stop 3 of 6").should("be.visible");
    cy.reload();
    cy.contains("Find your study spot").should("be.visible");
    cy.contains("Stop 3 of 6").should("be.visible");

    cy.get('[data-testid="tour-back-button"]').click();
    cy.get('[data-testid="tour-back-button"]').click();
    cy.get('[data-testid="tour-back-button"]').click();
    cy.contains("Welcome to UCLL").should("be.visible");
    cy.reload();
    cy.contains("Welcome to UCLL").should("be.visible");
  });

  it("shows the completed screen after visiting every stop", () => {
    cy.intercept("GET", "**/rest/v1/tour_stops*", {
      statusCode: 500,
      body: { message: "Use dummy tour stops in the screen test." },
    });
    cy.visit("/");
    cy.clearLocalStorage();
    cy.reload();

    cy.get('[data-testid="start-tour-button"]').should("not.be.disabled").click();
    for (let stopIndex = 1; stopIndex < 6; stopIndex += 1) {
      cy.get('[data-testid="tour-next-button"]').click();
    }
    cy.get('[data-testid="tour-finish-button"]').click();

    cy.get('[data-testid="tour-completed"]').should("be.visible");
    cy.contains("we recommend installing the UCLL app on your phone").should("be.visible");
    cy.window().then((window) => {
      const open = cy.stub(window, "open");
      open.onFirstCall().throws(new Error("Cannot open link"));
      open.as("openUcllDownload");
    });
    cy.get('[data-testid="tour-completed-download-button"]').click();
    cy.contains("Could not open the UCLL app download page. Please try again.").should("be.visible");
    cy.get('[data-testid="tour-completed-download-button"]').click();
    cy.get("@openUcllDownload").should(
      "have.been.calledWith",
      "https://intranet.ucll.be/nl/medewerker/diensten/ict/ucll-app",
    );
    cy.contains("Could not open the UCLL app download page. Please try again.").should("not.exist");
    cy.contains("6 of 6 stops visited").should("be.visible");
    cy.viewport(320, 480);
    cy.get('[data-testid="tour-completed-restart-button"]').scrollIntoView().should("be.visible");
    cy.get('[data-testid="tour-completed-profile-button"]')
      .scrollIntoView()
      .should("be.visible")
      .and("have.css", "display", "flex")
      .and("have.css", "align-items", "center")
      .and("have.css", "justify-content", "center")
      .then(($profileButton) => {
        const width = $profileButton[0].getBoundingClientRect().width;
        cy.get('[data-testid="tour-completed-restart-button"]').should(($restartButton) => {
          expect($restartButton[0].getBoundingClientRect().width).to.be.closeTo(width, 1);
        });
      });
    cy.get('[data-testid="tour-completed-profile-button"]').click();
    cy.location("pathname").should("equal", "/profile");
    cy.get('[data-testid="profile-language-button"]').click();
    cy.get('[data-testid="language-option-nl"]').click();
    cy.visit("/");
    cy.get('[data-testid="tour-completed"]').should("be.visible");
    cy.contains("Installeer de UCLL-app op je telefoon").should("be.visible");
    cy.get('[data-testid="tour-completed-restart-button"]').click();
    cy.contains("Welkom bij UCLL").should("be.visible");
  });
});
